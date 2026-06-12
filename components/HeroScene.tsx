"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------ Spiral galaxy ----------------------------- */

function Galaxy() {
  const ref = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 9000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const inside = new THREE.Color("#fbbf24");
    const outside = new THREE.Color("#6d28d9");
    for (let i = 0; i < count; i++) {
      const r = Math.pow(Math.random(), 0.6) * 9;
      const branch = ((i % 4) / 4) * Math.PI * 2;
      const spin = r * 0.45;
      const rx = Math.pow(Math.random() - 0.5, 3) * 2;
      const ry = Math.pow(Math.random() - 0.5, 3) * 0.6;
      const rz = Math.pow(Math.random() - 0.5, 3) * 2;
      positions[i * 3] = Math.cos(branch + spin) * r + rx;
      positions[i * 3 + 1] = ry;
      positions[i * 3 + 2] = Math.sin(branch + spin) * r + rz;
      const c = inside.clone().lerp(outside, r / 9);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={ref} position={[0, -1.4, -6]} rotation={[0.5, 0, 0.15]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        sizeAttenuation
        vertexColors
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        transparent
        opacity={0.9}
      />
    </points>
  );
}

/* -------------------------------- Planets -------------------------------- */

function Planet({
  position,
  size,
  color,
  emissive,
  speed,
}: {
  position: [number, number, number];
  size: number;
  color: string;
  emissive: string;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.15;
    ref.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.25;
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[size, 48, 48]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={0.25}
        roughness={0.7}
        metalness={0.2}
      />
    </mesh>
  );
}

/* ------------------------------- Satellite ------------------------------- */

function Satellite({
  center,
  radius,
  speed,
}: {
  center: [number, number, number];
  radius: number;
  speed: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed;
    if (!ref.current) return;
    ref.current.position.set(
      center[0] + Math.cos(t) * radius,
      center[1] + Math.sin(t * 0.7) * 0.4,
      center[2] + Math.sin(t) * radius
    );
    ref.current.rotation.y = t;
  });
  return (
    <group ref={ref} scale={0.12}>
      <mesh>
        <boxGeometry args={[0.6, 0.6, 1.2]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[1.2, 0, 0]}>
        <boxGeometry args={[1.6, 0.05, 0.7]} />
        <meshStandardMaterial
          color="#2563eb"
          emissive="#2563eb"
          emissiveIntensity={0.6}
        />
      </mesh>
      <mesh position={[-1.2, 0, 0]}>
        <boxGeometry args={[1.6, 0.05, 0.7]} />
        <meshStandardMaterial
          color="#2563eb"
          emissive="#2563eb"
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

/* ----------------------------- Nebula clouds ------------------------------ */

function Nebula({
  position,
  scale,
  color,
}: {
  position: [number, number, number];
  scale: [number, number, number];
  color: string;
}) {
  const texture = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  }, [color]);

  return (
    <sprite position={position} scale={scale}>
      <spriteMaterial
        map={texture}
        transparent
        opacity={0.35}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  );
}

/* ------------------------------- Camera rig ------------------------------- */

function CameraRig() {
  const scroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scroll.current = window.scrollY / window.innerHeight;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useFrame((state) => {
    const cam = state.camera;
    // Mouse steers the ship, scroll flies it forward
    cam.position.x += (state.pointer.x * 0.8 - cam.position.x) * 0.04;
    cam.position.y += (state.pointer.y * 0.5 - cam.position.y) * 0.04;
    cam.position.z += (6 - scroll.current * 5 - cam.position.z) * 0.06;
    cam.lookAt(0, 0, -4);
  });
  return null;
}

/* --------------------------------- Scene ---------------------------------- */

export default function HeroScene() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#030014"]} />
        <ambientLight intensity={0.25} />
        <directionalLight position={[5, 3, 5]} intensity={1.2} color="#f8fafc" />
        <pointLight position={[-6, -2, -8]} intensity={2} color="#6d28d9" />

        <Stars radius={140} depth={80} count={5000} factor={4} fade speed={0.6} />
        <Galaxy />

        <Planet
          position={[3.4, 0.6, -3]}
          size={0.9}
          color="#7c3aed"
          emissive="#4c1d95"
          speed={0.5}
        />
        <Planet
          position={[-3.8, -0.8, -5]}
          size={1.4}
          color="#1d4ed8"
          emissive="#172554"
          speed={0.35}
        />
        <Planet
          position={[1.8, -1.6, -1.5]}
          size={0.35}
          color="#f59e0b"
          emissive="#b45309"
          speed={0.8}
        />
        <Satellite center={[3.4, 0.6, -3]} radius={1.6} speed={0.6} />

        <Sparkles
          count={220}
          scale={[18, 10, 14]}
          size={2}
          speed={0.35}
          color="#22d3ee"
        />

        <Nebula
          position={[-5, 2.5, -9]}
          scale={[10, 7, 1]}
          color="rgba(109,40,217,0.9)"
        />
        <Nebula
          position={[5, -2, -10]}
          scale={[12, 8, 1]}
          color="rgba(37,99,235,0.9)"
        />
        <Nebula
          position={[0, 4, -12]}
          scale={[14, 6, 1]}
          color="rgba(45,212,191,0.5)"
        />

        <CameraRig />
      </Canvas>
    </div>
  );
}
