"use client";

import { useEffect, useState } from "react";

const LETTERS = ["A", "I", "V", "A", " ", "L", "A", "B", "S"];

/**
 * Brief (<1s) brand preloader with staggered logo letters and GPU curtain lift.
 * Runs at most once per browser session and skips completely on reduced motion.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"idle" | "showing" | "lifting" | "done">(
    "idle"
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    try {
      if (window.sessionStorage.getItem("aiva_preloaded") === "1") {
        return;
      }
      window.sessionStorage.setItem("aiva_preloaded", "1");
    } catch {
      // Ignore storage errors in private browsing
    }

    const startId = requestAnimationFrame(() => setPhase("showing"));
    const liftId = window.setTimeout(() => setPhase("lifting"), 580);
    const doneId = window.setTimeout(() => setPhase("done"), 980);

    return () => {
      cancelAnimationFrame(startId);
      window.clearTimeout(liftId);
      window.clearTimeout(doneId);
    };
  }, []);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0E0E11] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
      style={{
        transform:
          phase === "lifting" ? "translate3d(0, -100%, 0)" : "translate3d(0, 0, 0)",
      }}
    >
      <div className="flex items-center gap-4 overflow-hidden">
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: phase === "showing" || phase === "lifting" ? 1 : 0,
            transform:
              phase === "showing" || phase === "lifting"
                ? "translate3d(0, 0, 0)"
                : "translate3d(0, 12px, 0)",
          }}
        >
          <path d="M14 2L26 26H20.2L14 13.2L7.8 26H2L14 2Z" fill="#F3F3EE" />
          <rect x="9.5" y="20" width="9" height="3.2" fill="#C6F135" />
        </svg>

        <div className="flex items-center font-display text-2xl font-bold tracking-[0.14em] text-[#F3F3EE] uppercase sm:text-3xl">
          {LETTERS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className={`inline-block overflow-hidden ${char === " " ? "w-3" : ""}`}
            >
              <span
                className={`inline-block transition-[transform,opacity] duration-[360ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  idx >= 5 ? "font-medium text-[#C6F135]" : ""
                }`}
                style={{
                  transitionDelay: `${idx * 35}ms`,
                  opacity: phase === "showing" || phase === "lifting" ? 1 : 0,
                  transform:
                    phase === "showing" || phase === "lifting"
                      ? "translate3d(0, 0, 0)"
                      : "translate3d(0, 105%, 0)",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
