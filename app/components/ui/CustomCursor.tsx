"use client";
import { useState, useEffect, useRef } from "react";

export const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [frame, setFrame] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);
  const frameRef = useRef(0);
  const animRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const TOTAL_FRAMES = 30;
  const FRAME_SIZE = 64;
  const FRAME_DURATION = 50;

  useEffect(() => {
    const tick = () => {
      frameRef.current = (frameRef.current + 1) % TOTAL_FRAMES;
      setFrame(frameRef.current);
      animRef.current = setTimeout(tick, FRAME_DURATION);
    };
    animRef.current = setTimeout(tick, FRAME_DURATION);
    return () => { if (animRef.current) clearTimeout(animRef.current); };
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const isHovering = !!(e.target as HTMLElement).closest(
        "a, button, [role='button'], input, [data-hover]"
      );
      setHovering(isHovering);
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, willChange: "transform" }}>
      <div style={{
        width: `${FRAME_SIZE}px`, height: `${FRAME_SIZE}px`,
        backgroundImage: "url('/cursor/sprite.png')",
        backgroundPosition: `-${frame * FRAME_SIZE}px 0px`,
        backgroundSize: `${TOTAL_FRAMES * FRAME_SIZE}px ${FRAME_SIZE}px`,
        backgroundRepeat: "no-repeat",
        transform: `translate(-8px, -8px) scale(${clicking ? 0.85 : hovering ? 1.15 : 1}) ${hovering ? "rotate(15deg)" : ""}`,
        transition: "transform 0.1s ease, filter 0.1s ease",
        filter: hovering
          ? "drop-shadow(0 0 6px rgba(255,0,0,0.8))"
          : clicking
          ? "drop-shadow(0 0 10px rgba(255,255,255,0.9)) brightness(1.3)"
          : "drop-shadow(0 0 3px rgba(255,0,0,0.4))",
      }} />
    </div>
  );
};