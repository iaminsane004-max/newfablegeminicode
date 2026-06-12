"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function StatsCommandCenter() {
  const [distance, setDistance] = useState(148392018);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasRef2 = useRef<HTMLCanvasElement>(null);

  // Animate distance count up
  useEffect(() => {
    const t = setInterval(() => {
      setDistance((d) => d + Math.floor(Math.random() * 8) + 1);
    }, 120);
    return () => clearInterval(t);
  }, []);

  // Oscilloscope drawing logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    let t = 0;

    const tick = () => {
      t += 0.08;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw grid lines
      ctx.strokeStyle = "rgba(34,211,238,0.06)";
      ctx.lineWidth = 1;
      const step = 20;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw wave
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2.0;
      ctx.shadowBlur = 8;
      ctx.shadowColor = "#22d3ee";
      ctx.beginPath();

      for (let x = 0; x < canvas.width; x++) {
        const y =
          canvas.height / 2 +
          Math.sin(x * 0.03 + t) * 22 * Math.cos(x * 0.005 + t * 0.2);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      rafId = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Radar/Pulse chart drawing logic
  useEffect(() => {
    const canvas = canvasRef2.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    let angle = 0;

    const tick = () => {
      angle += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      const r = Math.min(cx, cy) * 0.8;

      // Draw outer circle
      ctx.strokeStyle = "rgba(167,139,250,0.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Draw radar sweep line
      ctx.strokeStyle = "rgba(167,139,250,0.6)";
      ctx.lineWidth = 2.5;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "#8b5cf6";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      rafId = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      id="stats"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-28 px-6 border-t border-star-white/5"
    >
      <div className="text-center mb-16 z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          TELEMETRY HUB
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-star-white">
          Command Center
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          MONITOR LIVE QUANTUM LOGS AND PROPULSION COORDINATES
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3 w-full max-w-6xl z-10">
        {/* Metric Card 1 */}
        <article className="float-panel border border-electric-violet/20 bg-white/[0.01] rounded-2xl p-6 backdrop-blur-md">
          <span className="text-[10px] font-mono tracking-widest text-star-white/40 block mb-1">
            REACTOR EMISSION LEVEL
          </span>
          <h3 className="font-display text-2xl font-bold text-aurora-cyan mb-4">
            Power grid matrix
          </h3>

          <div className="w-full h-36 border border-star-white/5 bg-space-black/50 rounded-lg overflow-hidden flex items-center justify-center">
            <canvas ref={canvasRef} width={280} height={144} className="w-full h-full" />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 font-mono text-[10px] text-star-white/50">
            <div>
              <span className="block text-star-white/30">GRID TEMP:</span>
              3400 K (STABLE)
            </div>
            <div>
              <span className="block text-star-white/30">QUANTUM SYNC:</span>
              99.42% (EST)
            </div>
          </div>
        </article>

        {/* Metric Card 2 */}
        <article
          className="float-panel border border-aurora-cyan/20 bg-white/[0.01] rounded-2xl p-6 backdrop-blur-md"
          style={{ animationDelay: "0.8s" }}
        >
          <span className="text-[10px] font-mono tracking-widest text-star-white/40 block mb-1">
            VOYAGE LOG INDEX
          </span>
          <h3 className="font-display text-2xl font-bold text-star-white mb-4">
            Interstellar distance
          </h3>

          <div className="w-full h-36 border border-star-white/5 bg-space-black/50 rounded-lg flex flex-col justify-center items-center px-4">
            <span className="text-2xl md:text-3xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-aurora-cyan to-electric-violet tracking-widest">
              {distance.toLocaleString()}
            </span>
            <span className="text-[9px] font-mono text-star-white/40 tracking-widest uppercase mt-2">
              KILOMETERS FROM EARTH CORE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 font-mono text-[10px] text-star-white/50">
            <div>
              <span className="block text-star-white/30">WARP FACTOR:</span>
              W-8.91 (MAX)
            </div>
            <div>
              <span className="block text-star-white/30">TIME ELAPSED:</span>
              410:19:22:42
            </div>
          </div>
        </article>

        {/* Metric Card 3 */}
        <article
          className="float-panel border border-electric-violet/20 bg-white/[0.01] rounded-2xl p-6 backdrop-blur-md"
          style={{ animationDelay: "1.6s" }}
        >
          <span className="text-[10px] font-mono tracking-widest text-star-white/40 block mb-1">
            ATMOSPHERIC SHIELD INDEX
          </span>
          <h3 className="font-display text-2xl font-bold text-electric-violet mb-4">
            Radiation pulse map
          </h3>

          <div className="w-full h-36 border border-star-white/5 bg-space-black/50 rounded-lg overflow-hidden flex items-center justify-center">
            <canvas ref={canvasRef2} width={280} height={144} className="w-full h-full" />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6 font-mono text-[10px] text-star-white/50">
            <div>
              <span className="block text-star-white/30">DEFLECTORS:</span>
              ONLINE (100%)
            </div>
            <div>
              <span className="block text-star-white/30">ENTANGLEMENT:</span>
              COHERENT (A)
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
