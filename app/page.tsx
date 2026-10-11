"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import {
  motion,
  AnimatePresence,
  MotionConfig,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import { X, ExternalLink } from "lucide-react";

// UI - client-only chrome, loaded after the page itself
const CustomCursor = dynamic(
  () => import("@/app/components/ui/CustomCursor").then((m) => m.CustomCursor),
  { ssr: false },
);
const MorganaMascot = dynamic(
  () => import("@/app/components/ui/MorganaMascot").then((m) => m.MorganaMascot),
  { ssr: false },
);
const MusicPlayer = dynamic(
  () => import("@/app/components/ui/MusicPlayer").then((m) => m.MusicPlayer),
  { ssr: false },
);
import { LoadingScreen } from "@/app/components/ui/LoadingScreen";

// Layout
import { Navbar } from "@/app/components/layout/Navbar";

// Sections
import { HeroSection } from "@/app/components/sections/HeroSection";
import { StatsSection } from "@/app/components/sections/StatsSection";
import { ValueSection } from "@/app/components/sections/ValueSection";
import { AboutSection } from "@/app/components/sections/AboutSection";
import { JourneySection } from "@/app/components/sections/JourneySection";
import { ProjectsSection } from "@/app/components/sections/ProjectsSection";
import { PublicationsSection } from "@/app/components/sections/PublicationsSection";
import { AwardsSection } from "@/app/components/sections/AwardsSection";
import { ContactSection } from "@/app/components/sections/ContactSection";

// Effects & Dividers
import { EyeRevealDivider } from "@/app/components/effects/EyeRevealDivider";
import { EyeRevealDividerFlip } from "@/app/components/effects/EyeRevealDividerFlip";
import { MonsterRevealDivider } from "@/app/components/effects/MonsterRevealDivider";
import { AllOutAttackDivider } from "@/app/components/effects/AllOutAttackDivider";

// Hooks & Data
import { useP5Sound } from "@/app/hooks/useP5Sound";
import { ProjectCategory } from "@/app/data/portfolio";

type SelectedCert = {
  name: string;
  credential: string;
  verifyUrl?: string;
};

export default function Home() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selectedCert, setSelectedCert] = useState<SelectedCert | null>(null);
  const [showLoading, setShowLoading] = useState(true);
  const reduceMotion = useReducedMotion();
  const lastFocused = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -80]);

  // Modal: remember what had focus, move focus in, restore it on close.
  useEffect(() => {
    if (selectedCert) {
      lastFocused.current = document.activeElement as HTMLElement;
      closeButtonRef.current?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setSelectedCert(null);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    lastFocused.current?.focus();
  }, [selectedCert]);

  const {
    soundOpen,
    soundClose,
    soundHover,
    soundSelect,
    soundSend,
    soundReceive,
    soundType,
    soundError,
    soundRip,
  } = useP5Sound();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[300] focus:bg-p5-red focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:uppercase focus:tracking-wider focus:text-white"
      >
        Skip to content
      </a>

      <AnimatePresence mode="wait">
        {showLoading && (
          <LoadingScreen onComplete={() => setShowLoading(false)} />
        )}
      </AnimatePresence>

      {!reduceMotion && <CustomCursor />}

      {!showLoading && (
        <MorganaMascot
          soundOpen={soundOpen}
          soundClose={soundClose}
          soundSend={soundSend}
          soundReceive={soundReceive}
          soundError={soundError}
          soundType={soundType}
        />
      )}
      {!showLoading && (
        <MusicPlayer soundSelect={soundSelect} soundHover={soundHover} />
      )}

      <main
        id="main"
        className="min-h-screen relative overflow-hidden bg-p5-black text-white font-outfit"
      >
        {/* ── CERTIFICATE MODAL ── */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
              onClick={() => setSelectedCert(null)}
              role="dialog"
              aria-modal="true"
              aria-label={selectedCert.name}
            >
              <motion.div
                initial={{ scale: 0.8, y: 40 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.85, y: 40, opacity: 0 }}
                transition={{ type: "spring", damping: 22, stiffness: 300 }}
                className="relative max-w-4xl w-full bg-p5-panel border-2 border-p5-red overflow-hidden p5-cut"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  ref={closeButtonRef}
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate"
                  className="absolute top-4 right-4 p-2 bg-p5-red hover:bg-p5-dark-red text-white transition z-10 cursor-pointer p5-tag"
                >
                  <X size={20} />
                </button>
                <div className="relative aspect-video w-full bg-black">
                  <Image
                    src={selectedCert.credential}
                    alt={selectedCert.name}
                    fill
                    sizes="(max-width: 896px) 100vw, 896px"
                    className="object-contain"
                  />
                </div>
                <div className="p-4 bg-p5-panel border-t-2 border-p5-red flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-black text-white text-lg uppercase tracking-wide font-bebas">
                    {selectedCert.name}
                  </h3>
                  {selectedCert.verifyUrl && (
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-p5-red text-white text-xs font-black uppercase tracking-wider hover:bg-p5-dark-red transition-colors p5-tag"
                    >
                      Verify <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <Navbar />
        <HeroSection heroOpacity={heroOpacity} heroY={heroY} />
        <StatsSection />
        <ValueSection />
        <AboutSection />
        <EyeRevealDivider onReveal={soundRip} />
        <JourneySection />
        <AllOutAttackDivider />
        <ProjectsSection filter={filter} setFilter={setFilter} />
        <EyeRevealDividerFlip onReveal={soundRip} />
        <PublicationsSection />
        <AllOutAttackDivider />
        <AwardsSection setSelectedCert={setSelectedCert} />
        <MonsterRevealDivider onReveal={soundRip} />
        <ContactSection />
      </main>
    </MotionConfig>
  );
}
