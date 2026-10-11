"use client";
import { useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

export const MonsterRevealDivider = ({
  onReveal,
}: {
  onReveal?: () => void;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const revealed = useRef(false);
  useEffect(() => {
    if (!isInView || revealed.current) return;
    revealed.current = true;
    onReveal?.();
  }, [isInView, onReveal]);
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative w-full overflow-hidden select-none pointer-events-none"
      style={{ height: "400px" }}
    >
      <div className="absolute inset-0 bg-[#0d0d0d]" />
      <div className="absolute inset-0 p5-diagonal-stripes opacity-40" />
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.4 }}
      >
        <div className="w-[60%] h-[2px] bg-p5-red/20 blur-sm" />
      </motion.div>
      <motion.div
        className="absolute inset-0 flex items-center"
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={isInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
        transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
      >
        <div className="relative w-full h-full">
          <Image
            src="/dividers/monster.webp"
            alt="" aria-hidden="true"
            fill
            className="object-fill"
            sizes="100vw"
            style={{ mixBlendMode: "screen", opacity: 0.6 }}
          />
        </div>
      </motion.div>
    </div>
  );
};
