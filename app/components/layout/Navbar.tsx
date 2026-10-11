"use client";
import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, BookOpen, Download } from "lucide-react";
import { personalInfo, navItems, hero } from "@/app/data/portfolio";

const socialLinks = [
  { label: "GitHub", icon: <Github size={18} />, href: personalInfo.socials.github },
  { label: "LinkedIn", icon: <Linkedin size={18} />, href: personalInfo.socials.linkedin },
  { label: "Medium", icon: <BookOpen size={18} />, href: personalInfo.socials.medium },
];

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="h-1 bg-p5-red w-full" />
      <div className="bg-black/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.a href="#" className="relative group flex items-center" whileHover={{ scale: 1.05 }}
            aria-label={`${personalInfo.name}, back to top`}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <div className="w-9 h-9 relative flex-shrink-0 px-3">
              <Image src="/decorations/logo.webp" alt="" aria-hidden="true" fill sizes="36px" className="object-contain" />
            </div>
            <span className="text-2xl font-black text-p5-red tracking-tighter font-bebas">ADJI</span>
            <span className="text-2xl font-black text-white font-bebas">.D.I</span>
            <div className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-[2px] bg-p5-red transition-all duration-300" />
          </motion.a>
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="relative px-4 py-2 text-sm font-bold tracking-wider text-white/70 hover:text-white transition-colors group">
                <span className="relative z-10">{item.label}</span>
                <div className="absolute inset-0 bg-p5-red opacity-0 group-hover:opacity-100 transition-opacity duration-200" style={{ transform: "skewX(-8deg)" }} />
              </a>
            ))}
            {personalInfo.cvUrl && (
              <a href={personalInfo.cvUrl} download
                className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 bg-p5-red text-white text-xs font-black uppercase tracking-wider hover:bg-p5-dark-red transition-colors p5-tag">
                <Download size={14} aria-hidden="true" /> CV
              </a>
            )}
            <div className="w-[1px] h-6 bg-white/10 mx-3" />
            <div className="flex gap-2">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={`${s.label} profile (opens in a new tab)`}
                  className="p-2 text-white/60 hover:text-p5-red transition-colors hover:scale-110">{s.icon}</a>
              ))}
            </div>
          </div>
          <button className="md:hidden relative w-8 h-8 flex flex-col justify-center gap-1.5 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu">
            <span className={`block w-full h-[2px] bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-full h-[2px] bg-p5-red transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-full h-[2px] bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div id="mobile-menu" initial={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
            animate={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
            exit={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
            transition={{ duration: 0.4, ease: [0.77, 0, 0.175, 1] }}
            className="md:hidden bg-black/95 backdrop-blur-xl border-b-2 border-p5-red">
            {navItems.map((item, i) => (
              <motion.a key={item.label} href={item.href} initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.06 }} onClick={() => setMenuOpen(false)}
                className="block px-8 py-4 text-lg font-bold tracking-wider border-b border-white/5 hover:bg-p5-red/10 hover:pl-12 transition-all">
                <span className="text-p5-red mr-3 text-sm font-bebas" aria-hidden="true">0{i + 1}</span>{item.label}
              </motion.a>
            ))}
            {personalInfo.cvUrl && (
              <a href={personalInfo.cvUrl} download onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-8 py-4 text-lg font-bold tracking-wider bg-p5-red/10 text-p5-red hover:bg-p5-red/20 transition-all">
                <Download size={18} aria-hidden="true" /> {hero.cvCta}
              </a>
            )}
            <div className="flex gap-4 px-8 py-5">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  aria-label={`${s.label} profile (opens in a new tab)`}
                  className="p-2 text-white/60 hover:text-p5-red transition-colors">{s.icon}</a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
