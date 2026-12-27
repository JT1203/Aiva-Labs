"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Option 5 — Outlined Wordmark Fill + Horizontal Wipe →
 * - Renders immediately on initial page load (zero hero flash)
 * - Outlined giant "AIVA LABS" wordmark fills left-to-right in electric blue -> cyan
 * - Subtle vertical scan line tracks the fill edge
 * - Horizontal GPU wipe off-screen to the right (~1.6s total)
 * - Respects prefers-reduced-motion
 */
export function Preloader() {
  const [phase, setPhase] = useState<"loading" | "ready" | "exiting" | "done">(
    "loading"
  );
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    const startTime = performance.now();
    const duration = 1050;
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - t, 2.8);
      setPercent(eased * 100);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPercent(100);
        setPhase("ready");
      }
    };
    rafId = requestAnimationFrame(tick);

    const exitTimer = window.setTimeout(() => setPhase("exiting"), 1180);
    const doneTimer = window.setTimeout(() => setPhase("done"), 1720);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isExiting = phase === "exiting";
  const rounded = Math.round(percent);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#05070B] px-6 transition-transform duration-[520ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
        isExiting ? "pointer-events-none" : ""
      }`}
      style={{
        transform: isExiting
          ? "translate3d(100%, 0, 0)"
          : "translate3d(0, 0, 0)",
      }}
    >
      {/* Subtle cyan leading edge line visible during horizontal wipe */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-[#087FFF] via-[#00D9FF] to-[#087FFF]" />

      {/* Subtle background grid */}
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative flex w-full max-w-5xl flex-col items-center gap-8 sm:gap-10">
        {/* Original AIVA Labs circular logo mark */}
        <span
          className="relative h-16 w-16 overflow-hidden rounded-full border border-[#00D9FF]/45 bg-[#05070B] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-20 sm:w-20"
          style={{
            transform: phase === "ready" ? "scale(1.06)" : "scale(1)",
          }}
        >
          <Image
            src="/brand/logo-nav.webp"
            alt="AIVA Labs"
            width={80}
            height={80}
            priority
            unoptimized
            className="h-full w-full object-cover scale-[1.06]"
          />
        </span>

        {/* Giant outlined wordmark with left-to-right liquid blue-cyan fill */}
        <div className="relative inline-block select-none leading-none">
          {/* Base blueprint outline */}
          <span
            className="block whitespace-nowrap font-display text-[clamp(2.85rem,12.5vw,9.5rem)] font-bold tracking-[0.06em] uppercase text-transparent"
            style={{
              WebkitTextStroke: "1.5px rgba(245, 248, 255, 0.22)",
            }}
          >
            AIVA LABS
          </span>

          {/* Electric blue -> cyan fill clipped left-to-right */}
          <span
            className="pointer-events-none absolute inset-0 block whitespace-nowrap bg-gradient-to-r from-[#087FFF] to-[#00D9FF] bg-clip-text font-display text-[clamp(2.85rem,12.5vw,9.5rem)] font-bold tracking-[0.06em] uppercase text-transparent will-change-[clip-path]"
            style={{
              clipPath: `inset(0 ${Math.max(0, 100 - percent).toFixed(2)}% 0 0)`,
            }}
          >
            AIVA LABS
          </span>

          {/* Vertical cyan scan beam at fill edge */}
          {rounded < 100 ? (
            <span
              className="pointer-events-none absolute -top-2 -bottom-2 w-[2px] bg-[#00D9FF]/85 will-change-transform"
              style={{
                left: `${percent.toFixed(2)}%`,
              }}
            />
          ) : null}
        </div>

        {/* Clean hairline progress rule + percentage readout */}
        <div className="w-full max-w-xl space-y-3">
          <div className="relative h-[2px] w-full overflow-hidden bg-[#F5F8FF]/12">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#087FFF] to-[#00D9FF] will-change-transform"
              style={{ transform: `scaleX(${percent / 100})` }}
            />
          </div>
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#73829A]">
            <span>{rounded < 100 ? "Filling Blueprint" : "Ready"}</span>
            <span className="font-medium text-[#F5F8FF] tabular-nums">
              {String(rounded).padStart(2, "0")}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
