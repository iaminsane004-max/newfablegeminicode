"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 6.5; // seconds

type P = {
  gx: number;
  gy: number;
  tx: number;
  ty: number;
  size: number;
  hue: number;
  tw: number;
};

/**
 * Loading experience:
 * 0.0-1.0s  a single particle ignites and pulses
 * 1.0-2.5s  thousands of particles burst out and form a spiral galaxy
 * 2.8-4.2s  the galaxy morphs into the NOVA logo
 * 4.9-6.3s  the logo dissolves into streaking stardust pulled into a wormhole
 *           while the whole screen warps and zooms through
 */
export default function LoadingExperience({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(false);
  const [warp, setWarp] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = (canvas.width = window.innerWidth);
    const H = (canvas.height = window.innerHeight);
    const cx = W / 2;
    const cy = H / 2;

    // Sample the logo text into target points
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d")!;
    const fontSize = Math.min(W * 0.18, 220);
    octx.font = `bold ${fontSize}px Arial, sans-serif`;
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillStyle = "#fff";
    octx.fillText("NOVA", cx, cy);
    const img = octx.getImageData(0, 0, W, H).data;
    const textPts: Array<[number, number]> = [];
    const step = 4;
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        if (img[(y * W + x) * 4 + 3] > 128) textPts.push([x, y]);
      }
    }

    const N = Math.min(2600, Math.max(textPts.length, 1600));
    const parts: P[] = [];
    for (let i = 0; i < N; i++) {
      const arm = i % 3;
      const r = Math.pow(Math.random(), 0.7) * Math.min(W, H) * 0.35;
      const ang =
        r * 0.02 + (arm * (Math.PI * 2)) / 3 + (Math.random() - 0.5) * 0.5;
      const tp = textPts.length
        ? textPts[Math.floor(Math.random() * textPts.length)]
        : ([cx, cy] as [number, number]);
      parts.push({
        gx: cx + Math.cos(ang) * r,
        gy: cy + Math.sin(ang) * r * 0.6,
        tx: tp[0],
        ty: tp[1],
        size: 0.6 + Math.random() * 1.8,
        hue: 190 + Math.random() * 90,
        tw: Math.random() * Math.PI * 2,
      });
    }

    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);
    const start = performance.now();
    let warpTriggered = false;
    let raf = 0;

    const tick = (now: number) => {
      const t = (now - start) / 1000;

      // Motion-blur style trail fade
      ctx.fillStyle = "rgba(3,0,20,0.35)";
      ctx.fillRect(0, 0, W, H);

      if (t < 1) {
        // Lone particle igniting
        const r0 = 2 + ease(t) * 6;
        const pulse = 0.7 + Math.sin(t * 9) * 0.3;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r0 * 6);
        g.addColorStop(0, `rgba(255,255,255,${0.95 * pulse})`);
        g.addColorStop(0.4, `rgba(34,211,238,${0.5 * pulse})`);
        g.addColorStop(1, "rgba(34,211,238,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, r0 * 6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const galaxyK = ease(clamp01((t - 1) / 1.5)); // form galaxy
        const textK = ease(clamp01((t - 2.8) / 1.4)); // morph into logo
        const dissolveK = clamp01((t - 4.9) / 1.4); // wormhole pull
        const rot = (1 - textK) * t * 0.4;
        const ca = Math.cos(rot);
        const sa = Math.sin(rot);

        for (const p of parts) {
          const dx = p.gx - cx;
          const dy = p.gy - cy;
          const gx = cx + dx * ca - dy * sa;
          const gy = cy + dx * sa + dy * ca;
          let x = cx + (gx - cx) * galaxyK;
          let y = cy + (gy - cy) * galaxyK;
          x = x + (p.tx - x) * textK;
          y = y + (p.ty - y) * textK;

          if (dissolveK > 0) {
            // Streak toward the singularity
            const ddx = x - cx;
            const ddy = y - cy;
            const pull = Math.max(1 - dissolveK * 1.1, 0);
            ctx.strokeStyle = `hsla(${p.hue},90%,70%,${(1 - dissolveK) * 0.9})`;
            ctx.lineWidth = p.size * 0.8;
            ctx.beginPath();
            ctx.moveTo(x + ddx * dissolveK * 0.6, y + ddy * dissolveK * 0.6);
            ctx.lineTo(cx + ddx * pull, cy + ddy * pull);
            ctx.stroke();
          } else {
            const shimmer = 0.5 + Math.sin(t * 3 + p.tw) * 0.5;
            ctx.fillStyle = `hsla(${p.hue},90%,${70 + shimmer * 20}%,0.85)`;
            ctx.beginPath();
            ctx.arc(x, y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        if (t > 4.9 && !warpTriggered) {
          warpTriggered = true;
          setWarp(true);
        }
      }

      if (t >= DURATION) {
        if (!doneRef.current) {
          doneRef.current = true;
          onComplete();
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const skip = () => {
    if (!doneRef.current) {
      doneRef.current = true;
      onComplete();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[200] bg-space-black transition-[transform,opacity] duration-[1400ms] ease-in ${
        warp ? "scale-[2.5] opacity-0" : ""
      }`}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <button
        onClick={skip}
        className="absolute bottom-8 right-8 text-xs uppercase tracking-[0.3em] text-white/40 transition-colors hover:text-aurora-cyan"
      >
        Skip
      </button>
    </div>
  );
}
