"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactStation() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "transmitting" | "success">("idle");
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Submitting the transmission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setStatus("transmitting");
    setProgress(0);
  };

  // Transmission particle loop
  useEffect(() => {
    if (status !== "transmitting") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.parentElement?.clientWidth || 300;
    canvas.height = 220;

    const particles: Array<{ x: number; y: number; vy: number; size: number; alpha: number }> = [];

    let rafId: number;
    let currentProgress = 0;

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add new particles at the bottom
      if (Math.random() < 0.6) {
        particles.push({
          x: canvas.width / 2 + (Math.random() - 0.5) * 20,
          y: canvas.height,
          vy: -2.5 - Math.random() * 3.5,
          size: 1 + Math.random() * 2,
          alpha: 1.0,
        });
      }

      // Draw and update particles shooting upward
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y += p.vy;
        p.alpha -= 0.015;
        if (p.alpha <= 0 || p.y < 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(34,211,238,${p.alpha})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#22d3ee";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Progress bar calculations
      currentProgress += 1.4;
      if (currentProgress >= 100) {
        currentProgress = 100;
        setStatus("success");
      } else {
        setProgress(Math.floor(currentProgress));
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();
    return () => cancelAnimationFrame(rafId);
  }, [status]);

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-28 px-6 border-t border-star-white/5"
    >
      <div className="text-center mb-12 z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          COMMUNICATION INTERFACE
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-star-white">
          Contact Station
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          ESTABLISH A QUANTUM LINK WITH HORIZON COMMAND
        </p>
      </div>

      <div className="w-full max-w-lg border border-electric-violet/20 bg-space-black/60 rounded-2xl p-8 backdrop-blur-xl relative overflow-hidden z-10 shadow-[0_0_30px_rgba(109,40,217,0.1)]">
        {/* Neon corner brackets */}
        <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-electric-violet" />
        <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-electric-violet" />

        {status === "idle" && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-[10px] font-mono tracking-widest text-star-white/40 uppercase block mb-2">
                SIGNAL IDENTIFIER [NAME]
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white/[0.02] border border-star-white/10 rounded-lg p-3 text-star-white placeholder-star-white/20 focus:outline-none focus:border-aurora-cyan text-sm transition-colors"
                placeholder="EX: COMMANDER SHEPARD"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono tracking-widest text-star-white/40 uppercase block mb-2">
                RECEIVE COORDINATE [EMAIL]
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white/[0.02] border border-star-white/10 rounded-lg p-3 text-star-white placeholder-star-white/20 focus:outline-none focus:border-aurora-cyan text-sm transition-colors"
                placeholder="EX: PILOT@ALLIANCE.SYS"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono tracking-widest text-star-white/40 uppercase block mb-2">
                MESSAGE ENCRYPTION BUFFER
              </label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-white/[0.02] border border-star-white/10 rounded-lg p-3 text-star-white placeholder-star-white/20 focus:outline-none focus:border-aurora-cyan text-sm transition-colors resize-none"
                placeholder="ENTER SECURE MESSAGE TRANSMISSION PROTOCOLS..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-aurora-cyan text-space-black font-display text-sm font-bold tracking-widest p-3.5 rounded-lg transition-all hover:bg-white hover:shadow-[0_0_20px_#22d3ee]"
            >
              BROADCAST SIGNAL
            </button>
          </form>
        )}

        {status === "transmitting" && (
          <div className="flex flex-col items-center justify-center py-10">
            <h3 className="font-display text-lg font-bold text-aurora-cyan animate-pulse">
              TRANSMITTING SIGNAL...
            </h3>
            <canvas ref={canvasRef} className="w-full mt-4" />
            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mt-6 relative">
              <div
                className="h-full bg-aurora-cyan shadow-[0_0_8px_#22d3ee] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono text-xs text-star-white/40 mt-3">{progress}% DISPATCHED</span>
          </div>
        )}

        {status === "success" && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="w-16 h-16 rounded-full border border-aurora-cyan flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.3)] animate-pulse">
              <svg className="w-8 h-8 text-aurora-cyan" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h3 className="font-display text-xl font-bold text-star-white mt-6">
              Transmission Delivered
            </h3>
            <p className="mt-3 text-xs md:text-sm text-star-white/60 leading-relaxed max-w-sm">
              Quantum connection closed successfully. The signal was successfully decoded by the command sector receiver grid.
            </p>
            <button
              onClick={() => {
                setForm({ name: "", email: "", message: "" });
                setStatus("idle");
              }}
              className="mt-8 text-xs font-mono uppercase tracking-widest text-aurora-cyan border border-aurora-cyan/30 px-4 py-2 rounded hover:bg-aurora-cyan/5 transition-all"
            >
              OPEN NEW CHANNEL
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
