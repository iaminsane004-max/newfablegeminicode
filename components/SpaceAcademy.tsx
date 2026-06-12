"use client";

import { useEffect, useRef, useState } from "react";

type Node = {
  id: number;
  label: string;
  category: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  pulse: number;
  details: string;
};

type Connection = [number, number];

export default function SpaceAcademy() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    let nodes: Node[] = [
      { id: 1, label: "Astrodynamics 101", category: "PHYSICS", x: 100, y: 120, vx: 0.2, vy: -0.15, size: 8, pulse: 0, details: "Learn the orbital mechanics of planetary flybys, solar sail navigation, and Lagrangian staging coordinates." },
      { id: 2, label: "Warp Staging", category: "PILOTING", x: 220, y: 220, vx: -0.15, vy: 0.2, size: 8, pulse: 0, details: "Simulate zero-point reactor compressions, spacetime warp alignment, and warp bubble containment maneuvers." },
      { id: 3, label: "Quantum Deflector", category: "TECH", x: 340, y: 100, vx: 0.1, vy: 0.1, size: 8, pulse: 0, details: "Understand deflector shield charging, cosmic radiation scatter frequencies, and plasma shield containment." },
      { id: 4, label: "Biosphere Synth", category: "TERRAFORMING", x: 480, y: 180, vx: -0.12, vy: -0.12, size: 8, pulse: 0, details: "Master greenhouse atmospheres, bacterial ice cap terraforming, and subsurface aquifer excavation grids." },
    ];

    const connections: Connection[] = [
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
      [2, 4],
    ];

    const resize = () => {
      canvas.width = Math.min(window.innerWidth - 48, 700);
      canvas.height = 360;
    };
    resize();
    window.addEventListener("resize", resize);

    // Reposition node starters centered
    nodes = nodes.map((n) => {
      n.x = (n.x / 600) * canvas.width;
      n.y = (n.y / 300) * canvas.height;
      return n;
    });

    const mouse = { x: -1000, y: -1000 };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;

      let found: Node | null = null;
      for (const n of nodes) {
        if (Math.hypot(n.x - mouse.x, n.y - mouse.y) < n.size * 2.5) {
          found = n;
          break;
        }
      }
      setHoveredNode(found);
      canvas.style.cursor = found ? "pointer" : "default";
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      for (const n of nodes) {
        if (Math.hypot(n.x - x, n.y - y) < n.size * 3) {
          setSelectedNode(n);
          // Set energy pulse animation
          n.pulse = 1;
          break;
        }
      }
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("click", onClick);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Physics boundary check and slow drag drift
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 20 || n.x > canvas.width - 20) n.vx *= -1;
        if (n.y < 20 || n.y > canvas.height - 20) n.vy *= -1;

        if (n.pulse > 0) {
          n.pulse -= 0.03;
        }
      }

      // Draw Connection lines (energy beams)
      for (const [n1Id, n2Id] of connections) {
        const n1 = nodes.find((n) => n.id === n1Id)!;
        const n2 = nodes.find((n) => n.id === n2Id)!;

        const isHighlighted =
          (hoveredNode && (hoveredNode.id === n1Id || hoveredNode.id === n2Id)) ||
          (selectedNode && (selectedNode.id === n1Id || selectedNode.id === n2Id));

        ctx.strokeStyle = isHighlighted ? "rgba(34,211,238,0.55)" : "rgba(139,92,246,0.12)";
        ctx.lineWidth = isHighlighted ? 2.5 : 1.2;
        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.lineTo(n2.x, n2.y);
        ctx.stroke();

        // Moving pulse sparks along highlighted connections
        if (isHighlighted) {
          const t = (Date.now() % 2000) / 2000;
          const px = n1.x + (n2.x - n1.x) * t;
          const py = n1.y + (n2.y - n1.y) * t;
          ctx.fillStyle = "#22d3ee";
          ctx.beginPath();
          ctx.arc(px, py, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Nodes
      for (const n of nodes) {
        const isHovered = hoveredNode?.id === n.id;
        const isSel = selectedNode?.id === n.id;

        // Draw radial glow
        const glowRadius = n.size * (isHovered || isSel ? 3.5 : 2.0);
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glowRadius);
        g.addColorStop(0, isSel || isHovered ? "rgba(34,211,238,0.65)" : "rgba(139,92,246,0.3)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Node center
        ctx.fillStyle = isSel || isHovered ? "#22d3ee" : "#8b5cf6";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size * 0.75, 0, Math.PI * 2);
        ctx.fill();

        // Node Ring
        ctx.strokeStyle = isSel || isHovered ? "#22d3ee" : "rgba(255,255,255,0.2)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size * 1.5, 0, Math.PI * 2);
        ctx.stroke();

        // Labels
        ctx.fillStyle = "rgba(248,250,252,0.85)";
        ctx.font = "bold 9px Orbitron, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        ctx.fillText(n.label.toUpperCase(), n.x, n.y + n.size * 2);
      }

      rafId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      if (canvas) {
        canvas.removeEventListener("mousemove", onMouseMove);
        canvas.removeEventListener("click", onClick);
      }
    };
  }, [hoveredNode, selectedNode]);

  // Set default initial node info
  useEffect(() => {
    setSelectedNode({
      id: 1,
      label: "Astrodynamics 101",
      category: "PHYSICS",
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 8,
      pulse: 0,
      details: "Learn the orbital mechanics of planetary flybys, solar sail navigation, and Lagrangian staging coordinates.",
    });
  }, []);

  return (
    <section
      id="academy"
      className="relative min-h-screen bg-space-black flex flex-col items-center justify-center overflow-hidden py-28 px-6 border-t border-star-white/5"
    >
      <div className="text-center mb-12 z-10">
        <p className="text-xs uppercase tracking-[0.5em] text-aurora-cyan/80 mb-2">
          ACADEMY DECK // LEARNING
        </p>
        <h2 className="font-display text-4xl font-bold md:text-6xl text-star-white">
          Space Academy
        </h2>
        <p className="mt-4 text-xs font-mono text-star-white/40 tracking-wider">
          HOVER AND SELECT RESEARCH NODES ON THE NEURAL NETWORK MAP
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 items-center w-full max-w-6xl z-10">
        {/* Node graph canvas on left */}
        <div className="lg:col-span-7 flex justify-center items-center relative border border-electric-violet/15 bg-space-black/55 backdrop-blur-md rounded-2xl p-4 overflow-hidden">
          <canvas ref={canvasRef} className="max-w-full" />
        </div>

        {/* Dynamic Detail Card on right */}
        <div className="lg:col-span-5">
          {selectedNode ? (
            <article className="border border-aurora-cyan/35 bg-aurora-cyan/[0.01] rounded-2xl p-6 backdrop-blur-md relative overflow-hidden">
              {/* Corner brackets */}
              <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-aurora-cyan" />
              <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-aurora-cyan" />

              <span className="text-[10px] font-mono tracking-widest text-aurora-cyan/80 font-bold block mb-1">
                {selectedNode.category} COURSE SYLLABUS
              </span>
              <h3 className="font-display text-2xl font-bold text-star-white mt-1">
                {selectedNode.label}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-star-white/60">
                {selectedNode.details}
              </p>

              {/* Staging stats */}
              <div className="mt-6 border-t border-star-white/10 pt-5 space-y-2 font-mono text-[10px] text-star-white/40">
                <div className="flex justify-between">
                  <span>TRANSIT HOURS:</span>
                  <span className="text-star-white">120 HRS</span>
                </div>
                <div className="flex justify-between">
                  <span>ACADEMY CREDITS:</span>
                  <span className="text-star-white">4.0 CR</span>
                </div>
                <div className="flex justify-between">
                  <span>REACTOR REQ:</span>
                  <span className="text-star-white">TIER-3 CERT</span>
                </div>
              </div>
            </article>
          ) : (
            <div className="border border-star-white/5 rounded-2xl p-8 text-center text-star-white/40 text-sm italic">
              Select a knowledge node to query core academy syllabus details.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
