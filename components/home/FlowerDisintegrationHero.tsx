"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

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
  lum: number;
  fill: string;
  baseRadius: number;
  baseAngle: number;
  angle: number;
  vAngle: number;
  scatter: number;
  phase: number;
  distNorm: number;
}

interface PollenMote {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speedY: number;
  driftPhase: number;
  driftAmp: number;
}

interface FlowerSpec {
  id: string;
  label: string;
  src: string;
}

const FLOWERS: FlowerSpec[] = [
  {
    id: "orquidea",
    label: "Phalaenopsis",
    src: "/images/hero/flower-orquidea.webp",
  },
  {
    id: "hibisco",
    label: "Hibiscus",
    src: "/images/hero/flower-hibisco.webp",
  },
  {
    id: "anturio",
    label: "Anthurium",
    src: "/images/hero/flower-anturio.webp",
  },
  {
    id: "camelia",
    label: "Camellia",
    src: "/images/hero/flower-camelia.webp",
  },
];

const TWO_PI = Math.PI * 2;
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
  const visitIndex = useSyncExternalStore(
    subscribeNoop,
    getVisitSpeciesIndex,
    getServerSpeciesIndex
  );
  const [manualIndex, setManualIndex] = useState<number | null>(null);
  const [readySrc, setReadySrc] = useState<string | null>(null);

  const speciesIndex = manualIndex ?? visitIndex;
  const activeFlower = FLOWERS[speciesIndex] ?? FLOWERS[0];
  const isCanvasReady = readySrc === activeFlower.src;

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
    let motes: PollenMote[] = [];
    let loadedImg: HTMLImageElement | null = null;
    let cancelled = false;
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
      if (!loadedImg || cancelled) return;
      const rect = host.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(480, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      const isDesktop = width >= 1024;
      const offSize = isDesktop ? 480 : 340;
      const off = document.createElement("canvas");
      off.width = offSize;
      off.height = offSize;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.clearRect(0, 0, offSize, offSize);
      octx.drawImage(loadedImg, 0, 0, offSize, offSize);
      const imgData = octx.getImageData(0, 0, offSize, offSize).data;

      const diameter = isDesktop
        ? Math.min(width * 0.48, height * 0.84)
        : Math.min(width * 0.88, height * 0.46);
      const flowerScale = diameter / offSize;
      const centerX = isDesktop ? width * 0.67 : width * 0.5;
      const centerY = isDesktop ? height * 0.5 : height * 0.34;
      const halfRadius = diameter * 0.5 || 1;

      const step = 3;
      const baseRadius = Math.max(1.35, step * flowerScale * 0.72);
      const next: Particle[] = [];

      for (let py = 0; py < offSize; py += step) {
        for (let px = 0; px < offSize; px += step) {
          const idx = (py * offSize + px) * 4;
          const r = imgData[idx];
          const g = imgData[idx + 1];
          const b = imgData[idx + 2];
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          if (lum < 14) continue;

          const a = (lum < 36 ? (lum - 14) / 22 : 1) * 0.98;
          const jitterX = (Math.random() - 0.5) * 2.1;
          const jitterY = (Math.random() - 0.5) * 2.1;
          const dx = (px - offSize / 2) * flowerScale + jitterX;
          const dy = (py - offSize / 2) * flowerScale + jitterY;
          const homeX = centerX + dx;
          const homeY = centerY + dy;
          const baseAngle = Math.atan2(dy, dx);
          const distNorm = Math.min(1, Math.hypot(dx, dy) / halfRadius);

          next.push({
            homeX,
            homeY,
            x: homeX,
            y: homeY,
            vx: 0,
            vy: 0,
            r,
            g,
            b,
            a,
            lum,
            fill: `rgba(${r},${g},${b},${a.toFixed(2)})`,
            baseRadius: baseRadius * (0.88 + Math.random() * 0.28),
            baseAngle,
            angle: baseAngle,
            vAngle: 0,
            scatter: 0,
            phase: baseAngle * 2 + distNorm * 4,
            distNorm,
          });
        }
      }

      // Draw shadows first and bright petal veins / stamens on top for 3D sculptural depth
      next.sort((a, b) => a.lum - b.lum);
      particles = next;

      // Subtle golden/ivory botanical pollen motes drifting around the blossom
      const moteSpread = diameter * 0.58;
      motes = Array.from({ length: 28 }, () => ({
        x: centerX + (Math.random() - 0.5) * moteSpread * 1.9,
        y: centerY + (Math.random() - 0.5) * moteSpread * 1.7,
        radius: 0.7 + Math.random() * 1.15,
        alpha: 0.12 + Math.random() * 0.24,
        speedY: 0.08 + Math.random() * 0.16,
        driftPhase: Math.random() * TWO_PI,
        driftAmp: 0.12 + Math.random() * 0.22,
      }));
    };

    const drawFrame = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const isDesktop = width >= 1024;
      const radius = isDesktop ? 135 : 92;
      const radiusSq = radius * radius;
      const breatheTime = now * 0.0009;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < radiusSq) {
              const dist = Math.sqrt(distSq) || 1;
              const falloff = 1 - dist / radius;
              const force = falloff * 5.6;
              const nx = dx / dist;
              const ny = dy / dist;
              // Curl vortex swirl tangent + radial push + pointer velocity inheritance
              const tx = -ny;
              const ty = nx;
              const swirl = falloff * 1.6;

              p.vx += nx * force + tx * swirl + pointer.vx * 0.36;
              p.vy += ny * force + ty * swirl + pointer.vy * 0.36 - 0.32;
              p.vAngle += (Math.random() - 0.5) * 0.16;
              p.scatter = Math.min(1, p.scatter + 0.48);
            }
          }

          const homeDx = p.homeX - p.x;
          const homeDy = p.homeY - p.y;
          p.vx += homeDx * 0.048;
          p.vy += homeDy * 0.048;
          p.vx *= 0.86;
          p.vy *= 0.86;
          p.x += p.vx;
          p.y += p.vy;

          p.angle += p.vAngle;
          p.vAngle *= 0.91;
          p.angle += (p.baseAngle - p.angle) * 0.06;
          p.scatter *= 0.95;
        }

        const breathe = reducedMotion
          ? 0
          : p.distNorm * 1.15 * Math.sin(breatheTime + p.phase);
        const px = p.x + Math.cos(p.baseAngle) * breathe;
        const py = p.y + Math.sin(p.baseAngle) * breathe;

        if (p.scatter < 0.03) {
          ctx.fillStyle = p.fill;
          ctx.beginPath();
          ctx.arc(px, py, p.baseRadius, 0, TWO_PI);
          ctx.fill();
        } else {
          const rx = p.baseRadius * (0.72 + p.scatter * 1.35);
          const ry = p.baseRadius * (1.2 + p.scatter * 1.25);
          const alpha = Math.max(0.18, p.a * (0.96 - p.scatter * 0.22));
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(p.angle);
          ctx.fillStyle = `rgba(${p.r},${p.g},${p.b},${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, TWO_PI);
          ctx.fill();
          ctx.restore();
        }
      }

      // Ambient drifting botanical pollen motes
      if (!reducedMotion && motes.length > 0) {
        const minY = isDesktop ? height * 0.08 : height * 0.08;
        const maxY = isDesktop ? height * 0.92 : height * 0.62;
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.y -= m.speedY;
          m.x += Math.sin(breatheTime * 1.4 + m.driftPhase) * m.driftAmp;
          if (m.y < minY) m.y = maxY;
          ctx.fillStyle = `rgba(245, 224, 178, ${m.alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius, 0, TWO_PI);
          ctx.fill();
        }
      }

      pointer.vx *= 0.8;
      pointer.vy *= 0.8;
    };

    const tick = (now: number) => {
      if (!visible || document.hidden || reducedMotion) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const ensureRunning = () => {
      if (reducedMotion || !visible || document.hidden || rafId || particles.length === 0)
        return;
      rafId = requestAnimationFrame(tick);
    };

    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => {
      if (cancelled) return;
      loadedImg = img;
      buildParticles();
      drawFrame(performance.now());
      setReadySrc(activeFlower.src);
      ensureRunning();
    };
    img.src = activeFlower.src;

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pointer.vx = pointer.active
        ? Math.max(-18, Math.min(18, nx - pointer.lastX))
        : 0;
      pointer.vy = pointer.active
        ? Math.max(-18, Math.min(18, ny - pointer.lastY))
        : 0;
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
      if (!loadedImg) return;
      buildParticles();
      drawFrame(performance.now());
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
      cancelled = true;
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
      {/* Instant botanical image pre-layer that dissolves seamlessly into particles */}
      {!isCanvasReady ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={activeFlower.src}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute top-[34%] left-1/2 h-[46%] w-[88%] -translate-x-1/2 -translate-y-1/2 select-none object-contain lg:top-1/2 lg:left-[67%] lg:h-[84%] lg:w-[48%]"
        />
      ) : null}

      <canvas
        ref={canvasRef}
        aria-label={`Ilustração interativa de ${activeFlower.label} formada por partículas que se dispersam em pétalas ao toque`}
        role="img"
        className="absolute inset-0 h-full w-full touch-pan-y"
      />

      {/* Discreet botanical genus tag + minimal species switcher dots */}
      <div className="pointer-events-auto absolute right-4 bottom-5 z-20 flex items-center gap-3 sm:right-7 sm:bottom-6 lg:right-9 lg:bottom-7">
        <span
          suppressHydrationWarning
          className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-white/38 sm:inline"
        >
          {activeFlower.label}
        </span>
        <div
          role="group"
          aria-label="Alternar espécie floral"
          className="flex items-center"
        >
          {FLOWERS.map((flower, idx) => {
            const active = idx === speciesIndex;
            return (
              <button
                key={flower.id}
                type="button"
                onClick={() => setManualIndex(idx)}
                aria-label={`Visualizar ${flower.label}`}
                aria-pressed={active}
                className="inline-flex h-7 w-5 cursor-pointer items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all ${
                    active
                      ? "h-1.5 w-3.5 bg-white/80"
                      : "h-1.5 w-1.5 bg-white/25 hover:bg-white/55"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
