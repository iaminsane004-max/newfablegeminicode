"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const GALLERY_PHOTOS = [
  {
    src: "/nebula_core.png",
    title: "Orion Nebula Core",
    desc: "A massive stellar nursery located 1,344 light years away. Captured during the cosmic ignition sequence.",
    depth: -180,
    xOffset: "-18%",
    yOffset: "-10%",
    glow: "shadow-[0_0_45px_rgba(167,139,250,0.3)] border-purple-500/40",
  },
  {
    src: "/black_hole.png",
    title: "Singularity Horizon",
    desc: "Gravitational lensing bending light around a supermassive black hole at the center of the galaxy.",
    depth: 50,
    xOffset: "22%",
    yOffset: "12%",
    glow: "shadow-[0_0_45px_rgba(34,211,238,0.35)] border-cyan-500/40",
  },
  {
    src: "/earth_sunrise.png",
    title: "Orbital Dawn",
    desc: "A thin blue line of atmosphere separating our home planet from the cold expanse of deep space.",
    depth: 280,
    xOffset: "-25%",
    yOffset: "25%",
    glow: "shadow-[0_0_45px_rgba(37,99,235,0.3)] border-blue-500/40",
  },
];

export default function ExperienceGallery() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Monitor scroll positioning inside this gallery section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Translate the gallery parent on Z-axis to create the walking effect
  const walkZ = useTransform(scrollYProgress, [0, 1], [-250, 450]);

  return (
    <div
      ref={containerRef}
      id="gallery"
      className="relative h-[200vh] bg-space-black flex items-center justify-center overflow-hidden border-t border-star-white/5"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        {/* HUD backdrop headers */}
        <div className="absolute top-20 text-center z-10">
          <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
            STELLAR ARCHIVE // GALLERY
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl text-star-white">
            Floating Museum
          </h2>
          <p className="mt-2 text-xs font-mono text-star-white/40 tracking-wider">
            SCROLL TO WALK THROUGH THE ZERO-G OBSERVATION ROOM
          </p>
        </div>

        {/* 3D Perspective Box */}
        <div
          className="relative w-full h-[60vh] max-w-5xl flex items-center justify-center"
          style={{
            perspective: "1000px",
            transformStyle: "preserve-3d",
          }}
        >
          <motion.div
            className="w-full h-full relative"
            style={{
              z: walkZ,
              transformStyle: "preserve-3d",
            }}
          >
            {/* Ambient Star Cluster */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(109,40,217,0.05)_0%,transparent_80%)] pointer-events-none" />

            {GALLERY_PHOTOS.map((photo, i) => (
              <motion.article
                key={photo.title}
                className={`absolute w-72 md:w-96 rounded-xl border p-3 bg-white/[0.02] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] select-none hover:${photo.glow}`}
                style={{
                  left: "50%",
                  top: "50%",
                  x: photo.xOffset,
                  y: photo.yOffset,
                  z: photo.depth,
                  transform: "translate(-50%, -50%)",
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Tech Bracket HUD overlay */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/20" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/20" />

                {/* Photo frame */}
                <div className="w-full aspect-video rounded-lg overflow-hidden border border-star-white/5 relative">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
                  />
                </div>

                <div className="mt-4 px-2">
                  <span className="text-[9px] font-mono tracking-widest text-aurora-cyan/80 block">
                    RECORD_FILE_0{i + 1}
                  </span>
                  <h3 className="font-display text-sm font-bold text-star-white mt-1">
                    {photo.title}
                  </h3>
                  <p className="text-[11px] text-star-white/50 leading-relaxed mt-2">
                    {photo.desc}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
