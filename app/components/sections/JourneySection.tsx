"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { journey } from "@/app/data/portfolio";
import { SectionHeader } from "@/app/components/layout/SectionHeader";
import { AnimatedSlashes } from "@/app/components/effects/AnimatedSlashes";

export const JourneySection = () => (
  <section id="journey" className="relative py-32 scroll-mt-20 overflow-hidden">
    <div className="absolute inset-0 p5-halftone opacity-30" />
    <AnimatedSlashes className="inset-0" />
    <div className="absolute right-0 top-0 bottom-0 w-[220px] pointer-events-none hidden xl:block opacity-10">
      <Image src="/decorations/zigzag.webp" alt="" aria-hidden="true" fill sizes="220px" className="object-contain object-right" />
    </div>
    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader icon={<Briefcase size={24} />}>PALACE INFILTRATION LOG</SectionHeader>
      <div className="relative ml-4 md:ml-8">
        <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-p5-red via-p5-red/40 to-transparent" />
        <div className="space-y-14">
          {journey.map((item, idx) => (
            <motion.div key={idx}
              initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="relative pl-10 md:pl-14 group">
              <div className="absolute -left-[6px] top-3 w-3 h-3 bg-p5-red group-hover:scale-[1.8] transition-transform duration-300"
                style={{ clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)" }} />
              <div className="inline-block bg-p5-red text-white text-xs font-black tracking-wider px-4 py-1.5 mb-3 p5-tag">
                {item.year}
              </div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight group-hover:text-p5-red transition-colors font-bebas">
                {item.title}
              </h3>
              <div className="text-sm text-white/70 font-bold mb-3">
                {item.organization} • {item.location}
              </div>
              <p className="text-white/70 text-sm max-w-2xl leading-relaxed mb-4">{item.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span key={tag}
                    className="px-2 py-0.5 text-[10px] bg-p5-red/10 text-p5-red border border-p5-red/15 font-semibold">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);