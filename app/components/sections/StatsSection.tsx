"use client";
import { personalInfo } from "@/app/data/portfolio";
import { StatCounter } from "@/app/components/effects/StatCounter";

export const StatsSection = () => (
  <section className="relative py-14 bg-p5-panel overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-[3px] bg-p5-red" />
    <div className="absolute bottom-0 left-0 w-full h-[3px] bg-p5-red" />
    <div className="absolute inset-0 p5-diagonal-stripes opacity-50" />
    <div className="max-w-5xl mx-auto px-6 relative z-10 grid grid-cols-2 md:grid-cols-4 gap-8">
      {personalInfo.stats.map((s, i) => (
        <StatCounter key={i} value={s.value} label={s.label} delay={i * 0.1} />
      ))}
    </div>
  </section>
);