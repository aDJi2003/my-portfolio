"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export const StatCounter = ({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="text-center">
      <div className="text-4xl md:text-5xl font-black font-bebas text-white">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.15em] text-white/50 mt-1 font-bold">{label}</div>
    </motion.div>
  );
};