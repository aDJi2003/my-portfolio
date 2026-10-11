"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="min-h-screen bg-p5-black text-white flex flex-col items-center justify-center px-6 text-center">
      <div className="absolute inset-0 p5-halftone opacity-30" aria-hidden="true" />
      <p className="relative text-p5-red text-sm font-black uppercase tracking-[0.4em]">
        Mission failed
      </p>
      <h1 className="relative mt-4 text-5xl md:text-7xl font-black font-bebas tracking-tighter p5-shadow">
        Something went wrong
      </h1>
      <p className="relative mt-4 max-w-md text-white/70">
        The infiltration hit a snag. Try again, or head back to the hideout.
      </p>
      <button
        onClick={reset}
        className="relative mt-10 px-8 py-4 bg-p5-red text-white font-black uppercase tracking-wider text-sm hover:bg-p5-dark-red transition-colors p5-btn cursor-pointer"
      >
        Try again
      </button>
    </main>
  );
}
