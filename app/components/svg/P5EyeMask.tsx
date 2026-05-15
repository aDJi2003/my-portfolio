"use client";
import { motion } from "framer-motion";

export const P5EyeMask = () => (
  <svg viewBox="0 0 400 160" className="w-72 md:w-[420px]" xmlns="http://www.w3.org/2000/svg">
    <motion.path d="M200 20 C 100 20, 20 80, 20 80 C 20 80, 100 140, 200 140 C 300 140, 380 80, 380 80 C 380 80, 300 20, 200 20 Z"
      fill="none" stroke="#FF0000" strokeWidth="4"
      initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
      transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }} />
    <motion.circle cx="200" cy="80" r="28" fill="#FF0000"
      initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, delay: 1.2 }} />
    <motion.circle cx="188" cy="68" r="8" fill="white"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} />
  </svg>
);