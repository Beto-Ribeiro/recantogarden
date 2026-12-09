"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

interface FlowerVariant {
  id: string;
  label: string;
  petalFill: string;
  petalStroke: string;
  centerFill: string;
  petals: number;
  rx: number;
  ry: number;
}

const FLOWER_VARIANTS: FlowerVariant[] = [
  {
    id: "terracota",
    label: "Flor terracota",
    petalFill: "#E28E64",
    petalStroke: "#FFF8F0",
    centerFill: "#385843",
    petals: 7,
    rx: 8,
    ry: 18,
  },
  {
    id: "rosa-argila",
    label: "Flor rosa-argila",
    petalFill: "#D97A76",
    petalStroke: "#FFF8F0",
    centerFill: "#F2C572",
    petals: 6,
    rx: 10,
    ry: 17,
  },
  {
    id: "amarelo-ipe",
    label: "Flor amarela",
    petalFill: "#EAB34F",
    petalStroke: "#FFF9EC",
    centerFill: "#A2441E",
    petals: 5,
    rx: 11,
    ry: 17,
  },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

let sessionVariantCache: FlowerVariant | null = null;

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function subscribeNoop() {
  return () => {};
}

function getVariantClientSnapshot(): FlowerVariant {
  if (sessionVariantCache) return sessionVariantCache;
  try {
    const saved = sessionStorage.getItem("rg-hero-flower");
    const found = FLOWER_VARIANTS.find((v) => v.id === saved);
    if (found) {
      sessionVariantCache = found;
      return found;
    }
    const pick =
      FLOWER_VARIANTS[Math.floor(Math.random() * FLOWER_VARIANTS.length)];
    sessionStorage.setItem("rg-hero-flower", pick.id);
    sessionVariantCache = pick;
    return pick;
  } catch {
    sessionVariantCache = FLOWER_VARIANTS[0];
    return FLOWER_VARIANTS[0];
  }
}

function getVariantServerSnapshot(): FlowerVariant {
  return FLOWER_VARIANTS[0];
}

export default function PetalBurst() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const windRef = useRef(0);
  const reformTimerRef = useRef<number | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const variant = useSyncExternalStore(
    subscribeNoop,
    getVariantClientSnapshot,
    getVariantServerSnapshot
  );
  const [dispersed, setDispersed] = useState(false);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (reformTimerRef.current) window.clearTimeout(reformTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const host = containerRef.current?.parentElement;
    if (!host || reducedMotion) return;

    let lastX = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      windRef.current = Math.max(-1.6, Math.min(1.6, dx * 0.04));
    };

    host.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => host.removeEventListener("pointermove", onPointerMove);
  }, [reducedMotion]);

  function startAnimationLoop() {
    if (rafRef.current) return;

    const step = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        rafRef.current = null;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ctx.scale(dpr, dpr);

      const alive: Particle[] = [];
      for (const p of particlesRef.current) {
        p.life += 16;
        if (p.life >= p.maxLife) continue;

        p.vx += windRef.current * 0.03 + Math.sin(p.life * 0.008) * 0.025;
        p.vy += 0.038;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;

        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = alpha * 0.92;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.52, p.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        alive.push(p);
      }

      ctx.restore();
      windRef.current *= 0.96;
      particlesRef.current = alive;

      if (alive.length > 0) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }

  function triggerBurst() {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const btn = btnRef.current;
    const container = containerRef.current;
    if (!canvas || !btn || !container) return;

    const rect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    const originX = btnRect.left - rect.left + btnRect.width / 2;
    const originY = btnRect.top - rect.top + btnRect.height / 2;

    const lowConcurrency =
      typeof navigator !== "undefined" &&
      navigator.hardwareConcurrency !== undefined &&
      navigator.hardwareConcurrency <= 4;
    const isMobile = rect.width < 768;
    const maxParticles = lowConcurrency ? 24 : isMobile ? 42 : 76;
    const addCount = lowConcurrency ? 16 : isMobile ? 26 : 42;

    const palette = [variant.petalFill, "#FFF3E4", "#C96B40"];

    for (let i = 0; i < addCount; i++) {
      if (particlesRef.current.length >= maxParticles) break;
      const angle = (Math.PI * 2 * i) / addCount + (Math.random() - 0.5) * 0.5;
      const speed = 1.2 + Math.random() * 2.8;
      particlesRef.current.push({
        x: originX + (Math.random() - 0.5) * 18,
        y: originY + (Math.random() - 0.5) * 18,
        vx: Math.cos(angle) * speed - 0.6,
        vy: Math.sin(angle) * speed - 1.6,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.1,
        size: 7 + Math.random() * 6,
        life: 0,
        maxLife: 1900 + Math.random() * 700,
        color: palette[i % palette.length],
      });
    }

    setDispersed(true);
    if (reformTimerRef.current) window.clearTimeout(reformTimerRef.current);
    reformTimerRef.current = window.setTimeout(() => {
      setDispersed(false);
    }, 2400);

    startAnimationLoop();
  }

  const angles = Array.from(
    { length: variant.petals },
    (_, i) => (360 / variant.petals) * i
  );

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="pointer-events-auto absolute top-5 right-5 z-20 sm:top-7 sm:right-7">
        <button
          ref={btnRef}
          type="button"
          onClick={triggerBurst}
          aria-label={
            reducedMotion
              ? `${variant.label} decorativa`
              : `${variant.label}. Toque para soltar pétalas`
          }
          title={reducedMotion ? variant.label : "Toque para soltar pétalas"}
          className="group flex h-16 w-16 items-center justify-center rounded-full border border-white/35 bg-[#131915]/45 backdrop-blur-xs transition-transform hover:scale-105 active:scale-95 cursor-pointer sm:h-20 sm:w-20"
        >
          <svg
            width="52"
            height="52"
            viewBox="0 0 72 72"
            fill="none"
            className="transition-all duration-500"
            style={{
              opacity: dispersed ? 0.35 : 1,
              transform: dispersed ? "scale(0.84) rotate(22deg)" : "scale(1)",
            }}
          >
            {angles.map((angle) => (
              <ellipse
                key={angle}
                cx="36"
                cy="18"
                rx={variant.rx}
                ry={variant.ry}
                transform={`rotate(${angle} 36 36)`}
                fill={variant.petalFill}
                stroke={variant.petalStroke}
                strokeWidth="1.2"
              />
            ))}
            <circle
              cx="36"
              cy="36"
              r="7.5"
              fill={variant.centerFill}
              stroke="#FFF8F0"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
