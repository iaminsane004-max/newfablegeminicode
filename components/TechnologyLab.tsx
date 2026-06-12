"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

const LAB_ITEMS = [
  {
    name: "NEXT.JS 15",
    spec: "Core Router Engine",
    color: "#22d3ee", // cyan
    geomType: "torusKnot",
    glow: "rgba(34,211,238,0.25)",
  },
  {
    name: "THREE.JS + R3F",
    spec: "WebGL Rendering Buffer",
    color: "#a78bfa", // violet
    geomType: "dodecahedron",
    glow: "rgba(167,139,250,0.25)",
  },
  {
    name: "GSAP + FRAMER",
    spec: "Temporal Kinematics",
    color: "#fbbf24", // gold
    geomType: "icosahedron",
    glow: "rgba(251,191,36,0.25)",
  },
  {
    name: "GLSL SHADERS",
    spec: "GPU Volumetric Matrix",
    color: "#2dd4bf", // teal
    geomType: "torus",
    glow: "rgba(45,212,191,0.25)",
  },
];

/* -------------------------- 3D Lab Object ----------------------------- */

function HologramObject({
  geomType,
  color,
  isHovered,
}: {
  geomType: string;
  color: string;
  isHovered: boolean;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const sparklesRef = useRef<any>(null);

  useFrame((state, delta) => {
    const mult = isHovered ? 3.5 : 1.0;
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4 * mult;
      meshRef.current.rotation.x += delta * 0.2 * mult;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z -= delta * 0.6 * mult;
      ringRef.current.rotation.x += delta * 0.15;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color={color} />

      {/* Holographic Mesh */}
      <mesh ref={meshRef}>
        {geomType === "torusKnot" && <torusKnotGeometry args={[0.55, 0.18, 64, 8]} />}
        {geomType === "dodecahedron" && <dodecahedronGeometry args={[0.7]} />}
        {geomType === "icosahedron" && <icosahedronGeometry args={[0.75]} />}
        {geomType === "torus" && <torusGeometry args={[0.6, 0.2, 12, 48]} />}

        <meshStandardMaterial
          color={color}
          wireframe
          transparent
          opacity={isHovered ? 0.9 : 0.65}
          emissive={color}
          emissiveIntensity={isHovered ? 2.0 : 0.4}
        />
      </mesh>

      {/* Rotating Energy Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[1.05, 0.03, 8, 48]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={isHovered ? 0.75 : 0.35}
          emissive={color}
          emissiveIntensity={isHovered ? 1.5 : 0.2}
        />
      </mesh>

      <Sparkles
        ref={sparklesRef}
        count={isHovered ? 120 : 40}
        scale={[2.2, 2.2, 2.2]}
        size={isHovered ? 3.2 : 1.8}
        speed={isHovered ? 1.6 : 0.4}
        color={color}
      />
    </group>
  );
}

export default function TechnologyLab() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="tech"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-28 px-6 border-t border-star-white/5"
    >
      <div className="text-center mb-16 z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          ENGINEERING ARCHITECTURE
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-star-white via-aurora-cyan to-electric-violet">
          Technology Lab
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          HOVER LAB MODULES TO CHANNEL REACTOR ENERGY
        </p>
      </div>

      {/* Lab Modules Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 w-full max-w-6xl">
        {LAB_ITEMS.map((item, idx) => {
          const isHovered = hoveredIndex === idx;
          return (
            <article
              key={item.name}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative flex flex-col items-center border p-6 rounded-2xl transition-all duration-500 backdrop-blur-md bg-white/[0.01] overflow-hidden ${
                isHovered
                  ? "border-aurora-cyan shadow-[0_0_30px_rgba(34,211,238,0.15)] scale-[1.03]"
                  : "border-star-white/5"
              }`}
            >
              {/* Background reaction glow */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-500 blur-[80px]"
                style={{
                  background: item.glow,
                  opacity: isHovered ? 0.35 : 0,
                }}
              />

              {/* R3F Canvas Viewport */}
              <div className="w-48 h-48 relative">
                <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }}>
                  <HologramObject
                    geomType={item.geomType}
                    color={item.color}
                    isHovered={isHovered}
                  />
                </Canvas>
              </div>

              {/* Lab Card details */}
              <div className="text-center mt-6 z-10 relative">
                <span className="text-[10px] font-mono tracking-widest text-star-white/30 uppercase block mb-1">
                  {item.spec}
                </span>
                <h3 className="font-display text-lg font-bold tracking-widest text-star-white">
                  {item.name}
                </h3>
              </div>

              {/* Laser HUD Border Lines */}
              <div className={`absolute bottom-0 inset-x-0 h-[2px] transition-all duration-500 ${isHovered ? "bg-aurora-cyan" : "bg-transparent"}`} />
            </article>
          );
        })}
      </div>
    </section>
  );
}
