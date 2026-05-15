"use client";
import { motion } from "framer-motion";
import { Brain, Cpu, Zap } from "lucide-react";
import { personalInfo, skills } from "@/app/data/portfolio";
import { SectionHeader } from "@/app/components/layout/SectionHeader";
import { TarotPattern } from "@/app/components/svg/TarotPattern";
import { P5Star } from "@/app/components/svg/P5Star";

export const AboutSection = () => (
  <section id="about" className="relative py-32 scroll-mt-20">
    <div className="absolute top-0 left-0 w-full h-32 bg-p5-panel"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 30%, 0 100%)" }} />
    <div className="absolute right-8 top-40 opacity-[0.06] pointer-events-none hidden lg:block">
      <TarotPattern className="w-28 h-auto" />
    </div>
    <div className="max-w-6xl mx-auto px-6 relative z-10 pt-16">
      <SectionHeader icon={<Brain size={24} />}>CONFIDANT PROFILE</SectionHeader>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <motion.div className="md:col-span-7"
          initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}>
          <div className="bg-p5-panel border-l-4 border-p5-red p-8 relative overflow-hidden p5-cut p5-hover-flash">
            <div className="absolute top-0 right-0 w-32 h-32 bg-p5-red/5"
              style={{ clipPath: "polygon(100% 0, 100% 100%, 0 0)" }} />
            <P5Star size={20} className="absolute top-4 right-4 text-p5-red/10" />
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-p5-red flex items-center justify-center p5-tag">
                <Cpu size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white uppercase tracking-wide font-bebas">
                  {personalInfo.name}
                </h3>
                <p className="text-sm text-p5-red font-bold flex items-center gap-1.5">
                  <Zap size={12} /> {personalInfo.title}
                </p>
              </div>
            </div>
            <p className="text-white/50 leading-relaxed mb-6 text-[15px]">{personalInfo.about}</p>
            <div className="flex flex-wrap gap-2">
              {["#GenerativeAI", "#ComputerVision", "#DeepLearning", "#RAG", "#MLOps"].map((tag) => (
                <span key={tag}
                  className="px-3 py-1 bg-p5-red/10 text-p5-red text-xs font-bold tracking-wider border border-p5-red/20 p5-tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-white/30 text-xs mb-2 uppercase tracking-[0.15em] font-bold">
                <span className="w-2 h-2 bg-p5-red"
                  style={{ clipPath: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)" }} /> EDUCATION
              </div>
              <h4 className="text-white font-bold">Universitas Gadjah Mada</h4>
              <p className="text-white/40 text-sm">B.Eng. Information Engineering • GPA: 3.68/4.00</p>
              <p className="text-white/25 text-xs mt-1">
                Coursework: AI, Data Engineering, Cloud Computing, Algorithms
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div className="md:col-span-5"
          initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <div className="bg-p5-panel border-l-4 border-white/10 p-8 h-full p5-cut p5-hover-flash">
            <h3 className="text-xl font-black text-white uppercase tracking-wide mb-6 flex items-center gap-2 font-bebas">
              <span className="text-p5-red">◆</span> AI ARSENAL
            </h3>
            <div className="space-y-5">
              {skills.map((group, gi) => (
                <motion.div key={group.name}
                  initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: gi * 0.08 }}>
                  <div className="text-[10px] text-p5-red uppercase tracking-[0.2em] font-bold mb-2">
                    {group.name}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span key={item}
                        className="px-2.5 py-1 text-[11px] bg-white/5 text-white/60 font-medium border border-white/10 hover:border-p5-red/50 hover:text-p5-red hover:bg-p5-red/5 transition-all cursor-default">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);