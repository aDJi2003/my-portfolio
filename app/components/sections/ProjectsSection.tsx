"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ArrowUpRight, Github, Trophy } from "lucide-react";
import { projects, personalInfo, Project, ProjectCategory } from "@/app/data/portfolio";
import { SectionHeader } from "@/app/components/layout/SectionHeader";
import { PhantomMask } from "@/app/components/svg/PhantomMask";
import { P5Star } from "@/app/components/svg/P5Star";
import { RedSlash } from "@/app/components/svg/RedSlash";

interface ProjectsSectionProps {
  filter: ProjectCategory;
  setFilter: (f: ProjectCategory) => void;
}

const CATEGORY_LABEL: Record<Exclude<ProjectCategory, "All">, string> = {
  AI: "GenAI",
  CV: "Vision",
  DS: "Data Sci",
};

const categoryLabel = (c: ProjectCategory) =>
  c === "All" ? "All" : CATEGORY_LABEL[c];

const categoryBadge = (c: ProjectCategory) =>
  c === "AI"
    ? "bg-p5-red text-white"
    : c === "CV"
    ? "bg-white text-black"
    : "bg-yellow-400 text-black";

/** Cards without a screenshot get a P5-styled plate instead of a broken image. */
const ProjectPlate = ({ project }: { project: Project }) => (
  <div className="absolute inset-0 bg-gradient-to-br from-[#1a0505] via-p5-panel-light to-black overflow-hidden">
    <div className="absolute inset-0 p5-halftone opacity-100" />
    <div className="absolute inset-0 p5-diagonal-stripes opacity-60" />
    <div
      className="absolute -right-8 -top-8 w-44 h-44 bg-p5-red/25"
      style={{ clipPath: "polygon(100% 0, 100% 100%, 0 0)" }}
    />
    <div
      className="absolute -left-10 bottom-0 w-52 h-20 bg-p5-red/15"
      style={{ clipPath: "polygon(0 100%, 100% 100%, 70% 0)" }}
    />
    <div className="absolute inset-0 flex items-center justify-center">
      <PhantomMask className="w-28 h-auto text-white opacity-[0.16]" />
    </div>
    <span
      className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-bebas text-5xl font-black uppercase tracking-[0.3em] text-white/[0.07]"
      aria-hidden="true"
    >
      {categoryLabel(project.category)}
    </span>
    <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-black/50 px-2 py-1">
      <Trophy size={14} className="text-p5-red" aria-hidden="true" />
      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">
        {project.tech[0]}
      </span>
    </div>
    <P5Star size={18} className="absolute top-4 right-4 text-p5-red/50" />
  </div>
);

const CardBody = ({ project }: { project: Project }) => (
  <>
    <div className="h-48 overflow-hidden relative bg-p5-panel-light">
      <div className="absolute inset-0 bg-gradient-to-br from-p5-red/20 to-transparent z-10" />
      {project.image ? (
        <Image
          src={project.image}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
      ) : (
        <ProjectPlate project={project} />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-p5-panel via-transparent to-transparent z-20" />
      <div className="absolute top-4 left-4 z-30">
        <span
          className={`px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] p5-tag ${categoryBadge(
            project.category,
          )}`}
        >
          {categoryLabel(project.category)}
        </span>
      </div>
      <div className="absolute bottom-3 right-3 z-30">
        <span className="px-2 py-1 bg-black/70 text-[9px] text-p5-red font-bold tracking-wider border border-p5-red/20">
          {project.impact}
        </span>
      </div>
    </div>
    <div className="p-6 relative">
      <h3 className="text-xl font-black text-white uppercase mb-2 group-hover:text-p5-red transition-colors font-bebas tracking-wide pr-10">
        {project.title}
      </h3>
      <p className="text-white/60 text-sm mb-4 line-clamp-3 leading-relaxed">
        {project.desc}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="text-[10px] text-white/60 px-2 py-1 bg-white/5 border border-white/10 font-medium"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </>
);

export const ProjectsSection = ({ filter, setFilter }: ProjectsSectionProps) => {
  const filteredProjects = projects.filter(
    (p) => filter === "All" || p.category === filter,
  );

  return (
    <section id="works" className="relative py-32 bg-[#0d0d0d] scroll-mt-20">
      <RedSlash className="top-0 left-0 w-64 h-16 opacity-50" />

      {["title_card_1", "title_card_2", "title_card_3"].map((card, i) => (
        <motion.div
          key={card}
          className={`absolute w-64 pointer-events-none hidden xl:block ${
            i === 0
              ? "top-12 right-6"
              : i === 1
              ? "top-[45%] -left-4"
              : "bottom-4 right-2"
          }`}
          initial={{ opacity: 0, rotate: 6, scale: 0.85 }}
          whileInView={{ opacity: 1, rotate: 3, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <Image
            src={`/decorations/${card}.webp`}
            alt=""
            width={280}
            height={200}
            className="object-contain opacity-15"
          />
        </motion.div>
      ))}

      <div
        className="absolute left-4 bottom-20 opacity-[0.04] pointer-events-none hidden lg:block"
        aria-hidden="true"
      >
        <PhantomMask className="w-48 h-auto" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
          <SectionHeader icon={<Eye size={24} />}>SELECTED TARGETS</SectionHeader>
          <div className="flex gap-1" role="group" aria-label="Filter projects by field">
            {(["All", "AI", "CV", "DS"] as ProjectCategory[]).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`relative px-5 py-2 text-sm font-black uppercase tracking-wider transition-all cursor-pointer p5-tag
                  ${
                    filter === cat
                      ? "bg-p5-red text-white"
                      : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10"
                  }`}
              >
                {categoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const href = project.repo ?? project.demo;
              const shared = {
                layout: true as const,
                initial: { opacity: 0, y: 50 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, scale: 0.9 },
                transition: { duration: 0.45, delay: idx * 0.06 },
                className:
                  "group block relative bg-p5-panel border border-white/5 overflow-hidden hover:border-p5-red/50 transition-all p5-cut p5-hover-flash",
              };

              return href ? (
                <motion.a
                  key={project.id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...shared}
                >
                  <CardBody project={project} />
                  <div className="absolute top-6 right-6 w-8 h-8 flex items-center justify-center group-hover:bg-p5-red transition-colors">
                    <ArrowUpRight
                      size={16}
                      className="text-white/40 group-hover:text-white transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="sr-only">
                    (opens {project.repo ? "repository" : "demo"} in a new tab)
                  </span>
                </motion.a>
              ) : (
                <motion.div key={project.id} {...shared}>
                  <CardBody project={project} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-p5-red/30 text-white/80 hover:text-white hover:border-p5-red hover:bg-p5-red/5 transition-all font-bold uppercase tracking-wider text-sm group p5-btn"
          >
            <Github size={20} className="group-hover:text-p5-red transition-colors" />
            View More on GitHub
            <ArrowUpRight size={16} className="group-hover:text-p5-red transition-colors" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
