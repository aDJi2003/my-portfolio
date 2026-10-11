"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { PenTool, BookOpen, ArrowUpRight } from "lucide-react";
import { publications, personalInfo } from "@/app/data/portfolio";
import { SectionHeader } from "@/app/components/layout/SectionHeader";
import { AnimatedSlashes } from "@/app/components/effects/AnimatedSlashes";

export const PublicationsSection = () => (
  <section id="blog" className="relative py-32 scroll-mt-20">
    <div className="absolute inset-0 bg-[#0d0d0d]" />
    <AnimatedSlashes className="inset-0" />
    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader icon={<PenTool size={24} />}>FIELD NOTES</SectionHeader>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {publications.map((pub, i) => (
          <motion.a key={i} href={pub.link} target="_blank" rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group relative bg-p5-panel p-6 border border-white/5 hover:border-p5-red/40 transition-all overflow-hidden p5-cut p5-hover-flash">
            <div className="relative w-full h-36 mb-4 overflow-hidden bg-p5-panel-light">
              <Image src={pub.image} alt="" aria-hidden="true" fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-p5-panel to-transparent" />
            </div>
            <div className="flex items-center justify-between mb-4">
              <div className="inline-flex items-center gap-2">
                <BookOpen size={14} className="text-p5-red" />
                <span className="text-[10px] text-p5-red font-bold uppercase tracking-wider">{pub.platform}</span>
              </div>
              <span className="text-[10px] text-white/60 font-medium">{pub.date}</span>
            </div>
            <h3 className="text-base font-black text-white uppercase mb-3 group-hover:text-p5-red transition-colors font-bebas tracking-wide leading-snug">
              {pub.title}
            </h3>
            <p className="text-white/65 text-sm leading-relaxed mb-5 line-clamp-3">{pub.desc}</p>
            <div className="flex items-center justify-between mt-auto">
              <span className="text-[10px] text-white/60 font-medium">{pub.readTime}</span>
              <div className="flex items-center gap-1 text-white/60 group-hover:text-p5-red transition-colors">
                <span className="text-[10px] font-bold uppercase tracking-wider">Read</span>
                <ArrowUpRight size={12} />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] bg-p5-red transition-all duration-500" />
          </motion.a>
        ))}
      </div>
      <motion.div className="mt-10 text-center"
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <a href={personalInfo.socials.medium} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-3 px-8 py-4 border-2 border-p5-red/30 text-white/80 hover:text-white hover:border-p5-red hover:bg-p5-red/5 transition-all font-bold uppercase tracking-wider text-sm group p5-btn">
          <BookOpen size={20} className="group-hover:text-p5-red transition-colors" />
          Read More on Medium
          <ArrowUpRight size={16} className="group-hover:text-p5-red transition-colors" />
        </a>
      </motion.div>
    </div>
  </section>
);