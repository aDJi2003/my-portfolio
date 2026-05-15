"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { P5EyeMask } from "@/app/components/svg/P5EyeMask";

export const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  useEffect(() => { const t = setTimeout(onComplete, 3200); return () => clearTimeout(t); }, [onComplete]);
  return (
    <motion.div className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center gap-6"
      exit={{ clipPath: ["polygon(0 0, 100% 0, 100% 100%, 0 100%)", "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)"] }}
      transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}>
      <motion.div className="absolute inset-0 bg-p5-red"
        initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
        animate={{ clipPath: "polygon(0 0, 120% 0, 100% 100%, 0 100%)" }}
        transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }} />
      <motion.div className="absolute inset-0 bg-black"
        initial={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }}
        animate={{ clipPath: "polygon(0 0, 120% 0, 100% 100%, 0 100%)" }}
        transition={{ duration: 0.7, delay: 0.35, ease: [0.77, 0, 0.175, 1] }} />
      <div className="absolute inset-0 p5-halftone opacity-30" />
      <div className="relative z-10"><P5EyeMask /></div>
      <motion.div className="relative z-10 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
        <div className="text-p5-red text-6xl md:text-8xl font-black tracking-tighter font-bebas">Adji Dharmawan Indrianto</div>
        <div className="text-white/60 text-sm font-bold tracking-[0.4em] uppercase mt-1">AI ENGINEER</div>
      </motion.div>
      <motion.div className="relative z-10 w-64 h-1 bg-white/10 overflow-hidden mt-2">
        <motion.div className="h-full bg-p5-red" initial={{ width: "0%" }} animate={{ width: "100%" }}
          transition={{ delay: 1.4, duration: 1.6, ease: "linear" }} />
      </motion.div>
      <motion.div className="relative z-10 text-white/20 text-xs tracking-[0.3em] uppercase"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>TAKE YOUR TIME</motion.div>
    </motion.div>
  );
};