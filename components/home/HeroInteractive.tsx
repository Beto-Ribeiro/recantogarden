"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const PetalBurst = dynamic(() => import("./PetalBurst"), {
  ssr: false,
});

export function HeroInteractive() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const start = () => setReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(start, { timeout: 600 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(start, 180);
    return () => window.clearTimeout(timer);
  }, []);

  return ready ? <PetalBurst /> : null;
}
