import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";
import { buildMorganaSystemPrompt } from "@/app/data/morgana-prompt";

const MODEL = "claude-haiku-4-5";
const MAX_TOKENS = 600;

/** Request shape limits - this endpoint is public, so nothing is unbounded. */
const MAX_MESSAGES = 20;
const MAX_CHARS_PER_MESSAGE = 1000;

/**
 * Best-effort per-IP throttle. Serverless instances are recycled, so this is a
 * speed bump against casual abuse of a public endpoint that spends real API
 * credit - not a security boundary. Move to Vercel KV / Upstash if the site
 * starts getting real traffic.
 */
const WINDOWS = [
  { ms: 60_000, max: 8 },
  { ms: 3_600_000, max: 40 },
];
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const longest = Math.max(...WINDOWS.map((w) => w.ms));
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < longest);

  for (const { ms, max } of WINDOWS) {
    if (recent.filter((t) => now - t < ms).length >= max) {
      hits.set(ip, recent);
      return true;
    }
  }

  recent.push(now);
  hits.set(ip, recent);

  // Keep the map from growing without bound on a long-lived instance.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t > longest)) hits.delete(key);
    }
  }
  return false;
}

function clientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

type IncomingMessage = { role: "user" | "assistant"; content: string };

function parseMessages(body: unknown): IncomingMessage[] | null {
  if (typeof body !== "object" || body === null) return null;
  const { messages } = body as { messages?: unknown };
  if (!Array.isArray(messages) || messages.length === 0) return null;

  const cleaned: IncomingMessage[] = [];
  for (const raw of messages.slice(-MAX_MESSAGES)) {
    if (typeof raw !== "object" || raw === null) return null;
    const { role, content } = raw as { role?: unknown; content?: unknown };
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string") return null;
    const trimmed = content.trim();
    if (!trimmed) continue;
    cleaned.push({ role, content: trimmed.slice(0, MAX_CHARS_PER_MESSAGE) });
  }

  // The Messages API requires the conversation to start with a user turn.
  while (cleaned.length && cleaned[0].role !== "user") cleaned.shift();
  return cleaned.length ? cleaned : null;
}

const inCharacter = (text: string, status: number) =>
  NextResponse.json({ error: text }, { status });

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return inCharacter("My radio is offline right now. Try again later!", 503);
  }

  if (rateLimited(clientIp(req))) {
    return inCharacter(
      "Whoa, slow down! Even a cat needs a breather. Try again in a minute.",
      429,
    );
  }

  let messages: IncomingMessage[] | null;
  try {
    messages = parseMessages(await req.json());
  } catch {
    messages = null;
  }
  if (!messages) {
    return inCharacter("That signal made no sense to me. Say it again?", 400);
  }

  const client = new Anthropic();

  try {
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: [
        {
          type: "text",
          text: buildMorganaSystemPrompt(),
          // The dossier is identical on every turn, so cache the prefix.
          cache_control: { type: "ephemeral" },
        },
      ],
      messages,
    });

    // Pull the first event before answering: upstream failures (bad key, no
    // credit, bad model) surface here, while the status code can still be set.
    const events = stream[Symbol.asyncIterator]();
    const first = await events.next();

    const encoder = new TextEncoder();
    const write = (
      controller: ReadableStreamDefaultController<Uint8Array>,
      event: Anthropic.MessageStreamEvent,
    ) => {
      if (
        event.type === "content_block_delta" &&
        event.delta.type === "text_delta"
      ) {
        controller.enqueue(encoder.encode(event.delta.text));
      }
    };

    const body = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          if (!first.done) {
            write(controller, first.value);
            for (let next = await events.next(); !next.done; next = await events.next()) {
              write(controller, next.value);
            }
          }
          controller.close();
        } catch (error) {
          // The response has already started, so surface it as trailing text
          // rather than a status code the client can no longer read.
          console.error("[morgana] stream failed", error);
          controller.enqueue(
            encoder.encode("\n\n...my signal cut out. Ask me again!"),
          );
          controller.close();
        }
      },
      cancel() {
        stream.abort();
      },
    });

    return new Response(body, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    // Never forward the upstream payload - it can carry internal details.
    if (error instanceof Anthropic.RateLimitError) {
      console.error("[morgana] upstream rate limit");
      return inCharacter("Too many calls at once! Give me a second.", 429);
    }
    if (error instanceof Anthropic.AuthenticationError) {
      console.error("[morgana] bad API key");
      return inCharacter("My navigator credentials got rejected. Tell Adji!", 502);
    }
    if (error instanceof Anthropic.APIError) {
      const outOfCredit =
        error.status === 400 && /credit balance/i.test(error.message);
      console.error(
        outOfCredit
          ? "[morgana] Anthropic credit balance exhausted - top up the account"
          : `[morgana] upstream error ${error.status}`,
        error.message,
      );
      return inCharacter("Transmission error! Even I have bad days.", 502);
    }
    console.error("[morgana] unexpected error", error);
    return inCharacter("Something glitched on my end. Try again!", 500);
  }
}
