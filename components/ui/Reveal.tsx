"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  organicMask?: boolean;
  direction?: "up" | "scale";
  delay?: number;
}

export function Reveal({
  children,
  className = "",
  organicMask = false,
  direction = "up",
  delay = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const showSoon = () => {
      const id = window.requestAnimationFrame(() => setVisible(true));
      return () => window.cancelAnimationFrame(id);
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return showSoon();
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      return showSoon();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -36px 0px", threshold: 0.06 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClass = organicMask ? "rg-reveal rg-mask-reveal" : "rg-reveal";

  return (
    <div
      ref={ref}
      data-direction={direction}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${revealClass} ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
