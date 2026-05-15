"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export const SectionHeader = ({ children, icon }: { children: string; icon: React.ReactNode }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <div ref={ref} className="relative mb-14 flex items-center gap-4">
      <motion.div initial={{ x: -80, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <div className="bg-p5-red px-6 py-3 inline-block" style={{ transform: "skewX(-8deg)" }}>
          <span className="text-white block" style={{ transform: "skewX(8deg)" }}>{icon}</span>
        </div>
      </motion.div>
      <motion.h2 initial={{ x: -40, opacity: 0 }} animate={isInView ? { x: 0, opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight font-bebas">{children}</motion.h2>
      <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex-1 h-[2px] bg-gradient-to-r from-p5-red to-transparent ml-4 origin-left" />
    </div>
  );
};