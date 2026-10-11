import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-p5-black text-white flex flex-col items-center justify-center px-6 text-center">
      <div className="absolute inset-0 p5-halftone opacity-30" aria-hidden="true" />
      <p className="relative text-p5-red text-sm font-black uppercase tracking-[0.4em]">
        Target not found
      </p>
      <h1 className="relative mt-4 text-7xl md:text-9xl font-black font-bebas tracking-tighter p5-shadow">
        404
      </h1>
      <p className="relative mt-4 max-w-md text-white/70">
        This palace does not exist. Even a Phantom Thief cannot steal what is
        not there.
      </p>
      <Link
        href="/"
        className="relative mt-10 px-8 py-4 bg-p5-red text-white font-black uppercase tracking-wider text-sm hover:bg-p5-dark-red transition-colors p5-btn"
      >
        Back to the hideout
      </Link>
    </main>
  );
}
