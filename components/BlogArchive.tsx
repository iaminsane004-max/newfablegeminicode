"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DISCOVERIES = [
  {
    slug: "kepler-anomaly",
    title: "Tachyon Burst Detected in Kepler Sector",
    summary: "Deep space scanners picked up structured microsecond tachyon anomalies orbiting the Kepler-186 stellar cluster, suggesting potential artificial signal arrays.",
    date: "2026.04.18",
    category: "RESEARCH // RADIO TELEMETRY",
    coordinates: "RA 19h 54m / DEC +44° 03'",
    glow: "rgba(34,211,238,0.2)",
  },
  {
    slug: "warp-field-ratio",
    title: "Warp Containment Enters Stage-4 Diagnostics",
    summary: "Engineers successfully compressed space-time coordinates by a ratio of 1.4:1 in low-gravity vacuum chambers, marking a massive leap forward for the Horizon Engine.",
    date: "2026.05.02",
    category: "ENGINEERING // PROPULSION",
    coordinates: "RA 04h 12m / DEC -12° 40'",
    glow: "rgba(167,139,250,0.2)",
  },
  {
    slug: "europa-oceans",
    title: "Liquid Aquifers Confirmed on Europa Surface",
    summary: "Thermal drills confirm vast subsurface saltwater lakes below the Europa ice caps. Automated probes will launch next month to study biological biomarkers.",
    date: "2026.06.10",
    category: "BIOLOGY // EXPLORATION",
    coordinates: "RA 12h 25m / DEC +08° 12'",
    glow: "rgba(45,212,191,0.2)",
  },
];

export default function BlogArchive() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="blog"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-28 px-6 border-t border-star-white/5"
    >
      <div className="text-center mb-16 z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          LOG ENTRIES // ARCHIVE
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-star-white">
          Stellar Log Archive
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          QUERY ACTIVE DATA STREAM CHANNELS FOR NEW CELESTIAL DISCOVERIES
        </p>
      </div>

      {/* Blog list layout */}
      <div className="flex flex-col gap-6 w-full max-w-4xl z-10">
        {DISCOVERIES.map((post, idx) => {
          const isHovered = hoveredIndex === idx;

          return (
            <article
              key={post.slug}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative cursor-pointer border border-star-white/5 bg-white/[0.01] hover:border-aurora-cyan/35 rounded-2xl p-6 backdrop-blur-md overflow-hidden transition-all duration-500 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
            >
              {/* Glow backlight reaction */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-500 blur-[80px]"
                style={{
                  background: post.glow,
                  opacity: isHovered ? 0.35 : 0,
                }}
              />

              <div className="max-w-2xl">
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-[9px] font-mono tracking-widest text-aurora-cyan/80 bg-aurora-cyan/[0.04] px-2 py-0.5 border border-aurora-cyan/20 rounded">
                    {post.category}
                  </span>
                  <span className="text-[10px] font-mono text-star-white/40">
                    COORD: {post.coordinates}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-star-white mt-3 group-hover:text-aurora-cyan transition-colors">
                  {post.title}
                </h3>

                <p className="text-xs text-star-white/60 leading-relaxed mt-2 line-clamp-2">
                  {post.summary}
                </p>
              </div>

              <div className="flex md:flex-col items-end gap-2 text-right w-full md:w-auto border-t border-star-white/5 md:border-t-0 pt-4 md:pt-0">
                <span className="text-[10px] font-mono text-star-white/30 block">
                  TRANSMIT DATE
                </span>
                <span className="text-sm font-bold font-mono text-star-white">
                  {post.date}
                </span>
              </div>

              {/* Holographic scanner preview drawer (reveals scanline) */}
              <AnimatePresence>
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="w-full border-t border-star-white/10 mt-4 pt-4 md:hidden text-xs text-star-white/70"
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-aurora-cyan/5 to-transparent animate-pulse pointer-events-none" />
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </section>
  );
}
