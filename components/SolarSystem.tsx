"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles, OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";
import { AnimatePresence, motion } from "framer-motion";

const PLANETS_DATA = [
  {
    name: "Mercury",
    orbitRadius: 1.4,
    size: 0.08,
    speed: 0.95,
    color: "#64748b",
    stats: { temp: "430°C / -180°C", period: "88 days", gravity: "3.7 m/s²", distance: "57.9M km" },
    desc: "The smallest planet in our solar system and closest to the Sun, Mercury is a scorched, cratered world experiencing extreme temperature shifts.",
  },
  {
    name: "Venus",
    orbitRadius: 2.0,
    size: 0.13,
    speed: 0.68,
    color: "#e2e8f0",
    stats: { temp: "475°C", period: "225 days", gravity: "8.87 m/s²", distance: "108.2M km" },
    desc: "Venus is a runaway greenhouse world wrapped in a crushing atmosphere of toxic carbon dioxide and sulfuric acid clouds.",
  },
  {
    name: "Earth",
    orbitRadius: 2.7,
    size: 0.14,
    speed: 0.5,
    color: "#3b82f6",
    stats: { temp: "15°C", period: "365 days", gravity: "9.81 m/s²", distance: "149.6M km" },
    desc: "Our home planet. The only world in the cosmos known to harbor water, oxygen, and a thriving biosphere of complex life.",
  },
  {
    name: "Mars",
    orbitRadius: 3.4,
    size: 0.1,
    speed: 0.42,
    color: "#f97316",
    stats: { temp: "-62°C", period: "687 days", gravity: "3.71 m/s²", distance: "227.9M km" },
    desc: "The Red Planet. A cold, desert world with thin carbon dioxide air, polar ice caps, and remnants of ancient flowing liquid channels.",
  },
  {
    name: "Jupiter",
    orbitRadius: 4.4,
    size: 0.28,
    speed: 0.25,
    color: "#d97706",
    stats: { temp: "-108°C", period: "12 years", gravity: "24.79 m/s²", distance: "778.5M km" },
    desc: "A massive gas giant twice the weight of all other planets combined. Home to violent storms and the famous Great Red Spot.",
  },
  {
    name: "Saturn",
    orbitRadius: 5.6,
    size: 0.23,
    speed: 0.18,
    color: "#fbbf24",
    hasRings: true,
    stats: { temp: "-139°C", period: "29 years", gravity: "10.44 m/s²", distance: "1.4B km" },
    desc: "Adorned with a dazzling, complex ring system composed of billions of ice particles, rocky debris, and cosmic dust.",
  },
];

/* --------------------------- Interactive System --------------------------- */

function OrbitLine({ radius }: { radius: number }) {
  const points = useMemo(() => {
    const pts = [];
    const count = 100;
    for (let i = 0; i <= count; i++) {
      const theta = (i / count) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(theta) * radius, 0, Math.sin(theta) * radius));
    }
    return pts;
  }, [radius]);

  return <Line points={points} color="#ffffff" opacity={0.06} transparent lineWidth={1} />;
}

function PlanetMesh({
  data,
  focusedPlanet,
  setFocusedPlanet,
}: {
  data: typeof PLANETS_DATA[0];
  focusedPlanet: string | null;
  setFocusedPlanet: (n: string | null) => void;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    // Animate orbit if not focused
    const t = state.clock.elapsedTime * data.speed * 0.12;
    ref.current.position.set(
      Math.cos(t) * data.orbitRadius,
      0,
      Math.sin(t) * data.orbitRadius
    );
    ref.current.rotation.y += 0.015;

    if (ringRef.current && ref.current) {
      ringRef.current.position.copy(ref.current.position);
    }
  });

  const isFocused = focusedPlanet === data.name;

  return (
    <group>
      <mesh
        ref={ref}
        onClick={(e) => {
          e.stopPropagation();
          setFocusedPlanet(isFocused ? null : data.name);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "";
        }}
      >
        <sphereGeometry args={[data.size, 32, 32]} />
        <meshStandardMaterial
          color={data.color}
          roughness={0.7}
          metalness={0.2}
          emissive={data.color}
          emissiveIntensity={isFocused ? 1.0 : 0.15}
        />
      </mesh>

      {/* Saturn rings */}
      {data.hasRings && (
        <mesh
          ref={ringRef}
          rotation={[Math.PI / 2.3, 0, 0]}
        >
          <ringGeometry args={[data.size * 1.4, data.size * 2.2, 32]} />
          <meshBasicMaterial color={data.color} side={THREE.DoubleSide} transparent opacity={0.4} />
        </mesh>
      )}
    </group>
  );
}

function SystemCameraRig({ focusedPlanet }: { focusedPlanet: string | null }) {
  // If a planet is active, make the light point at it
  return null;
}

export default function SolarSystem() {
  const [focusedPlanet, setFocusedPlanet] = useState<string | null>(null);

  const activePlanetData = useMemo(() => {
    return PLANETS_DATA.find((p) => p.name === focusedPlanet) || null;
  }, [focusedPlanet]);

  return (
    <section
      id="solarsystem"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-24 px-6 border-t border-star-white/5"
    >
      <div className="absolute top-24 text-center z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          REAL-TIME OBSERVATORY
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-star-white">
          Interactive Solar System
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          ORBITAL MAP // CLICK PLANETS TO VIEW ATMOSPHERIC DIAGNOSTICS
        </p>
      </div>

      {/* R3F Space map */}
      <div className="w-full h-[55vh] md:h-[70vh] relative max-w-5xl mt-10">
        <Canvas camera={{ position: [0, 6, 8], fov: 55 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[0, 0, 0]} intensity={4.5} distance={20} color="#fbbf24" />

          {/* Central Sun */}
          <mesh>
            <sphereGeometry args={[0.55, 32, 32]} />
            <meshBasicMaterial color="#fbbf24" />
          </mesh>

          {PLANETS_DATA.map((p) => (
            <group key={p.name}>
              <OrbitLine radius={p.orbitRadius} />
              <PlanetMesh
                data={p}
                focusedPlanet={focusedPlanet}
                setFocusedPlanet={setFocusedPlanet}
              />
            </group>
          ))}

          <Sparkles count={150} scale={[12, 4, 12]} size={1.4} speed={0.25} color="#fbbf24" />
          <SystemCameraRig focusedPlanet={focusedPlanet} />
          <OrbitControls
            enableZoom={true}
            enablePan={false}
            maxDistance={12}
            minDistance={3}
            maxPolarAngle={Math.PI / 2.1}
          />
        </Canvas>
      </div>

      {/* Atmospheric specs overlay HUD */}
      <AnimatePresence>
        {activePlanetData && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="fixed right-6 bottom-6 md:right-12 md:top-28 md:bottom-auto w-full max-w-sm border border-aurora-cyan/20 bg-space-black/85 backdrop-blur-xl p-6 rounded-xl shadow-[0_0_40px_rgba(34,211,238,0.12)] z-30"
          >
            <div className="flex items-center justify-between border-b border-star-white/10 pb-4">
              <h3 className="font-display text-2xl font-bold tracking-widest text-star-white">
                {activePlanetData.name.toUpperCase()}
              </h3>
              <button
                onClick={() => setFocusedPlanet(null)}
                className="text-[10px] font-mono tracking-widest text-star-white/40 hover:text-aurora-cyan"
              >
                CLOSE [X]
              </button>
            </div>

            <p className="mt-4 text-xs md:text-sm text-star-white/60 leading-relaxed">
              {activePlanetData.desc}
            </p>

            <div className="mt-6 space-y-3">
              <h4 className="text-[10px] font-mono tracking-widest text-star-white/40 uppercase">
                TELEMETRY REEADOUT
              </h4>
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                {Object.entries(activePlanetData.stats).map(([k, v]) => (
                  <div key={k} className="p-2.5 bg-white/[0.02] border border-star-white/5 rounded">
                    <span className="text-[9px] uppercase tracking-wider text-star-white/30 block mb-1">
                      {k}
                    </span>
                    <span className="font-bold text-aurora-cyan">{v}</span>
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
