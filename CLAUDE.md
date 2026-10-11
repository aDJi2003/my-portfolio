# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal portfolio for Adji Dharmawan Indrianto (AI Engineer), themed after Persona 5.
Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS **v3**, Framer Motion 12.
Deployed on Vercel: **every push to `main` triggers a production deploy.**

## Commands

```bash
npm run dev              # dev server (localhost:3000)
npm run build            # production build (also runs tsc)
npm run lint             # eslint (flat config, next/core-web-vitals + next/typescript)
npx tsc --noEmit         # typecheck only
npm run optimize:images  # re-encode public/ PNG+JPG to WebP (see Images)
npm run check:assets     # fails while the placeholder CV is still in public/cv/
```

There is no test suite. `npm run check:assets` + `npm run lint` + `npm run build` is the pre-deploy gate.
Import alias: `@/*` maps to the repo root, so components import as `@/app/components/...`.

## Architecture

**All content lives in `app/data/portfolio.ts`.** This is the single source of truth and the most
important convention in the repo. Components import from it; nothing user-visible should be
hardcoded in JSX. It exports `personalInfo`, `hero`, `navItems`, `aboutTags`, `education`,
`contactCopy`, `bgm`, `valueProps`, `publications`, `skills`, `journey`, `projects`,
`certifications`, `awards`.

**The chatbot's knowledge is generated from that same file.** `app/data/morgana-prompt.ts`
(`buildMorganaSystemPrompt()`) serialises the portfolio data into the system prompt. Only Morgana's
persona and behavioural rules are hardcoded there. Never hardcode a fact (employer, project, metric,
availability) into the prompt: the two will drift and the chatbot will contradict the page. Editing
`portfolio.ts` updates the site and the chatbot together.

**`app/page.tsx`** is a client component that composes every section in order and owns three pieces
of state: the project filter, the certificate modal, and whether the intro is still showing. It
wraps everything in `<MotionConfig reducedMotion="user">`. `CustomCursor`, `MorganaMascot` and
`MusicPlayer` are loaded through `next/dynamic` with `ssr: false` to keep them out of the initial
bundle.

**`app/api/chat/route.ts`** is the only server route: a hardened public proxy to the Anthropic
Messages API (`@anthropic-ai/sdk`, model `claude-haiku-4-5`, streamed as `text/plain`). It is a
public endpoint spending real API credit, so it keeps a per-IP throttle (8/min, 40/hour, in-memory
and therefore best-effort on serverless), validates the request shape, caps history at 20 messages
of 1000 chars, caches the system prompt prefix, and never forwards the upstream error payload.
Upstream failures are mapped to in-character messages with correct status codes; the first stream
event is awaited before responding so a bad key or an exhausted balance still returns a real status.

Component layout under `app/components/`: `sections/` (one per page section), `layout/` (navbar,
section header), `effects/` (dividers, stat counter), `ui/` (cursor, loading screen, chatbot, music
player), `svg/` (inline P5 motifs). Sound effects are synthesised in `app/hooks/useP5Sound.ts` and
passed down as props from `page.tsx`.

## Conventions

- **No em dashes anywhere** (and no en dashes). Owner's explicit preference. Use commas, colons,
  parentheses, or `•` as a separator. This covers site copy, the chatbot prompt, and code comments.
- **Site copy is English.** Code comments are English too.
- **Optional fields degrade to nothing, never to a broken link.** `personalInfo.cvUrl` empty hides
  every Download CV button; `certifications[].verifyUrl` absent hides the Verify button; a project
  without `repo`/`demo` renders as a non-clickable card; a project without `image` renders the
  P5-styled `ProjectPlate` fallback. Keep this pattern when adding fields.
- **Accessibility is part of done.** Icon-only controls need an accessible name, decorative art
  takes `alt=""` + `aria-hidden`, modals need Escape + focus restore, and animation must respect
  `prefers-reduced-motion` (handled globally by `MotionConfig` plus a media query in
  `app/globals.css`). Body copy below roughly `text-white/60` fails contrast; do not go lighter.
- **Tailwind v3, not v4.** `postcss.config.mjs` uses the classic `tailwindcss` plugin and
  `tailwind.config.ts` holds the `p5` palette and fonts. Do not install `@tailwindcss/postcss`.
- The custom cursor writes transforms directly to the DOM inside one `requestAnimationFrame` loop;
  it must never drive React state from `mousemove`, and must not mount on coarse pointers.

## Images

Everything under `public/` is WebP except `logos/`, `cursor/sprite.png` and the CV. Source PNG/JPGs
are not kept in the repo: they once accounted for ~63 MB. To add an image, drop the original into
the right `public/` folder, run `npm run optimize:images`, reference the `.webp`, then delete the
original. Always pass `sizes` to `next/image` when using `fill`.

## Deploying

`main` is the deploy branch. Before pushing: `npm run check:assets` (guards against shipping the
placeholder CV), `npm run lint`, `npm run build`.

`ANTHROPIC_API_KEY` in `.env.local` powers the chatbot and must also be set in the Vercel project.
If Morgana answers with "Transmission error", check the server log: the route logs an explicit
message when the Anthropic account's credit balance is exhausted.
