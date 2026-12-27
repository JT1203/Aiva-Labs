"use client";

import { useEffect, useRef } from "react";
import { SERVICE_MODULES } from "@/data/experience";

export function MarqueeStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let x = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let smoothedBoost = 0;
    let lastScrollY = window.scrollY;

    const baseSpeed = 58; // px/sec

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Read Lenis velocity if active, otherwise fall back to window scroll delta
      const lenisVel = window.__lenisVelocity;
      let rawVel = 0;
      if (typeof lenisVel === "number") {
        rawVel = lenisVel;
      } else {
        const sy = window.scrollY;
        rawVel = (sy - lastScrollY) * 2.5;
        lastScrollY = sy;
      }

      const targetBoost = Math.min(260, Math.abs(rawVel) * 18);
      smoothedBoost += (targetBoost - smoothedBoost) * 0.08;

      if (!pausedRef.current) {
        const direction = rawVel < -0.5 ? -1 : 1;
        const speed = baseSpeed + smoothedBoost;
        x -= speed * dt * direction;

        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          if (x <= -halfWidth) x += halfWidth;
          if (x > 0) x -= halfWidth;
        }
        track.style.transform = `translate3d(${x}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const items = SERVICE_MODULES.map((m) => m.title);
  const track = [...items, ...items, ...items, ...items];

  return (
    <div
      aria-label="Core services marquee"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="relative w-full overflow-hidden border-y border-[#F3F3EE]/12 bg-[#141418] py-4 select-none"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center will-change-transform"
      >
        {track.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex shrink-0 items-center">
            <span className="px-6 font-display text-sm font-medium uppercase tracking-[0.04em] text-[#F3F3EE] sm:text-base">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 bg-[#C6F135]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
