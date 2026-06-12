"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { motion, useScroll, useTransform } from "framer-motion";

/* ------------------------ Interactive 3D Scenes --------------------------- */

function MissionScene({ stageIndex }: { stageIndex: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state, delta) => {
    const elapsed = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.25;
      meshRef.current.rotation.x = Math.sin(elapsed * 0.4) * 0.1;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y -= delta * 0.15;
      pointsRef.current.rotation.z += delta * 0.05;
    }
  });

  return (
    <group>
      {/* Lights inside the canvas */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 3, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-6, -4, -6]} intensity={1.2} color="#8b5cf6" />

      {/* Earth (Stage 0) */}
      {stageIndex === 0 && (
        <mesh ref={meshRef} scale={1.3}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshStandardMaterial
            color="#2563eb"
            roughness={0.4}
            metalness={0.1}
            emissive="#1d4ed8"
            emissiveIntensity={0.1}
          />
        </mesh>
      )}

      {/* Moon (Stage 1) */}
      {stageIndex === 1 && (
        <mesh ref={meshRef} scale={1.2}>
          <sphereGeometry args={[1, 36, 36]} />
          <meshStandardMaterial
            color="#94a3b8"
            roughness={0.9}
            metalness={0.1}
            emissive="#475569"
            emissiveIntensity={0.05}
          />
        </mesh>
      )}

      {/* Mars (Stage 2) */}
      {stageIndex === 2 && (
        <mesh ref={meshRef} scale={1.25}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshStandardMaterial
            color="#ea580c"
            roughness={0.7}
            metalness={0.2}
            emissive="#9a3412"
            emissiveIntensity={0.15}
          />
        </mesh>
      )}

      {/* Deep Space / Wormhole (Stage 3) */}
      {stageIndex === 3 && (
        <points ref={pointsRef}>
          <torusGeometry args={[1.2, 0.4, 16, 100]} />
          <pointsMaterial
            size={0.035}
            color="#c084fc"
            transparent
            opacity={0.8}
            blending={THREE.AdditiveBlending}
          />
        </points>
      )}

      {/* Future Civilization (Stage 4) */}
      {stageIndex === 4 && (
        <mesh ref={meshRef} scale={0.95}>
          <torusKnotGeometry args={[0.7, 0.25, 120, 16]} />
          <meshStandardMaterial
            color="#2dd4bf"
            wireframe
            roughness={0.3}
            metalness={0.8}
            emissive="#0d9488"
            emissiveIntensity={0.5}
          />
        </mesh>
      )}

      <Sparkles count={80} scale={[5, 5, 5]} size={1.8} speed={0.4} color="#f8fafc" />
    </group>
  );
}

const MILESTONES = [
  {
    tag: "ORIGIN",
    title: "Earth Base",
    desc: "The cradle of humanity. We leave the blue planet behind, establishing long-range orbital arrays and launch platforms.",
    color: "text-cosmic-blue",
    glow: "rgba(37,99,235,0.2)",
  },
  {
    tag: "OUTPOST",
    title: "Lunar Gateway",
    desc: "Our first staging ground. Establishing permanent low-gravity habitats and helium-3 extraction nodes.",
    color: "text-star-white",
    glow: "rgba(248,250,252,0.15)",
  },
  {
    tag: "COLONY",
    title: "Mars Frontier",
    desc: "Terraforming the red deserts. Harnessing geothermal pockets and erecting pressurized atmospheric domes.",
    color: "text-orange-500",
    glow: "rgba(234,88,12,0.25)",
  },
  {
    tag: "WARP DRIVE",
    title: "Deep Space Singularity",
    desc: "Bending spacetime itself. Sailing into cosmic wormholes to cross stellar gaps in milliseconds.",
    color: "text-electric-violet",
    glow: "rgba(139,92,246,0.3)",
  },
  {
    tag: "ASCENSION",
    title: "Future Civilization",
    desc: "A Type II Kardashev civilization. Dyson swarms harvesting stars, floating cities, and synthetic bio-habitats.",
    color: "text-energy-teal",
    glow: "rgba(45,212,191,0.3)",
  },
];

export default function MissionControl() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  // Monitor scroll positioning inside this section
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const relativeY = -rect.top;
      const progress = relativeY / (sectionHeight - window.innerHeight);

      // Determine step
      const step = Math.min(
        MILESTONES.length - 1,
        Math.max(0, Math.floor(progress * MILESTONES.length))
      );
      setActiveStep(step);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      id="missions"
      className="relative h-[300vh] bg-space-black"
    >
      {/* Sticky Container */}
      <div className="sticky top-0 flex h-screen w-full flex-col lg:flex-row items-center justify-between overflow-hidden px-8 lg:px-20 py-24">
        {/* Left Side: 3D Visualization */}
        <div className="relative w-full lg:w-1/2 h-[45%] lg:h-full flex items-center justify-center">
          <div
            className="absolute h-72 w-72 md:h-[400px] md:w-[400px] rounded-full transition-all duration-[1000ms] ease-out blur-[120px]"
            style={{
              background: MILESTONES[activeStep].glow,
            }}
          />
          <div className="w-full h-full max-w-[450px] max-h-[450px]">
            <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }}>
              <MissionScene stageIndex={activeStep} />
            </Canvas>
          </div>
        </div>

        {/* Right Side: Mission Progress details */}
        <div className="relative w-full lg:w-1/2 flex flex-col justify-center gap-6 z-10 px-4 md:px-8">
          <span className="text-[10px] font-mono tracking-[0.4em] text-star-white/40">
            PROJECT: HORIZON PROTOCOL
          </span>

          {/* Stepper HUD */}
          <div className="flex items-center gap-3">
            {MILESTONES.map((_, i) => (
              <div
                key={i}
                className={`h-[3px] rounded-full transition-all duration-500 ${
                  i === activeStep
                    ? "w-8 bg-aurora-cyan shadow-[0_0_8px_#22d3ee]"
                    : "w-3 bg-star-white/20"
                }`}
              />
            ))}
          </div>

          <div className="h-44 md:h-52 flex flex-col justify-start">
            <span className={`text-[10px] font-mono font-bold tracking-[0.3em] uppercase ${MILESTONES[activeStep].color}`}>
              {MILESTONES[activeStep].tag}
            </span>
            <h3 className="mt-2 font-display text-3xl font-bold md:text-5xl text-star-white">
              {MILESTONES[activeStep].title}
            </h3>
            <p className="mt-4 max-w-lg text-sm md:text-base leading-relaxed text-star-white/60">
              {MILESTONES[activeStep].desc}
            </p>
          </div>

          {/* Diagnostics Telemetry */}
          <div className="border border-star-white/5 bg-white/[0.01] p-4 rounded-lg backdrop-blur-sm">
            <div className="grid grid-cols-2 gap-4 font-mono text-[10px] text-aurora-cyan/70">
              <div>
                <span className="text-star-white/30 block mb-0.5">SECTOR:</span>
                GRID-Z90-{activeStep}
              </div>
              <div>
                <span className="text-star-white/30 block mb-0.5">VELOCITY:</span>
                {(25000 + activeStep * 15430).toLocaleString()} KM/S
              </div>
              <div>
                <span className="text-star-white/30 block mb-0.5">SIGNAL:</span>
                {100 - activeStep * 15}% STABLE
              </div>
              <div>
                <span className="text-star-white/30 block mb-0.5">TIME DILATION:</span>
                1.0000{activeStep * 82}x
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
