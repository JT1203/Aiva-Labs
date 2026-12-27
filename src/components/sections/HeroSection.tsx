"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { NETWORK_HUBS, SITE_CONFIG, type NetworkHub } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import {
  EDITORIAL_EASE,
  MagneticButton,
  navigateWithWipe,
} from "@/components/MotionPrimitives";
import { EarthFallback } from "@/components/three/SceneFallbacks";

const EarthScene = dynamic(() => import("@/components/three/EarthScene"), {
  ssr: false,
  loading: () => <EarthFallback />,
});

const HEADLINE_WORDS: { text: string; accent?: boolean }[] = [
  { text: "BUILDING" },
  { text: "THE" },
  { text: "INTELLIGENCE", accent: true },
  { text: "BEHIND" },
  { text: "TOMORROW.", accent: true },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [selectedHub, setSelectedHub] = useState<NetworkHub | null>(null);
  const [hoveredHubId, setHoveredHubId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      scrollProgressRef.current = Math.max(
        0,
        Math.min(1, -rect.top / Math.max(1, rect.height))
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    };
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    navigateWithWipe(id);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#05070B]"
    >
      {/* Subtle technical grid & grain */}
      <div
        aria-hidden="true"
        className="bg-tech-grid pointer-events-none absolute inset-0 z-[1] opacity-60"
      />
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none absolute inset-0 z-[1] opacity-[0.03]"
      />

      {/* Interactive 3D Earth + floating geometries + cursor-reactive particles */}
      <div className="absolute inset-0 z-0 opacity-90">
        <EarthScene
          selectedHubId={selectedHub?.id ?? null}
          hoveredHubId={hoveredHubId}
          onSelectHub={(hub) => setSelectedHub(hub)}
          onHoverHub={(id) => setHoveredHubId(id)}
          scrollProgressRef={scrollProgressRef}
          mouseRef={mouseRef}
        />
      </div>

      {/* Left readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#05070B] via-[#05070B]/80 to-transparent lg:w-[68%]"
      />

      {/* Hero Content */}
      <div className="relative z-[3] mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-28 pb-12 lg:px-8">
        <div className="max-w-4xl space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.04, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]"
          >
            <span className="h-1.5 w-1.5 bg-[#00D9FF]" aria-hidden="true" />
            <span>AIVA Labs &middot; AI Technology Studio</span>
          </motion.div>

          <h1 className="font-display text-[2.75rem] font-bold leading-[0.95] tracking-[-0.04em] text-[#F5F8FF] uppercase sm:text-[4.5rem] lg:text-[5.5rem] xl:text-[6.25rem]">
            {HEADLINE_WORDS.map((word, idx) => (
              <span
                key={`${word.text}-${idx}`}
                className="inline-block overflow-hidden align-top mr-[0.2em] pb-[0.06em]"
              >
                <motion.span
                  initial={{ clipPath: "inset(100% 0% 0% 0%)", y: "28%", opacity: 0.01 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.72,
                    delay: 0.08 + idx * 0.08,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`inline-block will-change-transform ${
                    word.accent ? "text-[#00D9FF]" : "text-[#F5F8FF]"
                  }`}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5, ease: EDITORIAL_EASE }}
            className="max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            We transform ambitious ideas into intelligent digital experiences
            through AI, technology and automation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.62, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-5 pt-2"
          >
            <MagneticButton radius={40}>
              <ButtonLink
                href="/#contact"
                onClick={(e) => handleAnchorClick(e, "contact")}
                size="lg"
                variant="primary"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </ButtonLink>
            </MagneticButton>

            <a
              href="/#projects"
              onClick={(e) => handleAnchorClick(e, "projects")}
              className="group inline-flex h-12 items-center gap-2 border-b border-[#F5F8FF]/30 px-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F8FF] transition-colors duration-300 hover:border-[#00D9FF] hover:text-[#00D9FF]"
            >
              <span>Explore Our Work</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        {/* Selected Node Details */}
        <AnimatePresence>
          {selectedHub ? (
            <motion.aside
              key={selectedHub.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              aria-label={`${selectedHub.city} network node details`}
              className="mt-8 lg:mt-0 lg:fixed lg:bottom-8 lg:right-28 z-30 w-full max-w-xs border border-[#00D9FF]/30 bg-[#0B0F17] p-5"
            >
              <button
                type="button"
                onClick={() => setSelectedHub(null)}
                aria-label="Close node info"
                className="absolute right-3.5 top-3.5 p-1 text-[#94A3B8] hover:text-[#F5F8FF]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <div className="space-y-2 pr-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#00D9FF]">
                  {selectedHub.role}
                </span>
                <h2 className="font-display text-lg font-semibold text-[#F5F8FF]">
                  {selectedHub.city}, {selectedHub.country}
                </h2>
                <p className="text-xs leading-relaxed text-[#94A3B8]">
                  {selectedHub.focus}
                </p>
                <div className="flex items-center justify-between border-t border-[#F5F8FF]/10 pt-2.5 font-mono text-[10px] text-[#94A3B8] tabular-nums">
                  <span>{selectedHub.coordinates}</span>
                  <span>{selectedHub.timezone}</span>
                </div>
              </div>
            </motion.aside>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Bottom hairline bar with verified email & interactive globe nodes */}
      <div className="relative z-[3] border-t border-[#F5F8FF]/10 bg-[#05070B]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
            <span>HQ 22.30&deg; N, 70.80&deg; E &middot; Rajkot, India</span>
            {SITE_CONFIG.optionalEmail ? (
              <>
                <span className="hidden sm:inline text-[#F5F8FF]/20">|</span>
                <a
                  href={`mailto:${SITE_CONFIG.optionalEmail}`}
                  className="lowercase tracking-[0.04em] text-[#94A3B8] transition-colors duration-200 hover:text-[#00D9FF]"
                >
                  {SITE_CONFIG.optionalEmail}
                </a>
              </>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
              Node:
            </span>
            {NETWORK_HUBS.slice(0, 4).map((hub) => {
              const active = selectedHub?.id === hub.id;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => setSelectedHub(active ? null : hub)}
                  onMouseEnter={() => setHoveredHubId(hub.id)}
                  onMouseLeave={() => setHoveredHubId(null)}
                  className={`font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                    active
                      ? "text-[#00D9FF] underline underline-offset-4"
                      : "text-[#94A3B8] hover:text-[#F5F8FF]"
                  }`}
                >
                  {hub.city}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
