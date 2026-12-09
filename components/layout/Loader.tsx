"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const PETAL_ANGLES = [0, 72, 144, 216, 288];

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
  const [petalsLit, setPetalsLit] = useState(1);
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
      setPetalsLit(5);
      try {
        sessionStorage.setItem("rg-loaded", "1");
      } catch {
        // ignora
      }
      setFading(true);
      window.setTimeout(() => {
        if (!cancelled) {
          document.documentElement.dataset.rgLoaded = "1";
          setDismissed(true);
        }
      }, 260);
    };

    const advance = () => {
      setPetalsLit((prev) => Math.min(5, prev + 1));
    };

    const stepTimer = window.setTimeout(() => {
      if (!cancelled) advance();
    }, 30);

    const fontPromise =
      document.fonts?.ready?.then(() => {
        if (!cancelled) advance();
      }) ?? Promise.resolve();

    const heroImg = document.querySelector<HTMLImageElement>("[data-hero-lcp]");
    const heroPromise = heroImg
      ? heroImg.complete
        ? Promise.resolve().then(() => {
            if (!cancelled) advance();
          })
        : new Promise<void>((resolve) => {
            const onDone = () => {
              if (!cancelled) advance();
              resolve();
            };
            heroImg.addEventListener("load", onDone, { once: true });
            heroImg.addEventListener("error", onDone, { once: true });
          })
      : Promise.resolve().then(() => {
          if (!cancelled) advance();
        });

    Promise.all([fontPromise, heroPromise]).then(() => {
      window.setTimeout(finish, 90);
    });

    const maxTimer = window.setTimeout(finish, 1100);

    return () => {
      cancelled = true;
      window.clearTimeout(stepTimer);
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
        width="68"
        height="68"
        viewBox="0 0 68 68"
        fill="none"
        className="mb-3"
      >
        {PETAL_ANGLES.map((angle, index) => {
          const lit = index < petalsLit;
          return (
            <ellipse
              key={angle}
              cx="34"
              cy="17"
              rx="6.2"
              ry="12.5"
              transform={`rotate(${angle} 34 34)`}
              fill={lit ? "var(--accent)" : "var(--surface-2)"}
              stroke="var(--green)"
              strokeWidth="1.2"
              style={{
                transition: "fill 180ms ease, opacity 180ms ease",
                opacity: lit ? 0.95 : 0.45,
              }}
            />
          );
        })}
        <circle cx="34" cy="34" r="4.6" fill="var(--green)" />
      </svg>
      <span className="font-serif text-sm tracking-wide text-muted">
        Recanto Garden
      </span>
    </div>
  );
}
