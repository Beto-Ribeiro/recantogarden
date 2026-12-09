"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// Flor botânica em duas camadas: 4 pétalas externas + 4 pétalas internas desabrochando por marco real
const OUTER_ANGLES = [0, 90, 180, 270];
const INNER_ANGLES = [45, 135, 225, 315];

function subscribeNoop() {
  return () => {};
}

function getSkipSnapshot(): boolean {
  try {
    return (
      sessionStorage.getItem("rg-loaded") === "1" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return false;
  }
}

function getSkipServerSnapshot(): boolean {
  return false;
}

export function Loader() {
  const shouldSkip = useSyncExternalStore(
    subscribeNoop,
    getSkipSnapshot,
    getSkipServerSnapshot
  );
  const [stage, setStage] = useState(1); // 1..8 pétalas
  const [fading, setFading] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (shouldSkip) {
      document.documentElement.dataset.rgLoaded = "1";
      return;
    }

    let cancelled = false;
    let done = false;

    const finish = () => {
      if (cancelled || done) return;
      done = true;
      setStage(8);
      try {
        sessionStorage.setItem("rg-loaded", "1");
      } catch {
        // ignora
      }
      window.setTimeout(() => {
        if (cancelled) return;
        setFading(true);
        window.setTimeout(() => {
          if (!cancelled) {
            document.documentElement.dataset.rgLoaded = "1";
            setDismissed(true);
          }
        }, 260);
      }, 120);
    };

    const bump = (to: number) => {
      setStage((prev) => Math.max(prev, to));
    };

    const t1 = window.setTimeout(() => {
      if (!cancelled) bump(3);
    }, 40);

    const fontPromise =
      document.fonts?.ready?.then(() => {
        if (!cancelled) bump(5);
      }) ?? Promise.resolve();

    const framePromise = new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        if (!cancelled) bump(7);
        resolve();
      });
    });

    Promise.all([fontPromise, framePromise]).then(() => {
      window.setTimeout(finish, 180);
    });

    const maxTimer = window.setTimeout(finish, 1150);

    return () => {
      cancelled = true;
      window.clearTimeout(t1);
      window.clearTimeout(maxTimer);
    };
  }, [shouldSkip]);

  if (shouldSkip || dismissed) return null;

  return (
    <div
      aria-hidden="true"
      className={`rg-loader fixed inset-0 z-[90] flex flex-col items-center justify-center bg-bg transition-opacity duration-250 ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <svg
        width="92"
        height="92"
        viewBox="0 0 92 92"
        fill="none"
        className="mb-3"
      >
        {/* Sépala / folhas de base */}
        <path
          d="M46 72 C34 68 27 59 27 51 C35 51 43 58 46 72Z"
          fill="var(--green)"
          opacity={stage >= 2 ? 0.85 : 0.25}
          style={{ transition: "opacity 220ms ease" }}
        />
        <path
          d="M46 72 C58 68 65 59 65 51 C57 51 49 58 46 72Z"
          fill="var(--green)"
          opacity={stage >= 2 ? 0.85 : 0.25}
          style={{ transition: "opacity 220ms ease" }}
        />

        {/* Pétalas externas */}
        {OUTER_ANGLES.map((angle, i) => {
          const active = stage >= i + 1;
          return (
            <path
              key={`outer-${angle}`}
              d="M46 46 C38 34 38 18 46 11 C54 18 54 34 46 46Z"
              fill={active ? "var(--accent)" : "var(--surface-2)"}
              stroke="var(--surface)"
              strokeWidth="1.2"
              style={{
                transformOrigin: "46px 46px",
                transform: `rotate(${angle}deg) scale(${active ? 1 : 0.55})`,
                opacity: active ? 0.94 : 0.2,
                transition:
                  "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, fill 220ms ease",
              }}
            />
          );
        })}

        {/* Pétalas internas */}
        {INNER_ANGLES.map((angle, i) => {
          const active = stage >= i + 5;
          return (
            <path
              key={`inner-${angle}`}
              d="M46 46 C40 36 40 23 46 17 C52 23 52 36 46 46Z"
              fill={active ? "#E28E64" : "var(--surface-2)"}
              stroke="var(--surface)"
              strokeWidth="1"
              style={{
                transformOrigin: "46px 46px",
                transform: `rotate(${angle}deg) scale(${active ? 1 : 0.45})`,
                opacity: active ? 0.96 : 0.16,
                transition:
                  "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease, fill 220ms ease",
              }}
            />
          );
        })}

        <circle cx="46" cy="46" r="5.5" fill="var(--green)" />
        <circle cx="46" cy="46" r="2.2" fill="#F2C572" />
      </svg>
      <span className="font-display text-sm font-medium tracking-[-0.01em] text-muted">
        Recanto Garden
      </span>
    </div>
  );
}
