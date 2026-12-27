"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { NETWORK_HUBS, type NetworkHub } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { MagneticButton } from "@/components/MotionPrimitives";
import { EarthFallback } from "@/components/three/SceneFallbacks";

const EarthScene = dynamic(() => import("@/components/three/EarthScene"), {
  ssr: false,
  loading: () => <EarthFallback />,
});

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
      const progress = Math.max(
        0,
        Math.min(1, -rect.top / Math.max(1, rect.height))
      );
      scrollProgressRef.current = progress;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    mouseRef.current = { x: nx, y: ny };
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (el: HTMLElement) => void };
      }
    ).__lenis;
    if (lenis) lenis.scrollTo(el);
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0E0E11]"
    >
      {/* Subtle monochrome grain texture */}
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none absolute inset-0 z-[1] opacity-[0.045]"
      />

      {/* Quiet monochrome wireframe 3D Earth */}
      <div className="absolute inset-0 z-0 opacity-85">
        <EarthScene
          selectedHubId={selectedHub?.id ?? null}
          hoveredHubId={hoveredHubId}
          onSelectHub={(hub) => setSelectedHub(hub)}
          onHoverHub={(id) => setHoveredHubId(id)}
          scrollProgressRef={scrollProgressRef}
          mouseRef={mouseRef}
        />
      </div>

      {/* Subtle left-side scrim strictly for crisp typography contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0E0E11] via-[#0E0E11]/78 to-transparent lg:w-[68%]"
      />

      {/* Main editorial hero content */}
      <div className="relative z-[3] mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-28 pb-12 lg:px-8">
        <div className="max-w-4xl space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA6]"
          >
            <span className="h-1.5 w-1.5 bg-[#C6F135]" aria-hidden="true" />
            <span>AIVA Labs &middot; Powered by Intelligence</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[3.25rem] font-bold leading-[0.94] tracking-[-0.04em] text-[#F3F3EE] uppercase sm:text-[5rem] lg:text-[6.25rem] xl:text-[7rem]"
          >
            We Build The{" "}
            <span className="text-[#C6F135]">Future Of Digital.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg space-y-2"
          >
            <p className="font-display text-lg font-medium text-[#F3F3EE]">
              Powered by Intelligence.
            </p>
            <p className="text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
              We combine artificial intelligence, modern engineering and creative
              technology to build smarter digital experiences for businesses.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-6 pt-2"
          >
            <MagneticButton>
              <ButtonLink
                href="/#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                size="lg"
                variant="primary"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </ButtonLink>
            </MagneticButton>

            <a
              href="/#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              className="group inline-flex items-center gap-2 border-b border-[#F3F3EE]/30 pb-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F3F3EE] transition-colors duration-150 hover:border-[#C6F135] hover:text-[#C6F135]"
            >
              <span>Explore Our Work</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        {/* Selected Globe Node Information Panel */}
        <AnimatePresence>
          {selectedHub ? (
            <motion.aside
              key={selectedHub.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`${selectedHub.city} network node details`}
              className="mt-8 lg:mt-0 lg:fixed lg:bottom-8 lg:right-28 z-30 w-full max-w-xs border border-[#F3F3EE]/20 bg-[#141418] p-5"
            >
              <button
                type="button"
                onClick={() => setSelectedHub(null)}
                aria-label="Close node info"
                className="absolute right-3.5 top-3.5 p-1 text-[#9E9EA6] hover:text-[#F3F3EE]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <div className="space-y-2 pr-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6F135]">
                  {selectedHub.role}
                </span>
                <h2 className="font-display text-lg font-semibold text-[#F3F3EE]">
                  {selectedHub.city}, {selectedHub.country}
                </h2>
                <p className="text-xs leading-relaxed text-[#9E9EA6]">
                  {selectedHub.focus}
                </p>
                <div className="flex items-center justify-between border-t border-[#F3F3EE]/12 pt-2.5 font-mono text-[10px] text-[#9E9EA6] tabular-nums">
                  <span>{selectedHub.coordinates}</span>
                  <span>{selectedHub.timezone}</span>
                </div>
              </div>
            </motion.aside>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Bottom hairline telemetry & interactive globe node strip */}
      <div className="relative z-[3] border-t border-[#F3F3EE]/12 bg-[#0E0E11]/85">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
            <span>Global Network &middot; HQ 22.30&deg; N, 70.80&deg; E</span>
            <span className="hidden sm:inline text-[#F3F3EE]/20">|</span>
            <span className="hidden sm:inline">India &middot; USA &middot; UK &middot; Remote</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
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
                  className={`font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-150 ${
                    active
                      ? "text-[#C6F135] underline underline-offset-4"
                      : "text-[#9E9EA6] hover:text-[#F3F3EE]"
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
