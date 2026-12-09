"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

interface Particle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  g: number;
  b: number;
  a: number;
  baseSize: number;
  baseAngle: number;
  angle: number;
  vAngle: number;
  scatter: number;
}

interface FlowerSpec {
  id: string;
  label: string;
  draw: (ctx: CanvasRenderingContext2D, size: number) => void;
}

function drawLeaf(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  len: number,
  wid: number,
  rot: number,
  c1: string,
  c2: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  const grad = ctx.createLinearGradient(0, 0, len, 0);
  grad.addColorStop(0, c1);
  grad.addColorStop(1, c2);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.45, -wid, len, 0);
  ctx.quadraticCurveTo(len * 0.45, wid, 0, 0);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,250,240,0.22)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(6, 0);
  ctx.lineTo(len * 0.85, 0);
  ctx.stroke();
  ctx.restore();
}

const FLOWERS: FlowerSpec[] = [
  {
    id: "orquidea",
    label: "Orquídea Phalaenopsis",
    draw: (ctx, size) => {
      const c = size / 2;
      drawLeaf(ctx, c - 10, c + 44, size * 0.34, 34, 2.35, "#2B4A36", "#587D60");
      drawLeaf(ctx, c + 10, c + 44, size * 0.34, 34, 0.78, "#2B4A36", "#4E7257");

      // Sépalas traseiras em coral-salmão para contraste sobre fundo claro ou escuro
      const sepals = [-Math.PI / 2, -Math.PI / 2 + 2.15, -Math.PI / 2 - 2.15];
      for (const a of sepals) {
        ctx.save();
        ctx.translate(c, c);
        ctx.rotate(a);
        const g = ctx.createRadialGradient(60, 0, 10, 60, 0, 105);
        g.addColorStop(0, "#E79D82");
        g.addColorStop(0.65, "#CE6D54");
        g.addColorStop(1, "#9B3D27");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(38, -46, 130, -34, 152, 0);
        ctx.bezierCurveTo(130, 34, 38, 46, 0, 0);
        ctx.fill();
        ctx.restore();
      }

      // Pétalas laterais amplas em terracota-rosado
      for (const a of [-0.24, Math.PI + 0.24]) {
        ctx.save();
        ctx.translate(c, c);
        ctx.rotate(a);
        const g = ctx.createRadialGradient(54, 0, 12, 65, 0, 118);
        g.addColorStop(0, "#F3C3AE");
        g.addColorStop(0.58, "#DB8165");
        g.addColorStop(1, "#A6442A");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(32, -88, 148, -76, 160, 0);
        ctx.bezierCurveTo(148, 76, 32, 88, 0, 0);
        ctx.fill();
        ctx.restore();
      }

      // Labelo central terracota-magenta + centro dourado
      ctx.save();
      ctx.translate(c, c + 18);
      const lg = ctx.createLinearGradient(0, -24, 0, 66);
      lg.addColorStop(0, "#E08B5B");
      lg.addColorStop(0.55, "#A2441E");
      lg.addColorStop(1, "#6C2314");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.bezierCurveTo(42, -16, 48, 38, 0, 64);
      ctx.bezierCurveTo(-48, 38, -42, -16, 0, -18);
      ctx.fill();
      ctx.fillStyle = "#F4C465";
      ctx.beginPath();
      ctx.arc(0, -4, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
  },
  {
    id: "camelia",
    label: "Camélia Botânica",
    draw: (ctx, size) => {
      const c = size / 2;
      drawLeaf(ctx, c, c, size * 0.44, 42, -0.55, "#2E4C38", "#5E8067");
      drawLeaf(ctx, c, c, size * 0.44, 42, 2.55, "#2E4C38", "#5E8067");
      drawLeaf(ctx, c, c, size * 0.41, 38, 1.05, "#34543F", "#65876E");

      const rings = [
        { count: 10, len: 162, wid: 54, c0: "#C55C3A", c1: "#F4D4C3", rot: 0 },
        { count: 8, len: 126, wid: 45, c0: "#B24B29", c1: "#EBB39A", rot: 0.28 },
        { count: 7, len: 92, wid: 36, c0: "#9B3A1D", c1: "#E4997B", rot: 0.52 },
        { count: 5, len: 56, wid: 26, c0: "#7E2B14", c1: "#D97F5D", rot: 0.15 },
      ];

      for (const ring of rings) {
        for (let i = 0; i < ring.count; i++) {
          const a = (Math.PI * 2 * i) / ring.count + ring.rot;
          ctx.save();
          ctx.translate(c, c);
          ctx.rotate(a);
          const g = ctx.createLinearGradient(0, 0, ring.len, 0);
          g.addColorStop(0, ring.c0);
          g.addColorStop(0.7, ring.c1);
          g.addColorStop(1, "#FFF5EC");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.bezierCurveTo(
            ring.len * 0.35,
            -ring.wid,
            ring.len * 0.92,
            -ring.wid * 0.65,
            ring.len,
            0
          );
          ctx.bezierCurveTo(
            ring.len * 0.92,
            ring.wid * 0.65,
            ring.len * 0.35,
            ring.wid,
            0,
            0
          );
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.fillStyle = "#F0C363";
      ctx.beginPath();
      ctx.arc(c, c, 15, 0, Math.PI * 2);
      ctx.fill();
    },
  },
  {
    id: "hibisco",
    label: "Hibisco Tropical",
    draw: (ctx, size) => {
      const c = size / 2;
      drawLeaf(ctx, c, c, size * 0.45, 46, 0.72, "#284733", "#4E785A");
      drawLeaf(ctx, c, c, size * 0.43, 42, 2.38, "#284733", "#4E785A");
      drawLeaf(ctx, c, c, size * 0.42, 40, -1.9, "#31543D", "#5E8669");

      for (let i = 0; i < 5; i++) {
        const a = (Math.PI * 2 * i) / 5 - Math.PI / 2;
        ctx.save();
        ctx.translate(c, c);
        ctx.rotate(a);
        const g = ctx.createRadialGradient(26, 0, 10, 82, 0, 145);
        g.addColorStop(0, "#751D13");
        g.addColorStop(0.32, "#B84027");
        g.addColorStop(0.78, "#E3825C");
        g.addColorStop(1, "#F6C8AE");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(38, -88, 150, -96, 174, -18);
        ctx.quadraticCurveTo(182, 0, 174, 18);
        ctx.bezierCurveTo(150, 96, 38, 88, 0, 0);
        ctx.fill();
        ctx.restore();
      }

      // Pistilo alongado característico
      ctx.save();
      ctx.translate(c, c);
      ctx.rotate(-0.55);
      const sg = ctx.createLinearGradient(0, 0, 118, 0);
      sg.addColorStop(0, "#A2441E");
      sg.addColorStop(0.7, "#E8A64E");
      sg.addColorStop(1, "#FCE08B");
      ctx.strokeStyle = sg;
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(108, 0);
      ctx.stroke();

      for (let t = 58; t <= 106; t += 10) {
        ctx.fillStyle = "#FAD776";
        ctx.beginPath();
        ctx.arc(t, -7, 4.2, 0, Math.PI * 2);
        ctx.arc(t - 3, 7, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    },
  },
  {
    id: "dalia",
    label: "Dália Dourada",
    draw: (ctx, size) => {
      const c = size / 2;
      drawLeaf(ctx, c, c, size * 0.45, 42, -0.45, "#2C4C37", "#5C8065");
      drawLeaf(ctx, c, c, size * 0.45, 42, 2.7, "#2C4C37", "#5C8065");

      const rings = [
        { count: 16, len: 170, wid: 30, c0: "#9B3D1B", c1: "#DF7E45", rot: 0 },
        { count: 14, len: 138, wid: 26, c0: "#B84D24", c1: "#EAA153", rot: 0.18 },
        { count: 12, len: 105, wid: 22, c0: "#CF682A", c1: "#F3BE68", rot: 0.35 },
        { count: 10, len: 74, wid: 18, c0: "#DF8633", c1: "#F9D98A", rot: 0.08 },
      ];

      for (const ring of rings) {
        for (let i = 0; i < ring.count; i++) {
          const a = (Math.PI * 2 * i) / ring.count + ring.rot;
          ctx.save();
          ctx.translate(c, c);
          ctx.rotate(a);
          const g = ctx.createLinearGradient(0, 0, ring.len, 0);
          g.addColorStop(0, ring.c0);
          g.addColorStop(1, ring.c1);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(ring.len * 0.55, -ring.wid, ring.len, 0);
          ctx.quadraticCurveTo(ring.len * 0.55, ring.wid, 0, 0);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.fillStyle = "#5B2915";
      ctx.beginPath();
      ctx.arc(c, c, 20, 0, Math.PI * 2);
      ctx.fill();
    },
  },
];

let visitSpeciesIndexCache: number | null = null;

function subscribeNoop() {
  return () => {};
}

function getVisitSpeciesIndex(): number {
  if (visitSpeciesIndexCache !== null) return visitSpeciesIndexCache;
  try {
    const raw = localStorage.getItem("rg-hero-species-idx");
    const prev = raw !== null ? Number.parseInt(raw, 10) : -1;
    const next = Number.isNaN(prev) ? 0 : (prev + 1) % FLOWERS.length;
    localStorage.setItem("rg-hero-species-idx", String(next));
    visitSpeciesIndexCache = next;
    return next;
  } catch {
    visitSpeciesIndexCache = 0;
    return 0;
  }
}

function getServerSpeciesIndex(): number {
  return 0;
}

export function FlowerDisintegrationHero() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const speciesIndex = useSyncExternalStore(
    subscribeNoop,
    getVisitSpeciesIndex,
    getServerSpeciesIndex
  );
  const activeFlower = FLOWERS[speciesIndex] ?? FLOWERS[0];

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let visible = true;

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastX: 0,
      lastY: 0,
    };

    const buildParticles = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(480, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      const isDesktop = width >= 1024;
      const offSize = 420;
      const off = document.createElement("canvas");
      off.width = offSize;
      off.height = offSize;
      const octx = off.getContext("2d");
      if (!octx) return;

      activeFlower.draw(octx, offSize);
      const img = octx.getImageData(0, 0, offSize, offSize).data;

      const flowerScale = isDesktop
        ? Math.min(width * 0.44, height * 0.78) / offSize
        : Math.min(width * 0.74, height * 0.36) / offSize;

      const centerX = isDesktop ? width * 0.68 : width * 0.5;
      const centerY = isDesktop ? height * 0.52 : height * 0.31;

      // Densidade calibrada com leve deslocamento orgânico (evita linhas rígidas)
      const step = isDesktop ? 5 : 6;
      const next: Particle[] = [];

      for (let py = 0; py < offSize; py += step) {
        for (let px = 0; px < offSize; px += step) {
          const idx = (py * offSize + px) * 4;
          const alpha = img[idx + 3];
          if (alpha < 45) continue;

          const jitterX = (Math.random() - 0.5) * 2.4;
          const jitterY = (Math.random() - 0.5) * 2.4;
          const dx = (px - offSize / 2) * flowerScale + jitterX;
          const dy = (py - offSize / 2) * flowerScale + jitterY;
          const homeX = centerX + dx;
          const homeY = centerY + dy;
          const baseAngle = Math.atan2(dy, dx);

          next.push({
            homeX,
            homeY,
            x: homeX,
            y: homeY,
            vx: 0,
            vy: 0,
            r: img[idx],
            g: img[idx + 1],
            b: img[idx + 2],
            a: alpha / 255,
            baseSize: isDesktop ? 3.4 : 3.1,
            baseAngle,
            angle: baseAngle,
            vAngle: 0,
            scatter: 0,
          });
        }
      }

      particles = next;
    };

    const drawFrame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const radius = width >= 1024 ? 118 : 88;
      const radiusSq = radius * radius;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < radiusSq) {
              const dist = Math.sqrt(distSq) || 1;
              const force = (1 - dist / radius) * 5.2;
              const angle = Math.atan2(dy, dx);
              p.vx += Math.cos(angle) * force + pointer.vx * 0.34;
              p.vy += Math.sin(angle) * force + pointer.vy * 0.34 - 0.35;
              p.vAngle += (Math.random() - 0.5) * 0.14;
              p.scatter = Math.min(1, p.scatter + 0.45);
            }
          }

          // Retorno suave em mola para o lugar original da flor
          const homeDx = p.homeX - p.x;
          const homeDy = p.homeY - p.y;
          p.vx += homeDx * 0.042;
          p.vy += homeDy * 0.042;
          p.vx *= 0.87;
          p.vy *= 0.87;
          p.x += p.vx;
          p.y += p.vy;

          p.angle += p.vAngle;
          p.vAngle *= 0.92;
          p.angle += (p.baseAngle - p.angle) * 0.05;
          p.scatter *= 0.955;
        }

        // Quando solta pelo cursor, cresce em formato nítido de pétala ovalada
        const petalScale = 1 + p.scatter * 1.45;
        const rx = p.baseSize * 0.68 * petalScale;
        const ry = p.baseSize * (1.28 + p.scatter * 1.15);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${(p.a * (0.94 - p.scatter * 0.16)).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      pointer.vx *= 0.8;
      pointer.vy *= 0.8;
    };

    const tick = () => {
      if (!visible || document.hidden || reducedMotion) {
        rafId = 0;
        return;
      }
      drawFrame();
      rafId = requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (reducedMotion || !visible || document.hidden || rafId) return;
      rafId = requestAnimationFrame(tick);
    };

    buildParticles();
    drawFrame();
    ensureRunning();

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.vx = pointer.active ? Math.max(-16, Math.min(16, nx - pointer.lastX)) : 0;
      pointer.vy = pointer.active ? Math.max(-16, Math.min(16, ny - pointer.lastY)) : 0;
      pointer.x = nx;
      pointer.y = ny;
      pointer.lastX = nx;
      pointer.lastY = ny;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      buildParticles();
      drawFrame();
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      } else {
        ensureRunning();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        } else if (visible) {
          ensureRunning();
        }
      },
      { threshold: 0.05 }
    );

    io.observe(host);
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerdown", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);
    host.addEventListener("pointercancel", onPointerLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerdown", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      host.removeEventListener("pointercancel", onPointerLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [activeFlower]);

  return (
    <div
      ref={hostRef}
      data-species={activeFlower.id}
      className="relative h-full w-full"
    >
      <canvas
        ref={canvasRef}
        aria-label={`Ilustração interativa de ${activeFlower.label} formada por partículas que se soltam em pétalas ao passar o cursor`}
        role="img"
        className="absolute inset-0 h-full w-full touch-pan-y"
      />
      <p
        suppressHydrationWarning
        className="pointer-events-none absolute right-4 bottom-22 left-4 z-10 text-center text-[11px] font-medium tracking-wide text-muted lg:right-8 lg:bottom-6 lg:left-auto lg:text-right"
      >
        {activeFlower.label} · passe o cursor ou deslize na flor
      </p>
    </div>
  );
}
