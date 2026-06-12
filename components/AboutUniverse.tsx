"use client";

import { useState, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

/* -------------------- Interactive Hologram Space Station ------------------ */

function WireframeStation({ activeSystem }: { activeSystem: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.15;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
  });

  return (
    <group ref={ref}>
      {/* Central Command Core */}
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 1.8, 12, 1, true]} />
        <meshBasicMaterial
          color={activeSystem === 0 ? "#22d3ee" : "#8b5cf6"}
          wireframe
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Main Solar Arrays */}
      <group position={[0, 0, 0]}>
        <mesh position={[1.4, 0, 0]}>
          <boxGeometry args={[1.5, 0.05, 0.8]} />
          <meshBasicMaterial
            color={activeSystem === 1 ? "#fbbf24" : "#2563eb"}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
        <mesh position={[-1.4, 0, 0]}>
          <boxGeometry args={[1.5, 0.05, 0.8]} />
          <meshBasicMaterial
            color={activeSystem === 1 ? "#fbbf24" : "#2563eb"}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>

      {/* Rotating Ring Section */}
      <group rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.2, 0.08, 8, 32]} />
          <meshBasicMaterial
            color={activeSystem === 2 ? "#2dd4bf" : "#6d28d9"}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>

      {/* Outer Communication Dish */}
      <mesh position={[0, 1.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.4, 0.5, 8, 1, true]} />
        <meshBasicMaterial
          color="#f8fafc"
          wireframe
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

const SYSTEMS = [
  {
    name: "Life Support & Command Core",
    details: "Coordinates pressure levels, oxygen generation, and cosmic radiation shielding protocols.",
    telemetry: "STATUS: ACTIVE // EFFICIENCY: 99.8% // CO2 SCRUBBERS: 100%",
  },
  {
    name: "Quantum Solar Arrays",
    details: "Harvests photon energy from nearby star clusters, distributing fuel to reactor cores.",
    telemetry: "INPUT: 420 GW // CAPACITORS: 94.2% // THERMAL: 310 K",
  },
  {
    name: "Zero-G Gravity Ring",
    details: "Centrifugal gravity wheel providing 0.85g simulate-environment for habitable sectors.",
    telemetry: "VELOCITY: 4.2 RPM // RADIUS: 85m // PRESSURE: 1.01 BAR",
  },
];

export default function AboutUniverse() {
  const [activeSystem, setActiveSystem] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width - 0.5) * 15; // deg
    const y = ((e.clientY - top) / height - 0.5) * -15; // deg
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="about"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto min-h-screen max-w-7xl px-6 py-28 flex flex-col justify-center overflow-hidden"
      style={{
        perspective: 1000,
      }}
    >
      {/* Background HUD elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20 border-x border-star-white/5 flex justify-between px-10">
        <div className="h-full border-r border-dashed border-star-white/5" />
        <div className="h-full border-l border-dashed border-star-white/5" />
      </div>

      <p className="mb-3 text-xs uppercase tracking-[0.6em] text-aurora-cyan/80">
        SYSTEM INVENTORY // SECTOR 7A
      </p>
      <h2 className="mb-12 font-display text-4xl font-bold tracking-tight md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-star-white via-aurora-cyan to-nebula-purple">
        Station Diagnostics
      </h2>

      <div className="grid gap-12 lg:grid-cols-12 items-center">
        {/* Left Side: 3D Control Center Hologram */}
        <div className="lg:col-span-6 relative h-[380px] md:h-[500px] border border-electric-violet/20 bg-space-black/40 rounded-2xl backdrop-blur-md overflow-hidden">
          {/* Neon corner brackets */}
          <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-aurora-cyan" />
          <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-aurora-cyan" />
          <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-aurora-cyan" />
          <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-aurora-cyan" />

          {/* Hologram display grids */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(109,40,217,0.08)_0%,transparent_75%)]" />
          <div className="absolute top-8 left-8 text-[10px] font-mono tracking-widest text-aurora-cyan/70">
            SYSTEM HOLOGRAPHIC DIAGRAM
          </div>

          <Canvas camera={{ position: [0, 0, 3.5], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1.5} />
            <WireframeStation activeSystem={activeSystem} />
          </Canvas>

          {/* Scanning line animation */}
          <div className="absolute inset-x-0 h-[1.5px] bg-aurora-cyan/35 shadow-[0_0_12px_#22d3ee] top-0 animate-[bounce_5s_infinite_linear]" />
        </div>

        {/* Right Side: Interactive zero-g controls */}
        <motion.div
          className="lg:col-span-6 flex flex-col gap-6"
          style={{
            transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
            transition: "transform 0.15s ease-out",
          }}
        >
          {SYSTEMS.map((sys, idx) => {
            const active = idx === activeSystem;
            return (
              <article
                key={sys.name}
                onClick={() => setActiveSystem(idx)}
                className={`relative float-panel cursor-pointer rounded-xl border p-6 transition-all duration-300 backdrop-blur-md select-none ${
                  active
                    ? "border-aurora-cyan bg-aurora-cyan/[0.04] shadow-[0_0_20px_rgba(34,211,238,0.1)]"
                    : "border-electric-violet/10 bg-white/[0.02] hover:border-electric-violet/40"
                }`}
                style={{
                  animationDelay: `${idx * 0.4}s`,
                }}
              >
                {/* Status indicator */}
                <div className="absolute right-6 top-6 flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-aurora-cyan animate-pulse" : "bg-star-white/30"}`} />
                  <span className="text-[9px] font-mono uppercase tracking-widest text-star-white/40">
                    {active ? "ONLINE" : "STANDBY"}
                  </span>
                </div>

                <h3 className="mb-2 font-display text-lg font-bold text-star-white">
                  {sys.name}
                </h3>
                <p className="mb-4 text-sm text-star-white/60 leading-relaxed">
                  {sys.details}
                </p>

                {/* Telemetry output */}
                <div className="font-mono text-[9px] tracking-wider text-aurora-cyan/80 bg-space-black/60 p-2.5 rounded border border-star-white/5">
                  {sys.telemetry}
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
