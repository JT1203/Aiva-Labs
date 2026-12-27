"use client";

import { useEffect } from "react";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
    __lenisVelocity?: number;
  }
}

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.9,
      touchMultiplier: 1.05,
      smoothWheel: true,
      autoRaf: true,
    });

    window.__lenis = lenis;
    window.__lenisVelocity = 0;

    lenis.on("scroll", (e: Lenis) => {
      window.__lenisVelocity = e.velocity;
    });

    return () => {
      lenis.destroy();
      delete window.__lenis;
      delete window.__lenisVelocity;
    };
  }, []);

  return null;
}
