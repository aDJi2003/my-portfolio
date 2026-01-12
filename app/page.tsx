"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  BookOpen,
  Code2,
  Terminal,
  Award,
  Brain,
  Briefcase,
  X,
  ArrowUpRight,
} from "lucide-react";
import {
  personalInfo,
  skills,
  journey,
  projects,
  certifications,
  awards,
  ProjectCategory,
} from "./data/portfolio";

const GradientBlob = ({ className }: { className: string }) => (
  <div
    className={`absolute rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob ${className}`}
  ></div>
);

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function Home() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selectedCert, setSelectedCert] = useState<{
    name: string;
    credential: string;
  } | null>(null);

  const filteredProjects = projects.filter((project) =>
    filter === "All" ? true : project.category === filter
  );

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#09090b] text-slate-200 font-sans selection:bg-cyan-500/30">
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedCert(null)} // Klik background untuk tutup
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()} // Supaya klik di gambar tidak menutup modal
            >
              {/* Tombol Close */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-red-500/80 rounded-full text-white transition z-10 cursor-pointer"
              >
                <X size={20} />
              </button>

              {/* Gambar Sertifikat Full */}
              <div className="relative aspect-video w-full bg-zinc-950">
                <Image
                  src={selectedCert.credential}
                  alt={selectedCert.name}
                  fill
                  className="object-contain" // Agar gambar pas dan tidak terpotong
                />
              </div>

              {/* Caption Nama Sertifikat */}
              <div className="p-4 bg-zinc-900 border-t border-white/10 text-center">
                <h3 className="font-bold text-white text-lg">
                  {selectedCert.name}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- DYNAMIC BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <GradientBlob className="top-0 -left-4 w-96 h-96 bg-purple-500" />
        <GradientBlob className="top-0 -right-4 w-96 h-96 bg-cyan-500 animation-delay-2000" />
        <GradientBlob className="-bottom-8 left-20 w-96 h-96 bg-blue-500 animation-delay-4000" />
      </div>

      {/* --- NAVBAR --- */}
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center gap-6 shadow-2xl">
          <span
            className="font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-purple-500 cursor-pointer"
            onClick={() => window.scrollTo(0, 0)}
          >
            ADJI.D.I
          </span>
          <div className="h-4 w-px bg-white/10"></div>
          <div className="flex gap-4">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              className="hover:text-cyan-400 transition-colors hover:scale-110"
            >
              <Github size={20} />
            </a>
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              className="hover:text-cyan-400 transition-colors hover:scale-110"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={personalInfo.socials.medium}
              target="_blank"
              className="hover:text-cyan-400 transition-colors hover:scale-110"
            >
              <BookOpen size={20} />
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 relative z-10 pb-20">
        {/* --- 1. HERO SECTION --- */}
        <section className="pt-40 pb-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-cyan-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Available for Projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
          >
            Engineering the <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 via-blue-500 to-purple-600">
              Future of Data
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed"
          >
            {personalInfo.headline}
          </motion.p>
        </section>

        {/* --- 2. ABOUT & TECH STACK (BENTO GRID) --- */}
        <section className="mb-32">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {/* Bio Box */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-2 bg-linear-to-br from-white/5 to-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:border-cyan-500/30 transition-colors"
            >
              <h3 className="text-2xl font-bold text-white mb-4">About Me</h3>
              <p className="text-slate-400 leading-relaxed mb-6">
                {personalInfo.about}
              </p>
              
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-cyan-500/10 text-cyan-400 rounded-lg text-xs font-mono border border-cyan-500/20">
                  #DataEngineering
                </span>
                <span className="px-3 py-1 bg-purple-500/10 text-purple-400 rounded-lg text-xs font-mono border border-purple-500/20">
                  #MachineLearning
                </span>
                <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-lg text-xs font-mono border border-blue-500/20">
                  #FrontEnd
                </span>
              </div>
            </motion.div>

            {/* Tech Stack Box */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-1 bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-3xl p-8 flex flex-col justify-center"
            >
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Terminal size={20} /> Tech Stack
              </h3>
              <div className="space-y-4">
                {skills.map((group) => (
                  <div key={group.name}>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                      {group.name}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.slice(0, 6).map((item) => (
                        <span
                          key={item}
                          className="px-2 py-0.5 text-[10px] bg-white/10 rounded text-slate-300 border border-white/5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* --- 3. MY JOURNEY (TIMELINE) --- */}
        <section className="mb-32">
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-2">
            <Briefcase className="text-cyan-500" /> Professional Journey
          </h2>
          <div className="relative border-l border-white/10 ml-3 md:ml-6 space-y-12">
            {journey.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: idx * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                <div className="absolute -left-1.5 top-2 h-3 w-3 rounded-full bg-cyan-500 ring-4 ring-black" />
                <span className="text-sm text-cyan-400 font-mono mb-1 block">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <div className="text-sm text-slate-500 mb-2 font-semibold">
                  {item.organization}
                </div>
                <p className="text-slate-400 text-sm max-w-lg leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- 4. PROJECTS --- */}
        <section className="mb-32">
          <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
            <h2 className="text-3xl font-bold text-white flex items-center gap-2">
              <Code2 className="text-purple-500" /> Selected Works
            </h2>
            <div className="flex p-1 bg-white/5 rounded-xl border border-white/10 overflow-x-auto">
              {["All", "ML", "DE", "SE"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat as ProjectCategory)}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors z-10 whitespace-nowrap ${
                    filter === cat
                      ? "text-black"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {filter === cat && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-cyan-400 rounded-lg -z-10"
                    />
                  )}
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid md:grid-cols-2 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.a
                  key={project.id}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group block bg-zinc-900/40 border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all cursor-pointer"
                >
                  <div className="h-48 overflow-hidden relative">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-zinc-900 to-transparent opacity-80" />
                  </div>

                  <div className="p-6 relative -mt-12 z-10">
                    <div className="flex justify-between items-center mb-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                          project.category === "ML"
                            ? "bg-purple-500/10 text-purple-400 border-purple-500/20"
                            : project.category === "DE"
                            ? "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                            : "bg-orange-500/10 text-orange-400 border-orange-500/20"
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs text-slate-500 px-2 py-1 rounded bg-black/40 border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </motion.div>
          <div className="mt-12 text-center">
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:border-cyan-500/30 hover:scale-105 transition-all group"
            >
              <Github
                size={20}
                className="text-slate-400 group-hover:text-white transition-colors"
              />
              <span className="font-medium text-slate-300 group-hover:text-white">
                View more projects on GitHub
              </span>
              <ArrowUpRight
                size={16}
                className="text-slate-500 group-hover:text-cyan-400 transition-colors"
              />
            </a>
          </div>
        </section>

        {/* --- 5. CERTIFICATIONS & AWARDS --- */}
        <section className="mb-32 grid md:grid-cols-2 gap-12">
          {/* Certifications - KLIK UNTUK BUKA MODAL */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Award className="text-yellow-500" /> Certifications
            </h2>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedCert(cert)}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/30 hover:scale-[1.02] transition cursor-pointer group"
                >
                  {/* UPDATED: Menghapus class 'grayscale' agar logo selalu berwarna */}
                  <Image
                    src={cert.logo}
                    alt="logo"
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div>
                    {/* UPDATED: Title text-white (putih terang), berubah cyan saat hover */}
                    <h4 className="font-bold text-white text-sm group-hover:text-cyan-400 transition-colors">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-slate-400">
                      {cert.issuer} • {cert.date}
                    </p>
                    <p className="text-[10px] text-cyan-500/70 mt-1 flex items-center gap-1">
                      Click to view certificate
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Awards (Biarkan sama) */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Brain className="text-pink-500" /> Honors & Awards
            </h2>
            <div className="space-y-4">
              {awards.map((award, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-linear-to-br from-white/5 to-transparent border border-white/10 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 p-16 bg-yellow-500/10 blur-2xl rounded-full -mr-10 -mt-10 pointer-events-none" />
                  <h4 className="font-bold text-white text-sm relative z-10">
                    {award.title}
                  </h4>
                  <p className="text-xs text-cyan-400 mb-2 relative z-10">
                    {award.event} • {award.year}
                  </p>
                  <p className="text-xs text-slate-500 relative z-10">
                    {award.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- 6. CONTACT & FOOTER --- */}
        <section className="text-center py-20 border-t border-white/10">
          <h2 className="text-4xl font-bold text-white mb-6">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            I am currently open to full-time roles, freelance projects, or
            collaborative research in Data Engineering & AI.
          </p>
          <a
            href={personalInfo.socials.email}
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-bold rounded-full hover:bg-cyan-400 transition-transform hover:scale-105"
          >
            <Mail size={18} /> Contact Me
          </a>
          <div className="mt-20 text-slate-600 text-sm">
            © {new Date().getFullYear()} Adji Dharmawan Indrianto.
          </div>
        </section>
      </div>
    </main>
  );
}
