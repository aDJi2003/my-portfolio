"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, BookOpen, Mail, Download, MapPin } from "lucide-react";
import { personalInfo, contactCopy } from "@/app/data/portfolio";
import { PhantomMask } from "@/app/components/svg/PhantomMask";
import { P5Star } from "@/app/components/svg/P5Star";
import { AnimatedSlashes } from "@/app/components/effects/AnimatedSlashes";

export const ContactSection = () => (
  <section id="contact" className="relative py-32 overflow-hidden scroll-mt-20">
  {/* Top background - matches AwardsSection */}
  <div className="absolute inset-0 bg-[#0d0d0d]" />
  <div className="absolute inset-0 p5-diagonal-stripes opacity-40" />

  {/* Red trapezoid filling the lower half */}
  <div className="absolute inset-0 bg-p5-red"
    style={{ clipPath: "polygon(0 18%, 100% 0, 100% 100%, 0 100%)" }} />
  <div className="absolute inset-0 p5-red-halftone opacity-20"
    style={{ clipPath: "polygon(0 18%, 100% 0, 100% 100%, 0 100%)" }} />
  <AnimatedSlashes className="inset-0" />

    {/* ── Makoto - kiri ── */}
    <motion.div
      className="absolute left-[10%] bottom-0 w-[260px] pointer-events-none hidden xl:block"
      initial={{ opacity: 0, x: -80, y: 40 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
    >
      {/* Glow beneath the character */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-black/40 blur-xl rounded-full" />

      {/* Floating animation wrapper */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >

        <Image src="/characters/makoto.webp" alt="" aria-hidden="true" width={260} height={520} sizes="260px"
          className="object-contain object-bottom drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]" />

        {/* Shimmer overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>

    {/* ── Haru - kanan ── */}
    <motion.div
      className="absolute right-[10%] bottom-0 w-[220px] pointer-events-none hidden xl:block"
      initial={{ opacity: 0, x: 80, y: 40 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
    >
      {/* Glow beneath the character */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-28 h-8 bg-black/40 blur-xl rounded-full" />

      {/* Floating wrapper - phase offset from Makoto */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="relative"
      >

        <Image src="/characters/haru.webp" alt="" aria-hidden="true" width={220} height={520} sizes="220px"
          className="object-contain object-bottom drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]" />

        {/* Shimmer overlay - offset delay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, delay: 1.5, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>

    <motion.div className="absolute right-[5%] top-[20%] opacity-10 pointer-events-none hidden md:block"
      initial={{ opacity: 0 }} whileInView={{ opacity: 0.08 }} viewport={{ once: true }}>
      <PhantomMask className="w-64 h-auto" />
    </motion.div>

    <div className="max-w-4xl mx-auto px-6 relative z-10 text-center pt-24">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-3 px-6 py-3 bg-black/30 backdrop-blur-sm border border-white/10 mb-10">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-p5-red opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-p5-red" />
        </span>
        <span className="text-sm text-white font-bold tracking-wider uppercase">
          {personalInfo.availability.status}
        </span>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}>
        <P5Star size={32} className="text-black/20 mx-auto mb-6" />
        <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tight mb-2 p5-shadow font-bebas leading-[0.9]">
          {contactCopy.headlineTop}
        </h2>
        <h2 className="text-5xl md:text-8xl font-black text-black uppercase tracking-tight mb-6 font-bebas leading-[0.9]">
          {contactCopy.headlineBottom}
        </h2>
        <p className="text-white mb-3 max-w-lg mx-auto text-lg leading-relaxed">
          {contactCopy.blurb}
        </p>
        <p className="text-white/80 mb-4 max-w-md mx-auto text-sm leading-relaxed">
          {personalInfo.availability.detail}
        </p>
        <p className="inline-flex items-center gap-2 text-white/80 mb-10 text-sm font-bold uppercase tracking-wider">
          <MapPin size={14} aria-hidden="true" /> {personalInfo.location}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a href={personalInfo.socials.email}
            className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white font-black uppercase tracking-wider hover:bg-p5-panel-light transition-colors text-lg font-bebas p5-btn"
            style={{ letterSpacing: "0.1em" }}>
            <Mail size={22} aria-hidden="true" /> {contactCopy.cta}
          </a>
          {personalInfo.cvUrl && (
            <a href={personalInfo.cvUrl} download
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-black font-black uppercase tracking-wider hover:bg-white/80 transition-colors text-lg font-bebas p5-btn"
              style={{ letterSpacing: "0.1em" }}>
              <Download size={22} aria-hidden="true" /> DOWNLOAD CV
            </a>
          )}
        </div>
      </motion.div>
    </div>

    <div className="relative z-10 mt-28 text-center">
      <div className="flex justify-center gap-6 mb-6">
        {[
          { label: "GitHub", icon: <Github size={20} />, href: personalInfo.socials.github },
          { label: "LinkedIn", icon: <Linkedin size={20} />, href: personalInfo.socials.linkedin },
          { label: "Medium", icon: <BookOpen size={20} />, href: personalInfo.socials.medium },
        ].map((item) => (
          <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
            aria-label={`${item.label} profile (opens in a new tab)`}
            className="p-3 bg-black/20 hover:bg-black/40 text-white/80 hover:text-white transition-all hover:scale-110">
            {item.icon}
          </a>
        ))}
      </div>
      <div className="text-white/80 text-sm font-medium">
        © {new Date().getFullYear()} {personalInfo.name} • Built with{" "}
        <span aria-hidden="true">🎭</span>
        <span className="sr-only">a Phantom Thief mask</span>
      </div>
      <p className="mx-auto mt-4 max-w-xl px-6 text-[11px] leading-relaxed text-white/60">
        {contactCopy.disclaimer}
      </p>
    </div>
  </section>
);