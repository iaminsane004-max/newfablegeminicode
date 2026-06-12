import { useEffect, useRef, useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

type Point = { x: number; y: number; vx: number; vy: number; life: number; color: string };

/* -------------------- 3D Black Hole Singularity Simulation ---------------- */

function BlackHoleSim({
  speedFactor,
  polarity,
  pulseActive,
}: {
  speedFactor: number;
  polarity: number;
  pulseActive: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const { positions, colors } = useMemo(() => {
    const count = 7500;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const innerColor = new THREE.Color("#fbbf24"); // glowing solar gold horizon
    const outerColor = new THREE.Color("#8b5cf6"); // violet outer accretion disk
    
    for (let i = 0; i < count; i++) {
      // Create a swirling spiral accretion disk
      const r = 1.35 + Math.pow(Math.random(), 1.4) * 4.5;
      const theta = Math.random() * Math.PI * 2;
      const spin = r * 0.75;
      
      positions[i * 3] = Math.cos(theta + spin) * r;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.12; // thin galactic plane
      positions[i * 3 + 2] = Math.sin(theta + spin) * r;

      const c = innerColor.clone().lerp(outerColor, (r - 1.35) / 4.5);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    return { positions, colors };
  }, []);

  useFrame((state, delta) => {
    const speed = delta * 0.28 * speedFactor * polarity;
    if (pointsRef.current) {
      pointsRef.current.rotation.y += speed;
    }
    if (coreRef.current) {
      // Mouse gravity steering/parallax attraction
      const targetX = state.pointer.x * 0.6;
      const targetY = state.pointer.y * 0.4;
      coreRef.current.position.x += (targetX - coreRef.current.position.x) * 0.08;
      coreRef.current.position.y += (targetY - coreRef.current.position.y) * 0.08;

      const pulse = (pulseActive ? 1.35 : 1.0) + Math.sin(state.clock.elapsedTime * 2.5) * 0.04;
      coreRef.current.scale.setScalar(pulse);
    }
    if (ringRef.current && coreRef.current) {
      ringRef.current.position.copy(coreRef.current.position);
      ringRef.current.scale.setScalar(pulseActive ? 1.45 : 1.0);
    }
  });

  return (
    <group rotation={[0.4, 0, 0.15]}>
      {/* Central Singularity Core (Pitch Black Hole) */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.18, 48, 48]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* Swirling Accretion Disk */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.038}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.85}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
      
      {/* Event Horizon Photon Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.25, 0.03, 16, 64]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

export default function EasterEggs() {
  // Easter egg states
  const [showGame, setShowGame] = useState(false);
  const [astronautPos, setAstronautPos] = useState({ x: 200, y: 150 });
  const [showBlackHole, setShowBlackHole] = useState(false);

  // Singularity interactive states
  const [speedFactor, setSpeedFactor] = useState(1);
  const [polarity, setPolarity] = useState(1);
  const [pulseActive, setPulseActive] = useState(false);

  // Procedural synthesizer sound for gravitational actions
  const playPulseSound = (freq: number) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(35, ctx.currentTime + 1.2);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch (e) {}
  };

  // References
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameCanvasRef = useRef<HTMLCanvasElement>(null);

  // Konami Code Buffer
  const konami = useRef<string[]>([]);
  const targetKonami = "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a";

  // Cheat code buffers
  const inputBuffer = useRef<string>("");

  useEffect(() => {
    // ------------------ Listen for Konami and Cheat Codes ------------------
    const handleKeyDown = (e: KeyboardEvent) => {
      // 1. Konami code
      konami.current.push(e.key);
      if (konami.current.length > 10) konami.current.shift();
      if (konami.current.join(",") === targetKonami) {
        setShowGame(true);
        konami.current = [];
      }

      // 2. Blackhole cheat code
      if (e.key.length === 1) {
        inputBuffer.current = (inputBuffer.current + e.key.toLowerCase()).slice(-15);
        if (inputBuffer.current.includes("blackhole")) {
          setShowBlackHole(true);
          inputBuffer.current = "";
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    // ------------------ Supernova Double Click ------------------
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Point[] = [];
    let rafId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const handleDblClick = (e: MouseEvent) => {
      const colors = ["#f59e0b", "#ef4444", "#fbbf24", "#ea580c"];
      for (let i = 0; i < 60; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 8;
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1.0,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };
    window.addEventListener("dblclick", handleDblClick);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.life -= 0.02;

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5 * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }
      rafId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("dblclick", handleDblClick);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // ------------------ Drifting Astronaut Logic ------------------
  useEffect(() => {
    let t = 0;
    const interval = setInterval(() => {
      t += 0.02;
      setAstronautPos((pos) => ({
        x: pos.x + Math.sin(t) * 0.4,
        y: pos.y + Math.cos(t * 0.7) * 0.4,
      }));
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // ------------------ Retro Asteroids Game Loop ------------------
  useEffect(() => {
    if (!showGame) return;
    const canvas = gameCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 600;
    canvas.height = 400;

    let ship = { x: 300, y: 350, r: 12, angle: -Math.PI / 2 };
    let lasers: Array<{ x: number; y: number; vx: number; vy: number }> = [];
    let asteroids: Array<{ x: number; y: number; vx: number; vy: number; r: number }> = [];
    let keys: Record<string, boolean> = {};
    let score = 0;
    let gameOver = false;
    let rafId: number;

    const handleKeyDown = (e: KeyboardEvent) => {
      keys[e.key] = true;
      if (e.key === " ") {
        // Fire laser
        lasers.push({
          x: ship.x + Math.cos(ship.angle) * ship.r,
          y: ship.y + Math.sin(ship.angle) * ship.r,
          vx: Math.cos(ship.angle) * 7,
          vy: Math.sin(ship.angle) * 7,
        });
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    // Spawn asteroids
    const spawnAsteroid = () => {
      asteroids.push({
        x: Math.random() * canvas.width,
        y: -20,
        vx: (Math.random() - 0.5) * 2,
        vy: 1.5 + Math.random() * 2,
        r: 15 + Math.random() * 15,
      });
    };
    const spawnInterval = setInterval(spawnAsteroid, 1500);

    const gameTick = () => {
      ctx.fillStyle = "#030014";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      if (gameOver) {
        ctx.fillStyle = "#ef4444";
        ctx.font = "bold 24px Orbitron, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("GRID INTERRUPTED // GAME OVER", 300, 180);
        ctx.fillStyle = "#f8fafc";
        ctx.font = "12px Orbitron, sans-serif";
        ctx.fillText(`TOTAL SCORE: ${score}`, 300, 220);
        return;
      }

      // Ship movements
      if (keys["ArrowLeft"]) ship.angle -= 0.06;
      if (keys["ArrowRight"]) ship.angle += 0.06;
      if (keys["ArrowUp"]) {
        ship.x += Math.cos(ship.angle) * 3.5;
        ship.y += Math.sin(ship.angle) * 3.5;
      }
      if (keys["ArrowDown"]) {
        ship.x -= Math.cos(ship.angle) * 2.5;
        ship.y -= Math.sin(ship.angle) * 2.5;
      }

      // Keep ship within canvas bounds
      ship.x = Math.max(ship.r, Math.min(canvas.width - ship.r, ship.x));
      ship.y = Math.max(ship.r, Math.min(canvas.height - ship.r, ship.y));

      // Draw Ship
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ship.x + Math.cos(ship.angle) * ship.r, ship.y + Math.sin(ship.angle) * ship.r);
      ctx.lineTo(ship.x + Math.cos(ship.angle + 2.5) * ship.r, ship.y + Math.sin(ship.angle + 2.5) * ship.r);
      ctx.lineTo(ship.x + Math.cos(ship.angle - 2.5) * ship.r, ship.y + Math.sin(ship.angle - 2.5) * ship.r);
      ctx.closePath();
      ctx.stroke();

      // Update and Draw Lasers
      ctx.fillStyle = "#2dd4bf";
      for (let i = lasers.length - 1; i >= 0; i--) {
        const l = lasers[i];
        l.x += l.vx;
        l.y += l.vy;
        if (l.x < 0 || l.x > canvas.width || l.y < 0 || l.y > canvas.height) {
          lasers.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(l.x, l.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and Draw Asteroids
      for (let i = asteroids.length - 1; i >= 0; i--) {
        const a = asteroids[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.y > canvas.height + 30) {
          asteroids.splice(i, 1);
          continue;
        }

        // Draw Asteroid rock
        ctx.strokeStyle = "#fbbf24";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.stroke();

        // Check crash with ship
        const distToShip = Math.hypot(ship.x - a.x, ship.y - a.y);
        if (distToShip < a.r + ship.r) {
          gameOver = true;
        }

        // Check laser collision
        for (let j = lasers.length - 1; j >= 0; j--) {
          const l = lasers[j];
          if (Math.hypot(l.x - a.x, l.y - a.y) < a.r) {
            score += 100;
            asteroids.splice(i, 1);
            lasers.splice(j, 1);
            break;
          }
        }
      }

      // Draw scoreboard
      ctx.fillStyle = "rgba(248,250,252,0.6)";
      ctx.font = "10px Orbitron, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(`SCORE: ${score}`, 16, 24);

      rafId = requestAnimationFrame(gameTick);
    };

    gameTick();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      clearInterval(spawnInterval);
      cancelAnimationFrame(rafId);
    };
  }, [showGame]);

  return (
    <>
      {/* Supernova canvas overlay */}
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-50 h-full w-full" />

      {/* Floating Astronaut */}
      <motion.div
        drag
        dragMomentum={false}
        className="fixed z-40 w-12 h-12 cursor-grab flex items-center justify-center pointer-events-auto"
        style={{
          left: astronautPos.x,
          top: astronautPos.y,
        }}
      >
        <svg className="w-10 h-10 text-aurora-cyan/70 drop-shadow-[0_0_8px_#22d3ee] animate-bounce" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08s5.97 1.09 6 3.08c-1.29 1.94-3.5 3.22-6 3.22z" />
        </svg>
      </motion.div>

      {/* Retro Arcade Space Game overlay */}
      <AnimatePresence>
        {showGame && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGame(false)}
              className="absolute inset-0 bg-space-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-xl border border-aurora-cyan bg-space-black p-6 rounded-2xl shadow-[0_0_35px_rgba(34,211,238,0.3)] z-10"
            >
              <div className="flex items-center justify-between border-b border-star-white/10 pb-4 mb-4">
                <h3 className="font-display text-lg font-bold text-aurora-cyan">
                  RETRO ARCADE SHIELD SYSTEM
                </h3>
                <button
                  onClick={() => setShowGame(false)}
                  className="font-mono text-xs text-star-white/40 hover:text-aurora-cyan"
                >
                  [CLOSE X]
                </button>
              </div>

              <div className="w-full flex justify-center bg-[#030014] rounded-lg overflow-hidden border border-star-white/5">
                <canvas ref={gameCanvasRef} className="max-w-full" />
              </div>

              <p className="mt-4 text-[10px] font-mono text-star-white/40 text-center uppercase">
                USE ARROW KEYS TO NAVIGATE CODES // SPACEBAR TO DISCHARGE LASERS
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Volumetric blackhole page overlay */}
      <AnimatePresence>
        {showBlackHole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] bg-space-black flex flex-col items-center justify-center overflow-hidden"
          >
            {/* HUD alerts */}
            <div className="absolute top-16 text-center z-10 pointer-events-none">
              <span className="text-red-500 font-mono text-xs tracking-[0.4em] font-bold block animate-pulse mb-3">
                CRITICAL ALERT // EVENT HORIZON CROSSED
              </span>
              <h2 className="font-display text-4xl font-bold tracking-widest text-star-white md:text-5xl">
                Singularity Core
              </h2>
              <span className="text-star-white/30 text-[9px] font-mono tracking-widest uppercase block mt-2">
                SYSTEM SECTOR OVERRIDE DETECTED
              </span>
            </div>

            {/* Interactive 3D Canvas */}
            <div className="w-full h-full absolute inset-0 z-0">
              <Canvas camera={{ position: [0, 0, 4.2], fov: 60 } as any}>
                <ambientLight intensity={0.4} />
                <BlackHoleSim
                  speedFactor={speedFactor}
                  polarity={polarity}
                  pulseActive={pulseActive}
                />
              </Canvas>
            </div>

            {/* Singularity telemetry */}
            <div className="absolute left-8 bottom-12 z-10 pointer-events-none border border-red-500/25 bg-red-950/25 p-5 rounded-lg max-w-xs font-mono text-[10px] text-red-400">
              <div className="space-y-1">
                <div>SINGULARITY: ROTATING</div>
                <div>TIME DILATION: INFINITE (t = ∞)</div>
                <div>HAWKING RADIATION: {(4.8 * speedFactor).toFixed(1)} YW</div>
                <div>GRAVITY FORCE: {speedFactor}G</div>
                <div>SPIN DIRECTION: {polarity > 0 ? "CLOCKWISE" : "COUNTER-CLOCKWISE"}</div>
              </div>
            </div>

            {/* Interactive controller overlay */}
            <div className="absolute right-8 top-16 z-10 flex flex-col gap-4 font-mono text-xs text-star-white/60">
              <span className="text-star-white/30 text-[9px] uppercase tracking-wider">SINGULARITY CONTROLS</span>
              
              <button
                onClick={() => {
                  setPolarity(p => p * -1);
                  playPulseSound(180);
                }}
                className="bg-white/5 border border-star-white/10 hover:border-aurora-cyan px-4 py-2.5 rounded transition-all hover:bg-aurora-cyan/10 hover:text-aurora-cyan cursor-pointer text-left"
              >
                [ REVERSE SPIN POLARITY ]
              </button>

              <button
                onClick={() => {
                  setSpeedFactor(s => (s >= 3 ? 1 : s + 1));
                  playPulseSound(120);
                }}
                className="bg-white/5 border border-star-white/10 hover:border-aurora-cyan px-4 py-2.5 rounded transition-all hover:bg-aurora-cyan/10 hover:text-aurora-cyan cursor-pointer text-left"
              >
                [ ACCELERATE GRAVITY: {speedFactor}x ]
              </button>

              <button
                onClick={() => {
                  setPulseActive(true);
                  playPulseSound(80);
                  setTimeout(() => setPulseActive(false), 700);
                }}
                className="bg-white/5 border border-star-white/10 hover:border-aurora-cyan px-4 py-2.5 rounded transition-all hover:bg-aurora-cyan/10 hover:text-aurora-cyan cursor-pointer text-left"
              >
                [ TRIGGER HAWKING PULSE ]
              </button>
            </div>

            {/* Escape button */}
            <button
              onClick={() => {
                setShowBlackHole(false);
                setSpeedFactor(1);
                setPolarity(1);
              }}
              className="absolute left-1/2 bottom-12 -translate-x-1/2 z-10 bg-red-900/40 text-star-white hover:bg-white hover:text-space-black border border-red-500/50 hover:border-white font-display text-xs font-bold tracking-widest px-6 py-3 rounded-lg transition-all shadow-[0_0_15px_rgba(239,68,68,0.2)] cursor-pointer"
            >
              INITIATE THRUSTERS [ESCAPE]
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
