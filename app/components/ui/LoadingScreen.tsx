"use client";
import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { P5EyeMask } from "@/app/components/svg/P5EyeMask";
import { personalInfo } from "@/app/data/portfolio";

/** Short enough that the hero is readable almost immediately. */
const INTRO_MS = 1200;
const INTRO_SEEN_KEY = "p5-intro-seen";

export const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const reduceMotion = useReducedMotion();

  // The intro plays once per session, and never for reduced-motion visitors.
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
      sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // Private mode / blocked storage: just play the intro.
    }
    const t = setTimeout(onComplete, seen || reduceMotion ? 0 : INTRO_MS);
    return () => clearTimeout(t);
  }, [onComplete, reduceMotion]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center gap-6 cursor-pointer"
      onClick={onComplete}
      role="button"
      tabIndex={0}
      aria-label="Skip intro"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " " || e.key === "Escape") onComplete();
      }}
      exit={{
        clipPath: [
          "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)",
        ],
      }}
      transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
    >
      <motion.div
        className="absolute inset-0 bg-p5-red"
        initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
        animate={{ clipPath: "polygon(0 0, 120% 0, 100% 100%, 0 100%)" }}
        transition={{ duration: 0.35, ease: [0.77, 0, 0.175, 1] }}
      />
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
        animate={{ clipPath: "polygon(0 0, 120% 0, 100% 100%, 0 100%)" }}
        transition={{ duration: 0.35, delay: 0.18, ease: [0.77, 0, 0.175, 1] }}
      />
      <div className="absolute inset-0 p5-halftone opacity-30" />
      <div className="relative z-10">
        <P5EyeMask />
      </div>
      <motion.div
        className="relative z-10 text-center px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="text-p5-red text-6xl md:text-8xl font-black tracking-tighter font-bebas">
          {personalInfo.name}
        </div>
        <div className="text-white/70 text-sm font-bold tracking-[0.4em] uppercase mt-1">
          {personalInfo.title}
        </div>
      </motion.div>
      <motion.div className="relative z-10 w-64 h-1 bg-white/10 overflow-hidden mt-2">
        <motion.div
          className="h-full bg-p5-red"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: INTRO_MS / 1000, ease: "linear" }}
        />
      </motion.div>
      <motion.div
        className="relative z-10 text-white/50 text-xs tracking-[0.3em] uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Click to skip
      </motion.div>
    </motion.div>
  );
};
