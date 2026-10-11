"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

const subscribeToPointer = (onChange: () => void) => {
  const mq = window.matchMedia(FINE_POINTER);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const hasFinePointer = () => window.matchMedia(FINE_POINTER).matches;

const TOTAL_FRAMES = 30;
const FRAME_SIZE = 64;
const FRAME_MS = 50;
/** Stop burning frames when the pointer has been still for a while. */
const IDLE_MS = 2000;

export const CustomCursor = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  // Only run where there is a real cursor to replace.
  const enabled = useSyncExternalStore(
    subscribeToPointer,
    hasFinePointer,
    () => false,
  );

  useEffect(() => {
    if (!enabled) return;

    const wrap = wrapRef.current;
    const sprite = spriteRef.current;
    if (!wrap || !sprite) return;

    let x = -100;
    let y = -100;
    let frame = 0;
    let hovering = false;
    let clicking = false;
    let lastFrameAt = 0;
    let lastMoveAt = performance.now();
    let raf = 0;

    const paint = () => {
      wrap.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      sprite.style.backgroundPosition = `-${frame * FRAME_SIZE}px 0px`;
      sprite.style.transform = `translate(-8px, -8px) scale(${
        clicking ? 0.85 : hovering ? 1.15 : 1
      })${hovering ? " rotate(15deg)" : ""}`;
      sprite.style.filter = hovering
        ? "drop-shadow(0 0 6px rgba(255,0,0,0.8))"
        : clicking
        ? "drop-shadow(0 0 10px rgba(255,255,255,0.9)) brightness(1.3)"
        : "drop-shadow(0 0 3px rgba(255,0,0,0.4))";
    };

    // One rAF loop drives both position and sprite animation - no React state,
    // so moving the mouse never triggers a re-render.
    const tick = (now: number) => {
      const idle = now - lastMoveAt > IDLE_MS;
      if (!idle && !document.hidden && now - lastFrameAt >= FRAME_MS) {
        frame = (frame + 1) % TOTAL_FRAMES;
        lastFrameAt = now;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      lastMoveAt = performance.now();
      hovering = !!(e.target as HTMLElement | null)?.closest?.(
        "a, button, [role='button'], input, [data-hover]",
      );
    };
    const onDown = () => { clicking = true; };
    const onUp = () => { clicking = false; };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ transform: "translate3d(-100px, -100px, 0)", willChange: "transform" }}
    >
      <div
        ref={spriteRef}
        style={{
          width: `${FRAME_SIZE}px`,
          height: `${FRAME_SIZE}px`,
          backgroundImage: "url('/cursor/sprite.png')",
          backgroundPosition: "0px 0px",
          backgroundSize: `${TOTAL_FRAMES * FRAME_SIZE}px ${FRAME_SIZE}px`,
          backgroundRepeat: "no-repeat",
          transition: "transform 0.1s ease, filter 0.1s ease",
        }}
      />
    </div>
  );
};
