"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpNumberProps {
  value: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  className?: string;
  useGrouping?: boolean;
}

export function CountUpNumber({
  value,
  duration = 1500,
  decimals = 0,
  prefix = "",
  suffix = "",
  locale = "pt-BR",
  className = "",
  useGrouping = true,
}: CountUpNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const [display, setDisplay] = useState(0);
  const [inView, setInView] = useState(false);

  const formatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping,
  });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // The first report arrives on observe and says "intersecting" for a sliver,
    // so the ratio is what decides the number has actually been seen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.35) return;
        observer.disconnect();
        setInView(true);
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const from = shown.current;
    const length = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? 0
      : duration;
    const start = performance.now();
    let frame = 0;

    const step = () => {
      const progress =
        length > 0 ? Math.min(1, (performance.now() - start) / length) : 1;
      // Expo-out covers most of the distance at once and spends the rest settling the last digits.
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      shown.current = from + (value - from) * eased;
      setDisplay(shown.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, duration]);

  return (
    <span
      ref={ref}
      className={`inline-grid whitespace-nowrap tabular-nums ${className}`}
    >
      {/* The settled value sizes the box and is what screen readers and copy-paste get, but it is never painted. */}
      <span className="text-transparent [grid-area:1/1] motion-reduce:text-inherit">
        {`${prefix}${formatter.format(value)}${suffix}`}
      </span>
      {/* Right-aligned over the settled value, each digit climbs in the column it will finish in. */}
      <span
        className="pointer-events-none select-none justify-self-start [grid-area:1/1] motion-reduce:invisible"
        aria-hidden="true"
      >
        {`${prefix}${formatter.format(Math.round(display))}${suffix}`}
      </span>
    </span>
  );
}
