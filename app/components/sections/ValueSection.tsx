"use client";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { valueProps } from "@/app/data/portfolio";
import { SectionHeader } from "@/app/components/layout/SectionHeader";
import { ValueIcon } from "@/app/components/layout/ValueIcon";

export const ValueSection = () => (
  <section className="relative py-24 overflow-hidden">
    <div className="absolute inset-0 p5-halftone opacity-20" />
    {/* Shin — pojok kiri bawah */}
    <div className="max-w-6xl mx-auto px-6 relative z-10">
      <SectionHeader icon={<Rocket size={24} />}>
        WHAT I BRING TO THE TABLE
      </SectionHeader>
      <div className="grid md:grid-cols-3 gap-6">
        {valueProps.map((prop, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.12,
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative bg-p5-panel p-7 border-l-4 border-p5-red overflow-hidden p5-cut p5-hover-flash"
          >
            <div
              className="absolute top-0 right-0 w-20 h-20 bg-p5-red/5"
              style={{ clipPath: "polygon(100% 0, 100% 100%, 0 0)" }}
            />
            <div className="w-14 h-14 bg-p5-red/10 border border-p5-red/20 flex items-center justify-center mb-5 text-p5-red group-hover:bg-p5-red group-hover:text-white transition-all duration-300">
              <ValueIcon type={prop.icon} />
            </div>
            <h3 className="text-lg font-black text-white uppercase tracking-wide mb-3 font-bebas">
              {prop.title}
            </h3>
            <p className="text-white/40 text-sm leading-relaxed mb-5">
              {prop.desc}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-p5-red/10 border border-p5-red/20">
              <span className="w-1.5 h-1.5 bg-p5-red rounded-full" />
              <span className="text-p5-red text-xs font-bold tracking-wider uppercase">
                {prop.metric}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
