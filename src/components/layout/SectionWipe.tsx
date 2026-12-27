"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lime wipe transition between homepage sections triggered by anchor clicks.
 * Pure GPU transform (scaleY) — zero layout thrashing.
 */
export function SectionWipe() {
  const [stage, setStage] = useState<"idle" | "in" | "out">("idle");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const clearTimers = () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };

    const handleWipe = (e: Event) => {
      const targetId = (e as CustomEvent<{ targetId?: string }>).detail
        ?.targetId;
      if (!targetId) return;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const jumpToTarget = () => {
        const lenis = window.__lenis;
        if (lenis) {
          lenis.scrollTo(targetEl, { immediate: true });
        } else {
          targetEl.scrollIntoView({ behavior: "auto", block: "start" });
        }
        window.history.replaceState(null, "", `#${targetId}`);
      };

      if (reduced) {
        jumpToTarget();
        return;
      }

      clearTimers();
      setStage("in");

      const t1 = window.setTimeout(() => {
        jumpToTarget();
        setStage("out");
      }, 280);

      const t2 = window.setTimeout(() => {
        setStage("idle");
      }, 640);

      timersRef.current = [t1, t2];
    };

    window.addEventListener("aiva:section-wipe", handleWipe);
    return () => {
      window.removeEventListener("aiva:section-wipe", handleWipe);
      clearTimers();
    };
  }, []);

  if (stage === "idle") return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[150] bg-[#C6F135] will-change-transform ${
        stage === "in" ? "origin-bottom animate-wipe-in" : "origin-top animate-wipe-out"
      }`}
    />
  );
}
