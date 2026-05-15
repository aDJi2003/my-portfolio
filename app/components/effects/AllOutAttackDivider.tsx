"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export const AllOutAttackDivider = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div ref={ref} className="relative py-4 overflow-hidden">
      {[...Array(5)].map((_, i) => (
        <motion.div key={i} className="absolute h-[2px] bg-p5-red/50"
          style={{ width: "150%", top: `${15 + i * 18}%`, left: "-25%", transform: `rotate(${-15 + i * 2}deg)` }}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={isInView ? { scaleX: 1, opacity: [0, 1, 0.3] } : {}}
          transition={{ duration: 0.8, delay: i * 0.06 }} />
      ))}
    </div>
  );
};