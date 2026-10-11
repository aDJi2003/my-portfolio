"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/** Splits "500+" / "0.995" / "5x" into prefix, number and suffix. */
const parse = (value: string) => {
  const match = value.match(/^(\D*)([\d.]+)(.*)$/);
  if (!match) return null;
  const [, prefix, digits, suffix] = match;
  const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
  return { prefix, target: Number(digits), suffix, decimals };
};

export const StatCounter = ({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();
  // Must be memoised: a fresh object here would re-run the effect on every
  // render, restarting the count-up and pinning the display at 0.
  const parsed = useMemo(() => parse(value), [value]);
  const [shown, setShown] = useState(parsed?.target ?? 0);

  useEffect(() => {
    if (!parsed || reduceMotion || !isInView) return;
    const duration = 900;
    const start = performance.now() + delay * 1000;
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      // easeOutCubic
      setShown(parsed.target * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [isInView, reduceMotion, delay, parsed]);

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className="text-center">
      <div className="text-4xl md:text-5xl font-black font-bebas text-white">
        {parsed
          ? `${parsed.prefix}${shown.toFixed(parsed.decimals)}${parsed.suffix}`
          : value}
      </div>
      <div className="text-[10px] uppercase tracking-[0.15em] text-white/70 mt-1 font-bold">{label}</div>
    </motion.div>
  );
};
