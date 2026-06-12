"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const TRAVELERS = [
  {
    author: "Capt. Sarah Jenkins",
    station: "Kepler-186 Station",
    message: "The dark matter engines cut down our voyage times by ninety percent. Crossing the gap between clusters used to be a dream. Now it is a routine freight route.",
    date: "SOL-84.19",
  },
  {
    author: "Marcus Vance",
    station: "Mars Colony Beta",
    message: "Erecting the pressurized domes went smoother than anyone expected. The holographic telemetry kept structural integrity flawless during solar storms.",
    date: "SOL-104.5",
  },
  {
    author: "Lyra Sterling",
    station: "Chronos Gate Hub",
    message: "We observed a temporal tachyon anomaly near the event horizon. The navigational shield held perfectly, absorbing 400 GW of raw energy output.",
    date: "SOL-112.9",
  },
];

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      ref={containerRef}
      id="testimonials"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-28 px-6 border-t border-star-white/5"
    >
      {/* Animated Constellation SVG Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <svg className="w-full h-full opacity-25">
          <line
            x1="10%"
            y1="30%"
            x2="50%"
            y2="50%"
            stroke="#22d3ee"
            strokeWidth="1.5"
            strokeDasharray="8 8"
            className="animate-[dash_20s_infinite_linear]"
          />
          <line
            x1="50%"
            y1="50%"
            x2="90%"
            y2="70%"
            stroke="#8b5cf6"
            strokeWidth="1.5"
            strokeDasharray="8 8"
            className="animate-[dash_20s_infinite_linear]"
          />
          <line
            x1="90%"
            y1="70%"
            x2="20%"
            y2="85%"
            stroke="#2dd4bf"
            strokeWidth="1.5"
            strokeDasharray="8 8"
            className="animate-[dash_20s_infinite_linear]"
          />
        </svg>
      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -400;
          }
        }
      `}</style>

      <div className="text-center mb-16 z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          REPORTS // INTERSTELLAR LOGS
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-star-white">
          Traveler Chronicles
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          PASSENGER REPORTS BROADCASTING FROM DEEP SPACE OUTPOSTS
        </p>
      </div>

      {/* Capsules Stack */}
      <div className="flex flex-col gap-12 w-full max-w-3xl z-10">
        {TRAVELERS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const isEven = idx % 2 === 0;

          return (
            <motion.article
              key={item.author}
              initial={{ opacity: 0, x: isEven ? -100 : 100, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className={`cursor-pointer rounded-2xl border p-6 bg-white/[0.01] backdrop-blur-md transition-all duration-300 relative overflow-hidden select-none hover:bg-white/[0.03] ${
                isOpen
                  ? "border-aurora-cyan shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                  : "border-star-white/5"
              }`}
            >
              {/* Outer Diagonal Capsule corners */}
              <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-star-white/10 to-transparent pointer-events-none" />

              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-star-white/30 block mb-0.5">
                    TRANSMISSION RECORD // {item.date}
                  </span>
                  <h3 className="font-display text-lg font-bold text-star-white">
                    {item.author}
                  </h3>
                  <span className="text-xs text-aurora-cyan/80 font-mono tracking-wider">
                    {item.station}
                  </span>
                </div>

                <button
                  className={`text-[10px] font-mono tracking-widest uppercase border border-star-white/15 px-3 py-1.5 rounded transition-all ${
                    isOpen ? "border-aurora-cyan text-aurora-cyan" : "text-star-white/40"
                  }`}
                >
                  {isOpen ? "SEAL CAPSULE" : "DECRYPT SIGNAL"}
                </button>
              </div>

              {/* Reveal text area */}
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden"
              >
                <p className="mt-6 font-display text-sm md:text-base leading-relaxed text-star-white/70 italic border-l-2 border-aurora-cyan pl-4">
                  "{item.message}"
                </p>
                <div className="mt-4 flex items-center justify-between font-mono text-[9px] text-star-white/30">
                  <span>CRYPTO BUFFER: BLOWFISH-X</span>
                  <span>DILATION RANGE: DIRECT RECEIVE</span>
                </div>
              </motion.div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
