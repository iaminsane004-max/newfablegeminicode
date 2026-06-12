"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CREW = [
  {
    name: "Commander Alex Mercer",
    role: "Ares Program Director",
    id: "CREW-01",
    status: "ACTIVE",
    sector: "GRID-4B",
    details: "Former fighter pilot with over 4,500 hours of deep space scout command. Led the first manned mission to the Jupiter orbital stations.",
    heartRate: "62 BPM",
    o2Pressure: "98.4%",
    glowColor: "rgba(34,211,238,0.2)",
    accentColor: "border-cyan-500/40 text-cyan-400",
  },
  {
    name: "Dr. Elena Rostova",
    role: "Quantum Astrophysicist",
    id: "CREW-02",
    status: "STANDBY",
    sector: "LAB-X9",
    details: "Pioneered tachyon pulse sensors and dark matter drive cooling loops. Coordinates research into cosmic singularity physics.",
    heartRate: "68 BPM",
    o2Pressure: "99.1%",
    glowColor: "rgba(167,139,250,0.2)",
    accentColor: "border-purple-500/40 text-purple-400",
  },
  {
    name: "Lt. Kaelen Vance",
    role: "Navigation Pilot",
    id: "CREW-03",
    status: "ACTIVE",
    sector: "BRIDGE-2A",
    details: "Specializes in wormhole trajectory entry calculations. Holds the solar record for fastest flight transit between Moon and Mars.",
    heartRate: "74 BPM",
    o2Pressure: "96.8%",
    glowColor: "rgba(45,212,191,0.2)",
    accentColor: "border-teal-500/40 text-teal-400",
  },
];

export default function Crew() {
  const [selectedCrew, setSelectedCrew] = useState<typeof CREW[0] | null>(null);

  return (
    <section
      id="crew"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-28 px-6 border-t border-star-white/5"
    >
      <div className="text-center mb-16 z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          CREW MANIFEST
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-star-white">
          Mission Officers
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          HOVER PROFILES FOR BIO-METRIC AND LIFE SUPPORT DIAGNOSTICS
        </p>
      </div>

      {/* Astronaut Card Grid */}
      <div className="grid gap-8 md:grid-cols-3 w-full max-w-5xl z-10">
        {CREW.map((member) => (
          <article
            key={member.id}
            onClick={() => setSelectedCrew(member)}
            className="group relative cursor-pointer border border-star-white/5 bg-white/[0.01] hover:border-aurora-cyan/35 rounded-2xl p-6 backdrop-blur-md overflow-hidden transition-all duration-500"
          >
            {/* Identity Ring Rotation (behind portrait) */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-36 h-36 border border-dashed border-star-white/10 rounded-full group-hover:rotate-180 group-hover:border-aurora-cyan/40 duration-[6s] transition-transform pointer-events-none" />

            {/* Avatar Space Shield */}
            <div className="relative w-32 h-32 mx-auto rounded-full bg-space-black/80 border border-star-white/10 flex items-center justify-center overflow-hidden">
              {/* Helmet scan laser line */}
              <div className="absolute inset-x-0 h-0.5 bg-aurora-cyan/50 shadow-[0_0_8px_#22d3ee] top-0 group-hover:animate-[bounce_2s_infinite_linear] pointer-events-none" />

              {/* Wireframe Astronaut Helmet Graphic (SVG) */}
              <svg className="w-16 h-16 text-star-white/30 group-hover:text-aurora-cyan transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08s5.97 1.09 6 3.08c-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
            </div>

            <div className="text-center mt-6">
              <span className="text-[9px] font-mono tracking-widest text-star-white/30 block mb-1">
                {member.id}
              </span>
              <h3 className="font-display text-lg font-bold text-star-white group-hover:text-aurora-cyan transition-colors">
                {member.name}
              </h3>
              <p className="text-xs text-star-white/50 mt-1">
                {member.role}
              </p>
            </div>

            {/* Pulse Indicator */}
            <div className="mt-5 border-t border-star-white/5 pt-4 flex items-center justify-between text-[10px] font-mono text-star-white/40">
              <span>SYSTEMS:</span>
              <span className="text-aurora-cyan font-bold flex items-center gap-1.5 animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-aurora-cyan" />
                NOMINAL
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Cinematic Modal Popup */}
      <AnimatePresence>
        {selectedCrew && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCrew(null)}
              className="absolute inset-0 bg-space-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full max-w-md border bg-space-black p-6 rounded-2xl shadow-2xl z-10 ${selectedCrew.accentColor}`}
              style={{
                boxShadow: `0 0 40px ${selectedCrew.glowColor}`,
              }}
            >
              {/* Corner tech indicators */}
              <div className="absolute top-4 right-4 flex items-center gap-2 font-mono text-[9px] text-star-white/40">
                <span>COMMS LINK: ESTABLISHED</span>
                <button
                  onClick={() => setSelectedCrew(null)}
                  className="p-1 rounded hover:bg-white/5 text-star-white/60 hover:text-star-white font-bold"
                >
                  [X]
                </button>
              </div>

              <span className="text-[10px] font-mono tracking-widest text-star-white/30 uppercase block">
                CREW MEMBER PROFILE
              </span>
              <h3 className="font-display text-2xl font-bold text-star-white mt-2">
                {selectedCrew.name}
              </h3>
              <span className="text-xs tracking-wider block font-mono text-star-white/50 mt-1">
                {selectedCrew.role}
              </span>

              <p className="mt-4 text-xs md:text-sm text-star-white/70 leading-relaxed border-t border-star-white/10 pt-4">
                {selectedCrew.details}
              </p>

              {/* Bio-metric telemetry outputs */}
              <div className="mt-6 space-y-3">
                <h4 className="text-[9px] font-mono tracking-widest text-star-white/30 uppercase">
                  ACTIVE BIO-METRICS
                </h4>
                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-2.5 bg-white/[0.02] border border-star-white/5 rounded">
                    <span className="text-[8px] text-star-white/30 block mb-0.5">HEART RATE:</span>
                    <span className="font-bold text-star-white">{selectedCrew.heartRate}</span>
                  </div>
                  <div className="p-2.5 bg-white/[0.02] border border-star-white/5 rounded">
                    <span className="text-[8px] text-star-white/30 block mb-0.5">OXYGEN RATIO:</span>
                    <span className="font-bold text-star-white">{selectedCrew.o2Pressure}</span>
                  </div>
                  <div className="p-2.5 bg-white/[0.02] border border-star-white/5 rounded">
                    <span className="text-[8px] text-star-white/30 block mb-0.5">SECTOR LOC:</span>
                    <span className="font-bold text-star-white">{selectedCrew.sector}</span>
                  </div>
                  <div className="p-2.5 bg-white/[0.02] border border-star-white/5 rounded">
                    <span className="text-[8px] text-star-white/30 block mb-0.5">DUTY INDEX:</span>
                    <span className="font-bold text-star-white">{selectedCrew.status}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
