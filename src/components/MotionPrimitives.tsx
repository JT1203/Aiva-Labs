"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 24,
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.65,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ClipReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.01 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.72,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[80] h-[2px] origin-left bg-[#C6F135]"
    />
  );
}

export function InteractiveCard({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Magnetic attraction wrapper: attracts within 40px radius of the element bounds.
 * Automatically disabled on touch/mobile and prefers-reduced-motion.
 */
export function MagneticButton({
  children,
  className = "",
  radius = 40,
  strength = 0.28,
}: {
  children: ReactNode;
  className?: string;
  radius?: number;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let rafId = 0;
    let active = false;

    const reset = () => {
      if (!active) return;
      active = false;
      el.style.transition = "transform 420ms cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = "translate3d(0px, 0px, 0)";
    };

    const onMove = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const expandedLeft = rect.left - radius;
        const expandedRight = rect.right + radius;
        const expandedTop = rect.top - radius;
        const expandedBottom = rect.bottom + radius;

        if (
          e.clientX >= expandedLeft &&
          e.clientX <= expandedRight &&
          e.clientY >= expandedTop &&
          e.clientY <= expandedBottom
        ) {
          active = true;
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          const tx = Math.max(-14, Math.min(14, dx * strength));
          const ty = Math.max(-10, Math.min(10, dy * strength));
          el.style.transition = "transform 90ms cubic-bezier(0.16, 1, 0.3, 1)";
          el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
        } else {
          reset();
        }
      });
    };

    const onLeave = () => reset();

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [radius, strength]);

  return (
    <div ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/**
 * Counts up a numeric value once when scrolled into view.
 */
export function CountUp({
  value,
  pad = 0,
  prefix = "",
  suffix = "",
  duration = 750,
  className = "",
}: {
  value: number;
  pad?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value);
      return;
    }

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // cubic-bezier-like exponential ease out
      const eased = 1 - Math.pow(1 - t, 3.2);
      const current = Math.round(value * eased);
      setDisplay(current);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    setDisplay(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration]);

  const formatted =
    pad > 0 ? String(display).padStart(pad, "0") : String(display);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/**
 * Subtle 3D perspective scroll-depth wrapper (GPU transform only).
 * Tilts cleanly into view as the user scrolls past.
 */
export function Scroll3DStage({
  children,
  className = "",
  tilt = 7,
  depthY = 32,
}: {
  children: ReactNode;
  className?: string;
  tilt?: number;
  depthY?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
  });

  const rotateX = useTransform(smooth, [0, 0.45, 1], [tilt, 0, -tilt * 0.45]);
  const y = useTransform(smooth, [0, 0.5, 1], [depthY, 0, -depthY * 0.65]);
  const scale = useTransform(smooth, [0, 0.42, 1], [0.96, 1, 0.985]);

  return (
    <div ref={ref} style={{ perspective: "1400px" }} className={className}>
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          transformStyle: "preserve-3d",
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Triggers the lime wipe transition between sections on anchor click.
 */
export function navigateWithWipe(targetId: string) {
  window.dispatchEvent(
    new CustomEvent("aiva:section-wipe", { detail: { targetId } })
  );
}
