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

export function CustomCursor() {
  const enabled = useSyncExternalStore(
    subscribeNoop,
    getCursorCapable,
    getServerSnapshot
  );
  const [hovering, setHovering] = useState(false);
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

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]'
      );
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[999] hidden lg:block transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-5 -mt-5 will-change-transform"
      >
        <div
          className={`h-10 w-10 rounded-full border transition-all duration-200 ${
            hovering
              ? "scale-125 border-[#00D9FF]/80 bg-[#087FFF]/10 shadow-[0_0_20px_rgba(0,217,255,0.28)]"
              : "scale-100 border-[#8998AE]/45 bg-transparent"
          } ${pressed ? "scale-90" : ""}`}
        />
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1 -mt-1 will-change-transform"
      >
        <div
          className={`h-2 w-2 rounded-full transition-colors duration-200 ${
            hovering ? "bg-[#00D9FF]" : "bg-[#F5F8FF]"
          }`}
        />
      </div>
    </div>
  );
}
