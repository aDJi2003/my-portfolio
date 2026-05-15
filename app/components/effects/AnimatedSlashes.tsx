"use client";
import { motion } from "framer-motion";

export const AnimatedSlashes = ({ className = "" }: { className?: string }) => (
  <div className={`absolute pointer-events-none overflow-hidden ${className}`}>
    {[0, 1, 2].map((i) => (
      <motion.div key={i} className="absolute h-[2px] bg-p5-red/30"
        style={{ width: `${100 + i * 50}px`, top: `${25 + i * 30}%`, left: "-10%", transform: "rotate(-25deg)" }}
        initial={{ x: "-100%", opacity: 0 }}
        animate={{ x: "500%", opacity: [0, 0.8, 0.8, 0] }}
        transition={{ duration: 2 + i * 0.4, delay: i * 0.5, repeat: Infinity, repeatDelay: 5 + i, ease: "easeInOut" }} />
    ))}
  </div>
);