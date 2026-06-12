"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
};

/**
 * Custom space cursor: emits a particle trail and projects a gravity
 * field that magnetically bends [data-magnetic] elements toward it.
 * Disabled on touch devices.
 */
export default function SpaceCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles: Particle[] = [];
    const mouse = { x: -100, y: -100 };
    let rafId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // Emit stardust particles
      for (let i = 0; i < 3; i++) {
        particles.push({
          x: mouse.x + (Math.random() - 0.5) * 6,
          y: mouse.y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4,
          life: 0,
          maxLife: 40 + Math.random() * 30,
          size: 1 + Math.random() * 2.2,
          hue: 180 + Math.random() * 100, // cyan -> violet range
        });
      }

      // Gravity field: pull nearby magnetic elements toward the cursor
      document
        .querySelectorAll<HTMLElement>("[data-magnetic]")
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const dx = mouse.x - cx;
          const dy = mouse.y - cy;
          const dist = Math.hypot(dx, dy) || 1;
          const range = 140;
          if (dist < range) {
            const pull = (1 - dist / range) * 12;
            el.style.transform = `translate(${(dx / dist) * pull}px, ${
              (dy / dist) * pull
            }px)`;
          } else {
            el.style.transform = "";
          }
        });
    };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter((p) => p.life < p.maxLife);
      for (const p of particles) {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        const a = 1 - p.life / p.maxLife;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${a * 0.8})`;
        ctx.arc(p.x, p.y, Math.max(p.size * a, 0.1), 0, Math.PI * 2);
        ctx.fill();
      }

      // Cursor core: a small glowing star
      const g = ctx.createRadialGradient(
        mouse.x,
        mouse.y,
        0,
        mouse.x,
        mouse.y,
        14
      );
      g.addColorStop(0, "rgba(255,255,255,0.95)");
      g.addColorStop(0.4, "rgba(34,211,238,0.35)");
      g.addColorStop(1, "rgba(34,211,238,0)");
      ctx.beginPath();
      ctx.fillStyle = g;
      ctx.arc(mouse.x, mouse.y, 14, 0, Math.PI * 2);
      ctx.fill();

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[100]"
      aria-hidden
    />
  );
}
