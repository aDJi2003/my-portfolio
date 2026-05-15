"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

// UI
import { CustomCursor } from "@/app/components/ui/CustomCursor";
import { LoadingScreen } from "@/app/components/ui/LoadingScreen";
import { MorganaMascot } from "@/app/components/ui/MorganaMascot";
import { MusicPlayer } from "@/app/components/ui/MusicPlayer";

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

export default function Home() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const [selectedCert, setSelectedCert] = useState<{
    name: string;
    credential: string;
  } | null>(null);
  const [showLoading, setShowLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -80]);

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
    <>
      <AnimatePresence mode="wait">
        {showLoading && (
          <LoadingScreen onComplete={() => setShowLoading(false)} />
        )}
      </AnimatePresence>

      <CustomCursor />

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

      <main className="min-h-screen relative overflow-hidden bg-p5-black text-white font-outfit">
        {/* ── CERTIFICATE MODAL ── */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
              onClick={() => setSelectedCert(null)}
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
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 p-2 bg-p5-red hover:bg-p5-dark-red text-white transition z-10 cursor-pointer p5-tag"
                >
                  <X size={20} />
                </button>
                <div className="relative aspect-video w-full bg-black">
                  <Image
                    src={selectedCert.credential}
                    alt={selectedCert.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="p-4 bg-p5-panel border-t-2 border-p5-red">
                  <h3 className="font-black text-white text-lg uppercase tracking-wide font-bebas">
                    {selectedCert.name}
                  </h3>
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
    </>
  );
}
