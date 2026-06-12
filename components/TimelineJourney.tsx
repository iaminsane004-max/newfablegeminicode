"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { motion, useScroll, useTransform } from "framer-motion";

const MILESTONES = [
  {
    year: "1957",
    title: "Sputnik 1 Orbit",
    desc: "The dawn of the Space Age. Earth's first artificial satellite launches, transmitting radio pings from low orbit.",
    xOffset: -80,
  },
  {
    year: "1969",
    title: "Apollo 11 Landing",
    desc: "Humanity sets foot on another world. Neil Armstrong leaves the first footprint in the lunar dust of Tranquility Base.",
    xOffset: 80,
  },
  {
    year: "1977",
    title: "Voyager Voyager 1",
    desc: "Journey to the outer worlds and beyond. Voyager launches to study the gas giants, eventually crossing into interstellar space.",
    xOffset: -80,
  },
  {
    year: "2026",
    title: "Artemis Gateway",
    desc: "A permanent presence. Establishing human-occupied lunar orbiters and orbital supply lines for interplanetary launch.",
    xOffset: 80,
  },
  {
    year: "2035",
    title: "Mars Footprints",
    desc: "First human landing on the red desert sands. Laying the blueprint for a multi-planetary future.",
    xOffset: -80,
  },
];

/* -------------------------- 3D Spaceship Mesh ---------------------------- */

function Spaceship({ scrollProgress }: { scrollProgress: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const elapsed = state.clock.getElapsedTime();
    // Hover drift animation
    ref.current.position.y = Math.sin(elapsed * 2) * 0.15;
    // Slow rotational roll
    ref.current.rotation.z = Math.sin(elapsed * 0.5) * 0.2;
    ref.current.rotation.y = elapsed * 0.6;
  });

  return (
    <group ref={ref}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={2.0} color="#22d3ee" />

      {/* Futuristic Diamond Ship */}
      <mesh>
        <octahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#3b82f6"
          wireframe
          roughness={0.2}
          metalness={0.9}
          emissive="#22d3ee"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Thruster Engine Flame */}
      <mesh position={[0, -0.8, 0]}>
        <coneGeometry args={[0.15, 0.4, 8]} />
        <meshBasicMaterial color="#ef4444" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

export default function TimelineJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeYear, setActiveYear] = useState(MILESTONES[0].year);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress to spacecraft side-to-side drift along the cosmic highway
  const shipX = useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, 1.2, -1.2, 1.2, 0]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const idx = Math.min(
        MILESTONES.length - 1,
        Math.max(0, Math.floor(latest * MILESTONES.length))
      );
      setActiveYear(MILESTONES[idx].year);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div
      ref={containerRef}
      id="timeline"
      className="relative h-[250vh] bg-space-black"
    >
      {/* Highway Vector Canvas background */}
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 pointer-events-none z-0">
        <div className="h-full w-full bg-gradient-to-b from-aurora-cyan/40 via-nebula-purple/40 to-energy-teal/40 border-l border-dashed border-star-white/10" />
      </div>

      {/* Sticky Spacecraft viewport */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center pointer-events-none z-10 overflow-hidden">
        <motion.div
          className="w-48 h-48"
          style={{
            x: useTransform(shipX, (val) => `${val * 100}px`),
          }}
        >
          <Canvas camera={{ position: [0, 0, 2.2], fov: 45 }}>
            <Spaceship scrollProgress={0} />
            <Sparkles count={50} scale={[2, 2, 2]} size={1.5} speed={0.8} color="#22d3ee" />
          </Canvas>
        </motion.div>
      </div>

      {/* Milestones Content Overlay */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 py-32 flex flex-col justify-between h-full">
        {MILESTONES.map((m, idx) => {
          const isActive = m.year === activeYear;
          return (
            <motion.div
              key={m.year}
              initial={{ opacity: 0.15, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, margin: "-20% 0px -40% 0px" }}
              transition={{ duration: 0.6 }}
              className="my-36 flex flex-col"
              style={{
                alignSelf: idx % 2 === 0 ? "flex-start" : "flex-end",
                width: "min(100%, 400px)",
              }}
            >
              <div
                className={`p-6 rounded-xl border backdrop-blur-md transition-all duration-500 bg-white/[0.01] ${
                  isActive
                    ? "border-aurora-cyan shadow-[0_0_25px_rgba(34,211,238,0.12)] bg-aurora-cyan/[0.02]"
                    : "border-star-white/5"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono text-3xl font-bold tracking-wider ${
                      isActive ? "text-aurora-cyan" : "text-star-white/40"
                    }`}
                  >
                    {m.year}
                  </span>
                  <span className="text-[10px] font-mono tracking-widest text-star-white/30 uppercase">
                    MILESTONE {idx + 1}
                  </span>
                </div>
                <h4 className="font-display text-lg font-bold text-star-white mb-2">
                  {m.title}
                </h4>
                <p className="text-xs md:text-sm text-star-white/60 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
