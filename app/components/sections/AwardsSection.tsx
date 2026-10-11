"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Brain, ArrowUpRight } from "lucide-react";
import { certifications, awards, Certification } from "@/app/data/portfolio";
import { SectionHeader } from "@/app/components/layout/SectionHeader";
import { P5Star } from "@/app/components/svg/P5Star";

interface AwardsSectionProps {
  setSelectedCert: (cert: Certification | null) => void;
}

const rankLabel = (rank?: number) => {
  if (rank === 1) return "1st place";
  if (rank === 2) return "2nd place";
  if (rank === 3) return "3rd place";
  return "Finalist";
};

const rankMedal = (rank?: number) => {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return "🏅";
};

export const AwardsSection = ({ setSelectedCert }: AwardsSectionProps) => (
  <section id="awards" className="relative py-32 bg-[#0d0d0d] scroll-mt-20">
    <div className="absolute inset-0 p5-diagonal-stripes opacity-40" />
    <div className="max-w-6xl mx-auto px-6 relative z-10">

      {/* ── SKILLS ACQUIRED ── */}
      <SectionHeader icon={<Award size={24} />}>SKILLS ACQUIRED</SectionHeader>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-24">
        {certifications.map((cert, i) => (
          <motion.button key={i} type="button"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            onClick={() => setSelectedCert(cert)}
            aria-label={`View certificate: ${cert.name} from ${cert.issuer}`}
            className="group relative text-left bg-p5-panel border border-white/5 overflow-hidden hover:border-p5-red/50 transition-all cursor-pointer p5-cut p5-hover-flash">
            <div className="relative w-full h-32 overflow-hidden bg-p5-panel-light">
              <Image src={cert.thumbnail} alt="" aria-hidden="true" fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-p5-panel via-p5-panel/60 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="px-2 py-0.5 bg-p5-red text-white text-[9px] font-black uppercase tracking-wider p5-tag">
                  {cert.category}
                </span>
              </div>
              <div className="absolute bottom-3 right-3 w-8 h-8 bg-white/10 backdrop-blur-sm rounded flex items-center justify-center overflow-hidden">
                <Image src={cert.logo} alt="" aria-hidden="true" width={24} height={24} className="rounded" />
              </div>
            </div>
            <div className="p-4">
              <h4 className="font-black text-white text-sm uppercase group-hover:text-p5-red transition-colors font-bebas tracking-wide leading-snug mb-1">
                {cert.name}
              </h4>
              <p className="text-xs text-white/60">{cert.issuer} • {cert.date}</p>
            </div>
            <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] bg-p5-red transition-all duration-500" />
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowUpRight size={14} className="text-p5-red" aria-hidden="true" />
            </div>
          </motion.button>
        ))}
      </div>

      {/* ── BATTLE RESULTS ── */}
      <SectionHeader icon={<Brain size={24} />}>BATTLE RESULTS</SectionHeader>
      <div className="space-y-4">
        {awards.map((award, i) => {
          const isFeatured = award.rank === 1;
          return (
            <motion.div key={i}
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className={`group relative overflow-hidden p5-hover-flash flex gap-0
                ${isFeatured
                  ? "border-2 border-p5-red bg-p5-panel p5-cut"
                  : "border border-white/10 bg-p5-panel/60 p5-cut-sm"}`}>
              <div className={`relative flex-shrink-0 overflow-hidden
                ${isFeatured ? "w-36 md:w-48" : "w-24 md:w-36"}`}>
                <Image src={award.image} alt="" aria-hidden="true" fill
                  sizes="(max-width: 768px) 144px, 192px"
                  className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-p5-panel" />
              </div>
              <div className={`flex-1 relative p-5 ${isFeatured ? "md:p-7" : ""}`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-p5-red/5 blur-2xl rounded-full -mr-16 -mt-16 group-hover:bg-p5-red/10 transition-colors pointer-events-none" />
                <div className="flex items-start gap-3 mb-2">
                  <span className={`text-xl flex-shrink-0 ${isFeatured ? "text-2xl" : ""}`} aria-hidden="true">
                    {rankMedal(award.rank)}
                  </span>
                  <span className="sr-only">{rankLabel(award.rank)}:</span>
                  <div>
                    <h4 className={`font-black text-white uppercase relative z-10 font-bebas tracking-wide
                      ${isFeatured ? "text-xl md:text-2xl text-p5-red" : "text-base"}`}>
                      {award.title}
                    </h4>
                    <p className={`text-p5-red font-bold relative z-10 ${isFeatured ? "text-sm" : "text-xs"}`}>
                      {award.event} • {award.year}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-white/70 relative z-10 leading-relaxed pl-9">{award.desc}</p>
                {isFeatured && (
                  <div className="absolute top-4 right-4">
                    <P5Star size={20} className="text-p5-red/20 group-hover:text-p5-red/40 transition-colors" />
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);
