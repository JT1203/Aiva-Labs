"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const subscribeNoop = () => () => {};
const getCursorCapable = () => {
  if (typeof window === "undefined") return false;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return !coarse && !reduced;
};
const getServerSnapshot = () => false;

type CursorMode = "default" | "link" | "view";

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeNoop,
    getCursorCapable,
    getServerSnapshot
  );
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let running = false;
    let lastMode: CursorMode = "default";
    let lastVisible = false;

    const loop = () => {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;
      ringX += dx * 0.18;
      ringY += dy * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafId = requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!lastVisible) {
        lastVisible = true;
        setVisible(true);
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      let nextMode: CursorMode = "default";
      if (target?.closest('[data-cursor="view"]')) {
        nextMode = "view";
      } else if (
        target?.closest(
          'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]'
        )
      ) {
        nextMode = "link";
      }

      if (nextMode !== lastMode) {
        lastMode = nextMode;
        setMode(nextMode);
      }
      startLoop();
    };

    const onLeave = () => {
      lastVisible = false;
      setVisible(false);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isView = mode === "view";
  const isLink = mode === "link";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[999] hidden lg:block transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Trailing ring / VIEW badge */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
        style={{ marginLeft: "-32px", marginTop: "-32px" }}
      >
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isView
              ? "scale-100 border-[#C6F135] bg-[#C6F135]"
              : isLink
                ? "scale-75 border-[#C6F135] bg-[#C6F135]/10"
                : "scale-50 border-[#F3F3EE]/50 bg-transparent"
          } ${pressed ? "scale-[0.42]" : ""}`}
        >
          <span
            className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0E0E11] transition-opacity duration-200 ${
              isView ? "opacity-100" : "opacity-0"
            }`}
          >
            VIEW
          </span>
        </div>
      </div>

      {/* Crisp small leading dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 will-change-transform"
        style={{ marginLeft: "-3px", marginTop: "-3px" }}
      >
        <div
          className={`h-1.5 w-1.5 rounded-full bg-[#C6F135] transition-opacity duration-150 ${
            isView ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>
    </div>
  );
}
