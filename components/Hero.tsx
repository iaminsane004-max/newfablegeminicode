"use client";

import dynamic from "next/dynamic";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const TITLE = "BEYOND THE STARS";

export default function Hero() {
  return (
    <section className="relative flex h-screen flex-col items-center justify-center overflow-hidden">
      <HeroScene />

      {/* Nebula glow accents */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-nebula-purple/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-cosmic-blue/20 blur-[120px]" />

      <p className="stardust-letter mb-6 text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 md:text-sm">
        A living universe awaits
      </p>

      <h1 className="px-4 text-center font-display text-5xl font-bold leading-tight md:text-8xl">
        {TITLE.split("").map((ch, i) => (
          <span
            key={i}
            className="stardust-letter inline-block"
            style={{ animationDelay: `${0.5 + i * 0.05}s` }}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </h1>

      <p
        className="stardust-letter mt-8 max-w-xl px-6 text-center text-base text-star-white/60 md:text-lg"
        style={{ animationDelay: "1.6s" }}
      >
        Beyond the stars lies possibility.
      </p>

      <div className="absolute bottom-10 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.4em] text-star-white/40">
          Begin descent
        </span>
        <span className="scroll-hint text-aurora-cyan">|</span>
      </div>
    </section>
  );
}
