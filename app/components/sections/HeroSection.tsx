"use client";
import Image from "next/image";
import { motion, MotionValue } from "framer-motion";
import { ChevronDown, Download } from "lucide-react";
import { personalInfo, hero } from "@/app/data/portfolio";
import { PhantomMask } from "@/app/components/svg/PhantomMask";
import { P5Star } from "@/app/components/svg/P5Star";

export const HeroSection = ({ heroOpacity, heroY }: {
  heroOpacity: MotionValue<number>;
  heroY: MotionValue<number>;
}) => (
  <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
    <div className="absolute inset-0 z-0">
      <div className="absolute bottom-0 left-0 right-0 h-[90%] pointer-events-none">
        <Image src="/decorations/cityscape.webp" alt="" aria-hidden="true" fill
          sizes="100vw"
          className="object-cover object-top opacity-30 mix-blend-screen" priority />
      </div>
    </div>

    <div className="absolute inset-0 z-[1]">
      <motion.div className="absolute top-0 right-0 w-[45%] h-full bg-p5-red"
        style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)" }}
        initial={{ x: "100%" }} animate={{ x: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.77, 0, 0.175, 1] }}>
        <div className="absolute inset-0 p5-red-halftone opacity-30" />
      </motion.div>
    </div>

    <motion.div
      className="absolute right-0 bottom-0 w-[42%] lg:w-[40%] h-full pointer-events-none z-10 hidden md:block"
      initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <div className="relative w-full h-full">
        <Image src="/characters/joker.webp" alt="" aria-hidden="true" fill
          sizes="(max-width: 768px) 0px, 45vw"
          className="object-cover object-[100%_20%]" priority />
        <div className="absolute inset-y-0 left-0 w-1/2"
          style={{ background: "linear-gradient(to right, #FF0000 0%, #FF0000 10%, transparent 100%)" }} />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/10 to-transparent" />
      </div>
    </motion.div>

    <motion.div className="absolute right-[20%] top-[10%] w-[250px] md:w-[300px] opacity-10 pointer-events-none hidden md:block"
      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 0.05, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.8 }}>
      <PhantomMask className="w-full h-auto" />
    </motion.div>

    <div className="absolute inset-0 opacity-[0.03] z-[1]" aria-hidden="true">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="absolute h-[1px] bg-white w-[200%]"
          style={{ top: `${i * 11}%`, left: "-50%", transform: "rotate(-18deg)" }} />
      ))}
    </div>

    <motion.div style={{ opacity: heroOpacity, y: heroY }}
      className="relative z-20 max-w-[1300px] mx-auto px-6 w-full">
      <div className="max-w-lg flex flex-col items-start">
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 inline-flex items-center gap-3 px-5 py-2.5 bg-p5-panel border-l-4 border-p5-red">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-p5-red opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-p5-red" />
          </span>
          <span className="text-sm font-bold tracking-wider text-white/80">{hero.badge}</span>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
          <h1 className="font-black font-bebas tracking-tighter leading-[0.95]">
            <motion.span className="block text-6xl md:text-8xl lg:text-9xl text-white p5-shadow"
              initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}>{hero.line1}</motion.span>
            <motion.span className="block mt-1" initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
              <span className="relative inline-block">
                <motion.span className="absolute inset-0 bg-p5-red -skew-x-3 scale-y-105"
                  initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
                  transition={{ delay: 0.4, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left" }} />
                <span className="relative z-10 text-6xl md:text-8xl lg:text-9xl text-white">{hero.line2}</span>
              </span>
            </motion.span>
            <motion.span className="block mt-2 text-3xl md:text-5xl text-p5-red tracking-wide"
              initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.45 }}>
              {hero.line3} <P5Star size={16} className="inline-block ml-3 mb-1 text-p5-red/40" />
            </motion.span>
          </h1>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-base md:text-lg text-white/70 leading-relaxed font-light">
          {personalInfo.headline}
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }} className="mt-10 flex flex-wrap gap-4">
          <a href="#works"
            className="px-8 py-4 bg-p5-red text-white font-black uppercase tracking-wider text-sm hover:bg-p5-dark-red transition-colors p5-btn">
            {hero.primaryCta}
          </a>
          {personalInfo.cvUrl && (
            <a href={personalInfo.cvUrl} download
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-black uppercase tracking-wider text-sm hover:bg-white/80 transition-colors p5-btn">
              <Download size={16} /> {hero.cvCta}
            </a>
          )}
          <a href="#contact"
            className="px-8 py-4 border-2 border-white/30 text-white font-bold uppercase tracking-wider text-sm hover:border-p5-red hover:text-p5-red transition-colors p5-btn">
            {hero.secondaryCta}
          </a>
        </motion.div>
      </div>
    </motion.div>

    <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
      animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
      <span className="text-xs tracking-[0.3em] text-white/60 uppercase font-bold">Scroll</span>
      <ChevronDown size={24} className="text-p5-red" aria-hidden="true" />
    </motion.div>
  </section>
);
