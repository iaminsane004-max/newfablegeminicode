"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Star = {
  id: number;
  name: string;
  x: number;
  y: number;
  freq: number;
};

export default function FooterUniverse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [clickedStars, setClickedStars] = useState<number[]>([]);
  const [activated, setActivated] = useState(false);

  const STARS: Star[] = [
    { id: 1, name: "Alpha Centauri", x: 120, y: 140, freq: 261.63 }, // C4
    { id: 2, name: "Rigel Prime", x: 280, y: 80, freq: 293.66 },    // D4
    { id: 3, name: "Betelgeuse", x: 440, y: 150, freq: 329.63 },     // E4
    { id: 4, name: "Sirius A", x: 580, y: 90, freq: 392.00 },       // G4
    { id: 5, name: "Vega Core", x: 700, y: 180, freq: 440.00 },      // A4
  ];

  // Procedural synthesizer note playback using Web Audio API
  const playSynthTone = (freq: number) => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 1.2);
    } catch (e) {
      console.warn("Audio Context failed to start (browser policy block)", e);
    }
  };

  const handleStarClick = (star: Star) => {
    if (clickedStars.includes(star.id)) return;
    playSynthTone(star.freq);

    const next = [...clickedStars, star.id];
    setClickedStars(next);

    if (next.length === STARS.length) {
      setActivated(true);
      // Play a beautiful chord
      setTimeout(() => playSynthTone(261.63), 100);
      setTimeout(() => playSynthTone(329.63), 200);
      setTimeout(() => playSynthTone(392.00), 300);
      setTimeout(() => playSynthTone(523.25), 400); // C5
    }
  };

  // Canvas drawing loop (star field & constellations)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;

    const resize = () => {
      canvas.width = Math.min(window.innerWidth - 32, 850);
      canvas.height = 280;
    };
    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Star drifting background
      ctx.fillStyle = "rgba(248,250,252,0.12)";
      for (let i = 0; i < 40; i++) {
        const x = (Math.sin(i * 4920 + Date.now() * 0.00005) * 0.5 + 0.5) * canvas.width;
        const y = (Math.cos(i * 1204 + Date.now() * 0.00003) * 0.5 + 0.5) * canvas.height;
        ctx.beginPath();
        ctx.arc(x, y, 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw constellation lines between clicked stars in order
      if (clickedStars.length > 1) {
        ctx.strokeStyle = activated ? "rgba(34,211,238,0.75)" : "rgba(34,211,238,0.45)";
        ctx.lineWidth = activated ? 2.5 : 1.5;
        if (activated) {
          ctx.shadowBlur = 12;
          ctx.shadowColor = "#22d3ee";
        }
        ctx.beginPath();
        for (let i = 0; i < clickedStars.length; i++) {
          const s = STARS.find((star) => star.id === clickedStars[i])!;
          // Map coordinates relative to width
          const sx = (s.x / 800) * canvas.width;
          const sy = (s.y / 240) * canvas.height;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Draw active stars
      for (const s of STARS) {
        const isClicked = clickedStars.includes(s.id);
        const sx = (s.x / 800) * canvas.width;
        const sy = (s.y / 240) * canvas.height;

        // Radial glow
        const glowRadius = isClicked ? 16 : 8;
        const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowRadius);
        g.addColorStop(0, isClicked ? "rgba(34,211,238,0.6)" : "rgba(255,255,255,0.2)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Star center point
        ctx.fillStyle = isClicked ? "#22d3ee" : "#f8fafc";
        ctx.beginPath();
        ctx.arc(sx, sy, isClicked ? 3 : 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Label name
        if (isClicked) {
          ctx.fillStyle = "rgba(248,250,252,0.45)";
          ctx.font = "8px Orbitron, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(s.name.toUpperCase(), sx, sy - 8);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [clickedStars, activated]);

  return (
    <footer className="relative min-h-[70vh] bg-[#030014] flex flex-col items-center justify-between py-16 px-6 border-t border-star-white/5 overflow-hidden">
      {/* Nebulous glow backdrop */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 h-[450px] w-[450px] rounded-full bg-nebula-purple/15 blur-[120px] pointer-events-none" />

      {/* Constellation Canvas game */}
      <div className="w-full max-w-4xl flex flex-col items-center z-10">
        <span className="text-[10px] font-mono tracking-[0.4em] text-star-white/30 uppercase mb-2">
          FINAL ZONE // COSMIC RECEPTACLE
        </span>
        <h3 className="font-display text-xl font-bold tracking-widest text-star-white mb-6 text-center">
          {activated ? "CONSTELLATION ACTIVATED // ACCESS SECURED" : "CLICK STARS IN SEQUENT ORDER TO UNLOCK BRIDGE TRANSMIT"}
        </h3>

        <div className="w-full relative flex justify-center items-center overflow-hidden border border-star-white/5 bg-space-black/40 backdrop-blur-md rounded-2xl p-4">
          <canvas ref={canvasRef} className="max-w-full" />

          {/* Transparent interactive coordinate hotspots mapped over stars */}
          {STARS.map((s) => (
            <button
              key={s.id}
              onClick={() => handleStarClick(s)}
              className="absolute w-8 h-8 rounded-full border border-transparent hover:border-aurora-cyan/30 flex items-center justify-center cursor-pointer"
              style={{
                left: `calc(${(s.x / 800) * 100}% - 16px)`,
                top: `calc(${(s.y / 240) * 100}% - 16px)`,
              }}
              title={s.name}
            />
          ))}
        </div>
      </div>

      {/* Corporate/Creative links */}
      <div className="w-full max-w-6xl border-t border-star-white/5 pt-10 mt-12 flex flex-col md:flex-row justify-between items-center gap-6 z-10 font-mono text-[10px] text-star-white/40">
        <div className="flex gap-8">
          <Link href="/#about" className="hover:text-aurora-cyan transition-colors">
            DIAGNOSTICS
          </Link>
          <Link href="/#missions" className="hover:text-aurora-cyan transition-colors">
            HORIZON LOGS
          </Link>
          <Link href="/#solarsystem" className="hover:text-aurora-cyan transition-colors">
            PLANET MAP
          </Link>
        </div>

        <div>
          <span>© {new Date().getFullYear()} NOVA SYSTEM CORPS. ALL COORDINATES SECURED.</span>
        </div>
      </div>
    </footer>
  );
}
