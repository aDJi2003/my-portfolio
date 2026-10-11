"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

/** Kept in sync with the limits enforced in app/api/chat/route.ts. */
const MAX_INPUT_CHARS = 1000;
const MAX_HISTORY = 20;

export const MorganaMascot = ({ soundOpen, soundClose, soundSend, soundReceive, soundError, soundType }: {
  soundOpen: () => void;
  soundClose: () => void;
  soundSend: () => void;
  soundReceive: () => void;
  soundError: () => void;
  soundType: () => void;
}) => {
  const [phase, setPhase] = useState<"hidden" | "peek" | "open">("peek");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    {
      role: "assistant",
      content: "Yo! I'm Morgana, Adji's navigator. Ask me anything about him: his skills, projects, experience, or how to work with him. Let's go!"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    soundSend();
    const userMsg = input.trim().slice(0, MAX_INPUT_CHARS);
    setInput("");
    const history = [...messages, { role: "user" as const, content: userMsg }];
    setMessages(history);
    setLoading(true);

    const replaceLast = (content: string) =>
      setMessages(prev => {
        const next = [...prev];
        next[next.length - 1] = { role: "assistant", content };
        return next;
      });

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Only the tail of the conversation is sent - history is not unbounded.
        body: JSON.stringify({ messages: history.slice(-MAX_HISTORY) }),
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.error ?? "");
      }

      soundReceive();
      setLoading(false);
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        replaceLast(reply);
      }
      if (!reply.trim()) replaceLast("...my signal got cut. Try again!");
    } catch (err) {
      soundError();
      const message =
        err instanceof Error && err.message
          ? err.message
          : "Transmission error! Even I have bad days. Try again.";
      setMessages(prev => [...prev, { role: "assistant", content: message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {phase !== "hidden" && (
          <motion.div
            className="fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-3"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 200 }}
          >
            {/* ── CHAT WINDOW ── */}
            <AnimatePresence>
              {phase === "open" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: 20 }}
                  transition={{ type: "spring", damping: 24, stiffness: 280 }}
                  className="w-[340px] md:w-[400px] flex flex-col"
                  style={{ height: "480px" }}
                >
                  {/* ── HEADER - P5 trapezoid ── */}
                  <div className="relative flex-shrink-0" style={{ height: "56px" }}>
                    <div className="absolute inset-0 bg-p5-red"
                      style={{ clipPath: "polygon(0 0, 100% 0, 96% 100%, 0 100%)" }} />
                    <div className="absolute inset-0 flex items-center px-3 gap-3 z-10">
                      <div className="relative w-10 h-10 flex-shrink-0">
                        <div className="absolute inset-0 bg-white"
                          style={{ clipPath: "polygon(10% 0, 100% 0, 100% 100%, 10% 100%, 0 50%)" }} />
                        <div className="absolute inset-[2px] overflow-hidden"
                          style={{ clipPath: "polygon(10% 0, 100% 0, 100% 100%, 10% 100%, 0 50%)" }}>
                          <Image src="/characters/morgana.webp" alt="Morgana" fill className="object-contain scale-110" />
                        </div>
                      </div>
                      <div>
                        <div className="text-white font-black text-base uppercase tracking-widest font-bebas leading-none">
                          MORGANA
                        </div>
                        <div className="text-white/60 text-[8px] uppercase tracking-[0.2em] font-bold">
                          Navigator
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => { soundClose(); setPhase("peek"); }}
                      aria-label="Close chat"
                      className="absolute top-[30%] right-6 text-white/70 hover:text-white transition-colors cursor-pointer z-20 p-1"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  <div className="flex-shrink-0 h-[3px] flex">
                    <div className="flex-1 bg-white" />
                    <div className="w-8 bg-p5-red" />
                  </div>

                  {/* ── MESSAGES AREA ── */}
                  <div
                    className="flex-1 overflow-y-auto bg-black border-l-2 border-r-2 border-white/10"
                    style={{ scrollbarWidth: "none" }}
                    role="log"
                    aria-live="polite"
                    aria-label="Conversation with Morgana"
                  >
                    <div className="p-3 space-y-0">
                      {messages.map((msg, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {msg.role === "assistant" ? (
                            <div className="mb-3">
                              <div className="relative inline-flex items-center mb-1">
                                <div className="bg-p5-red px-3 py-0.5 text-white text-[9px] font-black uppercase tracking-widest"
                                  style={{ clipPath: "polygon(0 0, 100% 0, 94% 100%, 0 100%)" }}>
                                  MORGANA
                                </div>
                              </div>
                              <div className="relative bg-black border-2 border-white/80 px-4 py-3"
                                style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)" }}>
                                <div className="absolute inset-[3px] border border-white/10 pointer-events-none"
                                  style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%)" }} />
                                <p className="text-white text-xs leading-relaxed relative z-10">{msg.content}</p>
                              </div>
                            </div>
                          ) : (
                            <div className="mb-3 flex flex-row-reverse">
                              <div className="max-w-[78%]">
                                <div className="flex justify-end mb-1">
                                  <div className="bg-white px-3 py-0.5 text-black text-[9px] font-black uppercase tracking-widest"
                                    style={{ clipPath: "polygon(6% 0, 100% 0, 100% 100%, 0 100%)" }}>
                                    YOU
                                  </div>
                                </div>
                                <div className="relative bg-p5-red border-2 border-white/80 px-4 py-3"
                                  style={{ clipPath: "polygon(8px 0, 100% 0, 100% 100%, 0 100%, 0 8px)" }}>
                                  <div className="absolute inset-[3px] border border-white/20 pointer-events-none"
                                    style={{ clipPath: "polygon(6px 0, 100% 0, 100% 100%, 0 100%, 0 6px)" }} />
                                  <p className="text-white text-xs leading-relaxed relative z-10">{msg.content}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      ))}

                      {loading && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3">
                          <div className="relative inline-flex items-center mb-1">
                            <div className="bg-p5-red px-3 py-0.5 text-white text-[9px] font-black uppercase tracking-widest"
                              style={{ clipPath: "polygon(0 0, 100% 0, 94% 100%, 0 100%)" }}>
                              MORGANA
                            </div>
                          </div>
                          <div className="relative bg-black border-2 border-white/80 px-4 py-3 inline-flex gap-1.5 items-center"
                            style={{ clipPath: "polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)" }}>
                            {[0, 1, 2].map(i => (
                              <motion.div key={i} className="w-1.5 h-1.5 bg-white rounded-full"
                                animate={{ opacity: [0.3, 1, 0.3] }}
                                transition={{ duration: 0.8, delay: i * 0.2, repeat: Infinity }} />
                            ))}
                          </div>
                        </motion.div>
                      )}
                      <div ref={messagesEndRef} />
                    </div>
                  </div>

                  {/* ── SUGGESTED QUESTIONS ── */}
                  {messages.length === 1 && (
                    <div className="bg-black border-l-2 border-r-2 border-white/10 px-3 pb-2 flex flex-wrap gap-1.5 flex-shrink-0">
                      <div className="w-full text-[8px] text-white/60 uppercase tracking-widest font-bold mb-1">
                        • Quick Ask •
                      </div>
                      {["What can Adji do?", "Show me his projects", "Is he available?"].map(q => (
                        <button key={q} onClick={() => setInput(q)}
                          className="text-[9px] px-3 py-1 bg-p5-red/10 border border-p5-red/40 text-p5-red/80 hover:bg-p5-red hover:text-white hover:border-p5-red transition-all font-bold uppercase tracking-wide cursor-pointer"
                          style={{ clipPath: "polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)" }}>
                          {q}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* ── INPUT BAR ── */}
                  <div className="relative flex-shrink-0">
                    <div className="flex h-[3px]">
                      <div className="w-8 bg-p5-red" />
                      <div className="flex-1 bg-white" />
                    </div>
                    <form
                      onSubmit={e => { e.preventDefault(); sendMessage(); }}
                      className="bg-black border-l-2 border-r-2 border-b-2 border-white/10 p-3 flex gap-2"
                    >
                      <div className="flex items-center flex-shrink-0">
                        <motion.div className="w-2 h-4 bg-p5-red"
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 1, repeat: Infinity }} />
                      </div>
                      <label htmlFor="morgana-input" className="sr-only">
                        Ask Morgana about Adji
                      </label>
                      <input
                        id="morgana-input"
                        value={input}
                        maxLength={MAX_INPUT_CHARS}
                        onChange={e => {
                          setInput(e.target.value);
                          if (e.target.value.length > input.length) soundType();
                        }}
                        placeholder="Ask about Adji..."
                        className="flex-1 bg-transparent text-white text-xs placeholder-white/40 outline-none font-medium tracking-wide"
                      />
                      <button
                        type="submit"
                        aria-label="Send message"
                        disabled={loading || !input.trim()}
                        className="px-4 py-1.5 bg-p5-red text-white text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-p5-red transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer flex-shrink-0"
                        style={{ clipPath: "polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%)" }}
                      >
                        <span aria-hidden="true">▶</span>
                      </button>
                    </form>
                    <div className="absolute bottom-0 right-0 w-8 h-1 bg-p5-red" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* ── MORGANA TOGGLE BUTTON ── */}
            <div className="flex flex-col items-end gap-2">
              {phase === "peek" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{
                    opacity: { duration: 0.2 },
                    scale: { duration: 0.2 },
                    y: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="relative bg-white text-black text-xs font-black px-4 pt-3 pb-6 max-w-[180px] text-center uppercase tracking-wide leading-snug cursor-pointer"
                  style={{ clipPath: "polygon(0 0, 100% 0, 100% 75%, 62% 75%, 52% 100%, 42% 75%, 0 75%)" }}
                  onClick={() => { soundOpen(); setPhase("open"); }}
                >
                  Ask me anything about Adji!
                </motion.div>
              )}

              <motion.button
                onClick={() => {
                  if (phase === "open") { soundClose(); setPhase("peek"); }
                  else { soundOpen(); setPhase("open"); }
                }}
                className="w-16 h-16 relative cursor-pointer"
                aria-label={phase === "open" ? "Close Morgana chat" : "Open Morgana chat"}
                aria-expanded={phase === "open"}
                animate={{ rotate: phase === "open" ? 0 : [-3, 3, -3] }}
                transition={phase === "open"
                  ? { duration: 0.4 }
                  : { duration: 3, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Image
                  src="/characters/morgana.webp"
                  alt=""
                  aria-hidden="true"
                  fill
                  className="object-contain drop-shadow-[0_0_12px_rgba(255,0,0,0.5)]"
                />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};