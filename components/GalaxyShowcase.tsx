"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { AnimatePresence, motion } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    name: "HYPERION MODULE",
    type: "Dark Matter Propulsion",
    color: "#22d3ee", // cyan
    description: "A propulsion engine that captures and channels ambient dark matter density to compress space-time coordinates, enabling zero-propellant interstellar travel.",
    stats: { velocity: "0.18c", fuelEfficiency: "99.98%", heatDissipation: "Excellent" },
    planetArgs: [0.3, 32, 32] as [number, number, number],
    orbitRadius: 2.2,
    orbitSpeed: 0.28,
  },
  {
    id: 2,
    name: "NEMESIS DISH",
    type: "Orbital Particle Cannon",
    color: "#fbbf24", // gold
    description: "A defensive network of satellites linked by a high-intensity microwave grid to redirect inbound asteroid threats or establish tactical communication arrays.",
    stats: { bandwidth: "8.4 YB/s", focalPrecision: "0.0004mm", powerDraw: "800 MW" },
    planetArgs: [0.35, 32, 32] as [number, number, number],
    orbitRadius: 3.4,
    orbitSpeed: 0.16,
  },
  {
    id: 3,
    name: "CHRONOS STATION",
    type: "Tachyon Temporal Array",
    color: "#ec4899", // pink
    description: "An experimental orbital research facility dedicated to mapping tachyon anomalies, predicting celestial trajectories, and measuring spacetime warp dilations.",
    stats: { dilationAcc: "99.9997%", sensors: "14 Million", stability: "98.8%" },
    planetArgs: [0.42, 32, 32] as [number, number, number],
    orbitRadius: 4.6,
    orbitSpeed: 0.1,
  },
];

/* -------------------------- 3D Galaxy Systems ----------------------------- */

function CentralStar() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.015;
      meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2.5) * 0.04);
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[0.7, 32, 32]} />
      <meshBasicMaterial color="#a78bfa" wireframe />
      <pointLight distance={30} intensity={3} color="#8b5cf6" />
    </mesh>
  );
}

function OrbitingPlanet({
  proj,
  onSelect,
  activeId,
}: {
  proj: typeof PROJECTS[0];
  onSelect: (p: typeof PROJECTS[0]) => void;
  activeId: number | null;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * proj.orbitSpeed;
    ref.current.position.set(
      Math.cos(t) * proj.orbitRadius,
      Math.sin(t * 0.6) * 0.25,
      Math.sin(t) * proj.orbitRadius
    );
    ref.current.rotation.y += 0.02;
  });

  const isSelected = activeId === proj.id;

  return (
    <group>
      {/* Orbit Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[proj.orbitRadius, 0.012, 8, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.07} />
      </mesh>

      {/* Planet Mesh */}
      <mesh
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(proj);
        }}
        onPointerOver={(e) => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={(e) => {
          document.body.style.cursor = "";
        }}
      >
        <sphereGeometry args={proj.planetArgs} />
        <meshStandardMaterial
          color={proj.color}
          wireframe={isSelected}
          emissive={proj.color}
          emissiveIntensity={isSelected ? 1.5 : 0.4}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </group>
  );
}

export default function GalaxyShowcase() {
  const [selectedProject, setSelectedProject] = useState<typeof PROJECTS[0] | null>(null);

  return (
    <section
      id="galaxy"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-24 px-6"
    >
      <div className="absolute top-24 text-center z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          ORBITAL PORTFOLIO
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-star-white">
          Galaxy Showcase
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          CLICK AND DRAG TO ROTATE DEEP SPACE CATALOG // CLICK PLANETS TO DECRYPT FILE
        </p>
      </div>

      {/* Canvas */}
      <div className="w-full h-[50vh] md:h-[65vh] relative max-w-5xl mt-12">
        <Canvas camera={{ position: [0, 5, 8], fov: 50 }}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1.5} />
          <CentralStar />
          {PROJECTS.map((p) => (
            <OrbitingPlanet
              key={p.id}
              proj={p}
              onSelect={(proj) => setSelectedProject(proj)}
              activeId={selectedProject?.id || null}
            />
          ))}
          <Sparkles count={120} scale={[10, 6, 10]} size={1.5} speed={0.3} color="#8b5cf6" />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={0.2}
          />
        </Canvas>
      </div>

      {/* Overlay Details (Transforms Planet to Details) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="w-full max-w-2xl border border-aurora-cyan/30 bg-space-black/80 backdrop-blur-xl p-8 rounded-2xl relative shadow-[0_0_35px_rgba(34,211,238,0.15)] z-20 mt-6"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute right-6 top-6 text-xs uppercase tracking-widest text-star-white/40 hover:text-aurora-cyan"
            >
              CLOSE [ESC]
            </button>

            <span
              className="text-[10px] font-mono tracking-widest font-bold px-2.5 py-1 rounded border border-star-white/10"
              style={{ color: selectedProject.color, borderColor: selectedProject.color + "44" }}
            >
              {selectedProject.type}
            </span>

            <h3 className="mt-5 font-display text-2xl font-bold md:text-3xl text-star-white">
              {selectedProject.name}
            </h3>

            <p className="mt-4 text-sm md:text-base leading-relaxed text-star-white/60">
              {selectedProject.description}
            </p>

            {/* Spec Table */}
            <div className="mt-6 border-t border-star-white/10 pt-5">
              <h4 className="text-[10px] uppercase tracking-wider font-mono text-star-white/40 mb-3">
                PROJECT METRICS // TELEMETRY
              </h4>
              <div className="grid grid-cols-3 gap-4">
                {Object.entries(selectedProject.stats).map(([k, v]) => (
                  <div key={k} className="p-3 bg-white/[0.02] border border-star-white/5 rounded">
                    <span className="text-[9px] uppercase tracking-wider text-star-white/30 block mb-1 font-mono">
                      {k.replace(/([A-Z])/g, " $1")}
                    </span>
                    <span className="text-xs font-bold text-aurora-cyan font-mono">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
