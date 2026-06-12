"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import type { Group } from "three";

function RotatingStars() {
  const ref = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    // Slow galactic drift + subtle mouse parallax
    ref.current.rotation.y += delta * 0.02;
    ref.current.rotation.x +=
      (state.pointer.y * 0.08 - ref.current.rotation.x) * 0.05;
    ref.current.rotation.z +=
      (state.pointer.x * 0.05 - ref.current.rotation.z) * 0.05;
  });

  return (
    <group ref={ref}>
      <Stars
        radius={120}
        depth={60}
        count={6000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
    </group>
  );
}

export default function Starfield() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 1], fov: 75 }}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <color attach="background" args={["#030014"]} />
        <RotatingStars />
      </Canvas>
    </div>
  );
}
