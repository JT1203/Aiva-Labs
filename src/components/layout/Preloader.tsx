"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const LETTERS = ["A", "I", "V", "A", " ", "L", "A", "B", "S"];

/**
 * Brief (<1s) brand preloader with original logo, staggered letters, and curtain lift.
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
      if (window.sessionStorage.getItem("aiva_preloaded_v2") === "1") {
        return;
      }
      window.sessionStorage.setItem("aiva_preloaded_v2", "1");
    } catch {
      // Ignore storage errors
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
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#05070B] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
      style={{
        transform:
          phase === "lifting" ? "translate3d(0, -100%, 0)" : "translate3d(0, 0, 0)",
      }}
    >
      <div className="flex items-center gap-4 overflow-hidden">
        <span
          className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#00D9FF]/35 transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            opacity: phase === "showing" || phase === "lifting" ? 1 : 0,
            transform:
              phase === "showing" || phase === "lifting"
                ? "translate3d(0, 0, 0)"
                : "translate3d(0, 12px, 0)",
          }}
        >
          <Image
            src="/brand/logo-nav.webp"
            alt=""
            width={36}
            height={36}
            unoptimized
            className="h-full w-full object-cover scale-[1.06]"
          />
        </span>

        <div className="flex items-center font-display text-2xl font-bold tracking-[0.14em] text-[#F5F8FF] uppercase sm:text-3xl">
          {LETTERS.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className={`inline-block overflow-hidden ${char === " " ? "w-3" : ""}`}
            >
              <span
                className={`inline-block transition-[transform,opacity] duration-[360ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  idx >= 5 ? "font-medium text-[#00D9FF]" : ""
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
