"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { P5Star } from "@/app/components/svg/P5Star";
import { bgm } from "@/app/data/portfolio";

export const MusicPlayer = ({
  soundSelect,
  soundHover,
}: {
  soundSelect: () => void;
  soundHover: () => void;
}) => {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [expanded, setExpanded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // The track is only fetched once the visitor actually asks for music, so a
  // first visit never pays for 3.4 MB of audio it may not want.
  const ensureAudio = () => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio(bgm.src);
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = volume;
    audio.addEventListener("loadedmetadata", () => {
      setDuration(audio.duration);
      setLoaded(true);
    });
    audio.addEventListener("timeupdate", () => setCurrentTime(audio.currentTime));
    audioRef.current = audio;
    return audio;
  };

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = "";
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    soundSelect();
    const audio = ensureAudio();
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      void audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <motion.div
      className="fixed bottom-6 left-6 z-[80]"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: "spring", damping: 20, stiffness: 200 }}
    >
      <AnimatePresence mode="wait">
        {expanded ? (
          /* ── EXPANDED PLAYER ── */
          <motion.div
            key="expanded"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 24, stiffness: 280 }}
            className="w-[280px] bg-black border-2 border-white/20 overflow-hidden"
          >
            {/* Trapezoid header */}
            <div className="relative h-10 flex-shrink-0">
              <div
                className="absolute inset-0 bg-p5-red"
                style={{ clipPath: "polygon(0 0, 100% 0, 96% 100%, 0 100%)" }}
              />
              <div className="absolute inset-0 flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  {/* Equalizer bars animation */}
                  <div className="flex items-end gap-[2px] h-4">
                    {[0, 1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="w-[3px] bg-white"
                        animate={
                          playing
                            ? {
                                height: ["40%", "100%", "60%", "80%", "40%"],
                              }
                            : { height: "20%" }
                        }
                        transition={{
                          duration: 0.6,
                          delay: i * 0.1,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-white font-black text-xs uppercase tracking-widest font-bebas">
                    NOW PLAYING
                  </span>
                </div>
                <button
                  onClick={() => {
                    soundSelect();
                    setExpanded(false);
                  }}
                  onMouseEnter={() => soundHover()}
                  aria-label="Collapse music player"
                  className="text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Decorative rule */}
            <div className="flex h-[2px]">
              <div className="flex-1 bg-white/80" />
              <div className="w-6 bg-p5-red" />
            </div>

            {/* Track info */}
            <div className="px-4 pt-4 pb-2">
              <div className="flex items-center gap-3 mb-4">
                {/* Album art placeholder */}
                <div
                  className="w-12 h-12 bg-p5-red/20 border border-p5-red/30 flex items-center justify-center flex-shrink-0 relative overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% 80%, 80% 100%, 0 100%)",
                  }}
                >
                  <motion.div
                    animate={playing ? { rotate: 360 } : { rotate: 0 }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  >
                    <P5Star size={24} className="text-p5-red/60" />
                  </motion.div>
                </div>
                <div className="flex-1 min-w-0">
                  {/* Scrolling track name - infinite seamless marquee */}
                  <div className="overflow-hidden">
                    {playing ? (
                      <div className="animate-marquee">
                        <span className="text-white text-xs font-black uppercase tracking-wide font-bebas pr-12">
                          {bgm.title}
                        </span>
                        <span aria-hidden="true" className="text-white text-xs font-black uppercase tracking-wide font-bebas pr-12">
                          {bgm.title}
                        </span>
                      </div>
                    ) : (
                      <span className="text-white text-xs font-black uppercase tracking-wide font-bebas">
                        {bgm.title}
                      </span>
                    )}
                  </div>
                  <div className="text-white/60 text-[9px] uppercase tracking-widest mt-0.5">
                    {loaded
                      ? formatTime(currentTime) + " / " + formatTime(duration)
                      : "Press play to load"}
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div
                className="relative h-[3px] bg-white/10 mb-4 cursor-pointer group"
                onClick={(e) => {
                  if (!audioRef.current || !duration) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = (e.clientX - rect.left) / rect.width;
                  audioRef.current.currentTime = pct * duration;
                }}
              >
                <motion.div
                  className="absolute top-0 left-0 h-full bg-p5-red"
                  style={{ width: `${progressPct}%` }}
                />
                {/* Thumb */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-white rotate-45 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ left: `calc(${progressPct}% - 4px)` }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between mb-4">
                {/* Volume */}
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-white/60 text-[9px] font-bold uppercase tracking-wider">
                    VOL
                  </span>
                  <label htmlFor="bgm-volume" className="sr-only">
                    Music volume
                  </label>
                  <input
                    id="bgm-volume"
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(volume * 100)}
                    onChange={(e) => setVolume(Number(e.target.value) / 100)}
                    className="flex-1 h-[3px] accent-p5-red cursor-pointer"
                  />
                </div>

                {/* Play/Pause button */}
                <button
                  onClick={togglePlay}
                  onMouseEnter={() => soundHover()}
                  aria-label={playing ? "Pause background music" : "Play background music"}
                  className="ml-4 w-10 h-10 bg-p5-red flex items-center justify-center hover:bg-white group transition-colors disabled:opacity-30 cursor-pointer flex-shrink-0"
                  style={{
                    clipPath: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)",
                  }}
                >
                  {playing ? (
                    <div className="flex gap-[3px] group-hover:[&>div]:bg-p5-red transition-colors">
                      <div className="w-[3px] h-4 bg-white" />
                      <div className="w-[3px] h-4 bg-white" />
                    </div>
                  ) : (
                    <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-l-[10px] border-l-white group-hover:border-l-p5-red ml-1 transition-colors" />
                  )}
                </button>
              </div>

              {/* Bottom decorative bar */}
              <div className="flex gap-1">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 h-[2px]"
                    animate={
                      playing
                        ? {
                            backgroundColor:
                              i < progressPct / 5
                                ? "#FF0000"
                                : "rgba(255,255,255,0.1)",
                          }
                        : {
                            backgroundColor: "rgba(255,255,255,0.05)",
                          }
                    }
                  />
                ))}
              </div>
            </div>

            {/* Bottom border */}
            <div className="flex h-[2px] mt-2">
              <div className="w-6 bg-p5-red" />
              <div className="flex-1 bg-white/20" />
            </div>
          </motion.div>
        ) : (
          /* ── COLLAPSED - mini button ── */
          <motion.button
            key="collapsed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => {
              soundSelect();
              setExpanded(true);
            }}
            onMouseEnter={() => soundHover()}
            aria-label="Open music player"
            className="relative flex items-center gap-3 bg-black border-2 border-white/20 hover:border-p5-red px-4 py-2.5 transition-all group cursor-pointer"
            style={{ clipPath: "polygon(0 0, 100% 0, 96% 100%, 0 100%)" }}
          >
            {/* Equalizer bars */}
            <div className="flex items-end gap-[2px] h-4">
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="w-[3px] bg-p5-red group-hover:bg-white transition-colors"
                  animate={
                    playing
                      ? {
                          height: ["30%", "100%", "50%", "80%", "30%"],
                        }
                      : { height: "20%" }
                  }
                  transition={{
                    duration: 0.6,
                    delay: i * 0.1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
            <span className="text-white/70 group-hover:text-white text-[10px] font-black uppercase tracking-widest font-bebas transition-colors">
              {playing ? "NOW PLAYING" : "MUSIC"}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
