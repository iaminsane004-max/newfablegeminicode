"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const WORDS = "Beyond the stars lies possibility.".split(" ");

/**
 * Intro cinematic: a star-warp tunnel streams past, massive planets cross
 * the camera, the tagline materializes word by word, then a portal opens
 * and reveals the homepage.
 */
export default function IntroCinematic({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(false);
  const [portal, setPortal] = useState(false);

  // Star warp background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = (canvas.width = window.innerWidth);
    const H = (canvas.height = window.innerHeight);
    const cx = W / 2;
    const cy = H / 2;
    const maxR = Math.max(W, H);

    const stars = Array.from({ length: 400 }, () => ({
      a: Math.random() * Math.PI * 2,
      r: Math.random() * maxR * 0.5,
      s: 0.5 + Math.random() * 2,
    }));

    let raf = 0;
    const tick = () => {
      ctx.fillStyle = "rgba(3,0,20,0.4)";
      ctx.fillRect(0, 0, W, H);
      for (const st of stars) {
        st.r += st.r * 0.012 + 0.2;
        if (st.r > maxR * 0.75) {
          st.r = Math.random() * 30;
          st.a = Math.random() * Math.PI * 2;
        }
        const x = cx + Math.cos(st.a) * st.r;
        const y = cy + Math.sin(st.a) * st.r;
        const x2 = cx + Math.cos(st.a) * st.r * 1.04;
        const y2 = cy + Math.sin(st.a) * st.r * 1.04;
        ctx.strokeStyle = `rgba(248,250,252,${Math.min(st.r / 300, 0.9)})`;
        ctx.lineWidth = st.s * 0.6;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Timeline
  useEffect(() => {
    const t1 = setTimeout(() => setPortal(true), 4200);
    const t2 = setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        onComplete();
      }
    }, 5800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  const skip = () => {
    if (!doneRef.current) {
      doneRef.current = true;
      onComplete();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden bg-space-black">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Massive planets passing the camera */}
      <motion.div
        initial={{ x: "-30vw", y: "10vh", scale: 0.8 }}
        animate={{ x: "120vw", y: "-5vh", scale: 1.15 }}
        transition={{ duration: 6, ease: "linear" }}
        className="absolute top-1/4 h-64 w-64 rounded-full blur-[2px]"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #8b5cf6, #1e1b4b 70%)",
          boxShadow: "0 0 80px rgba(139,92,246,0.5)",
        }}
      />
      <motion.div
        initial={{ x: "110vw", y: "0vh", scale: 1.3 }}
        animate={{ x: "-40vw", y: "8vh", scale: 0.9 }}
        transition={{ duration: 6.5, ease: "linear" }}
        className="absolute bottom-1/4 h-96 w-96 rounded-full blur-[3px]"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, #2563eb, #0c1024 70%)",
          boxShadow: "0 0 100px rgba(37,99,235,0.4)",
        }}
      />

      {/* Dramatic tagline */}
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <h2 className="max-w-3xl text-center font-display text-3xl font-bold leading-snug md:text-5xl">
          {WORDS.map((w, i) => (
            <motion.span
              key={i}
              className="mr-3 inline-block"
              initial={{ opacity: 0, filter: "blur(12px)", y: 30 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              transition={{
                delay: 0.8 + i * 0.35,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {w}
            </motion.span>
          ))}
        </h2>
      </div>

      {/* Portal opening */}
      {portal && (
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          initial={{ width: 0, height: 0 }}
          animate={{ width: "300vmax", height: "300vmax" }}
          transition={{ duration: 1.6, ease: [0.7, 0, 0.84, 0] }}
          style={{
            background:
              "radial-gradient(circle, rgba(34,211,238,0.9) 0%, rgba(109,40,217,0.6) 30%, rgba(3,0,20,1) 70%)",
          }}
        />
      )}

      <button
        onClick={skip}
        className="absolute bottom-8 right-8 z-10 text-xs uppercase tracking-[0.3em] text-white/40 transition-colors hover:text-aurora-cyan"
      >
        Skip
      </button>
    </div>
  );
}
