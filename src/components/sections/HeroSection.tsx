"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Globe2, X } from "lucide-react";
import { NETWORK_HUBS, type NetworkHub } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { EarthFallback } from "@/components/three/EarthScene";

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

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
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
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#05070B]"
    >
      {/* Interactive 3D Earth Backdrop */}
      <div className="absolute inset-0 z-0">
        <EarthScene
          selectedHubId={selectedHub?.id ?? null}
          hoveredHubId={hoveredHubId}
          onSelectHub={(hub) => setSelectedHub(hub)}
          onHoverHub={(id) => setHoveredHubId(id)}
          scrollProgressRef={scrollProgressRef}
          mouseRef={mouseRef}
        />
      </div>

      {/* Subtle directional readability vignette over left copy column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_18%_48%,rgba(5,7,11,0.88)_0%,rgba(5,7,11,0.52)_42%,rgba(5,7,11,0.08)_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-36 bg-gradient-to-t from-[#05070B] via-[#05070B]/55 to-transparent"
      />

      {/* Minimal Floating Digital Telemetry Labels */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-28 z-[2] hidden xl:flex items-center gap-2.5 rounded-full border border-[#00D9FF]/20 bg-[#05070B]/60 px-3.5 py-1.5 backdrop-blur-md"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF] shadow-[0_0_8px_#00D9FF]" />
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#DCE6F5] uppercase">
          GLOBAL NETWORK · HQ 22.30° N, 70.80° E
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-20 z-[2] hidden xl:flex flex-col items-end gap-1 font-mono text-[10px] tracking-[0.18em] text-[#8998AE]/85 uppercase"
      >
        <span>INDIA · USA · UK · REMOTE</span>
        <span className="text-[#00D9FF]/80">AI · ENGINEERING · AUTOMATION</span>
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-[3] mx-auto w-full max-w-7xl px-6 pt-28 pb-24 lg:px-8">
        <div className="max-w-2xl space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-3 rounded-full border border-[#00D9FF]/25 bg-[#0B1220]/70 px-4 py-1.5 backdrop-blur-md"
          >
            <Globe2 className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-[#DCE6F5] uppercase">
              AIVA Labs · Powered by Intelligence
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.035em] text-[#F5F8FF] uppercase sm:text-6xl lg:text-[4.35rem]"
          >
            We Build The{" "}
            <span className="text-gradient-electric">Future Of Digital.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            <p className="font-display text-lg font-medium tracking-[-0.01em] text-[#DCE6F5] sm:text-xl">
              Powered by Intelligence.
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-[#8998AE] sm:text-base">
              We combine artificial intelligence, modern engineering and creative
              technology to build smarter digital experiences for businesses.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <ButtonLink
              href="/#contact"
              onClick={(e) => scrollToSection(e, "contact")}
              size="lg"
              variant="primary"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href="/#projects"
              onClick={(e) => scrollToSection(e, "projects")}
              size="lg"
              variant="secondary"
            >
              <span>Explore Our Work</span>
            </ButtonLink>
          </motion.div>

          {/* Compact interactive hub chips */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-2 pt-4"
          >
            <span className="mr-1 font-mono text-[10px] tracking-[0.14em] text-[#8998AE]/80 uppercase">
              Click a node:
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
                  data-cursor="interactive"
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.1em] uppercase transition-colors ${
                    active
                      ? "border-[#00D9FF]/65 bg-[#087FFF]/25 text-[#F5F8FF]"
                      : "border-[#8998AE]/20 bg-[#0B1220]/55 text-[#8998AE] hover:border-[#00D9FF]/40 hover:text-[#F5F8FF]"
                  }`}
                >
                  {hub.city}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Selected Globe Node Information Panel */}
        <AnimatePresence>
          {selectedHub ? (
            <motion.aside
              key={selectedHub.id}
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`${selectedHub.city} network node details`}
              className="mt-8 lg:mt-0 lg:fixed lg:bottom-8 lg:right-24 xl:right-32 z-30 w-full max-w-xs rounded-2xl border border-[#00D9FF]/35 bg-[#0B1220]/88 p-5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                onClick={() => setSelectedHub(null)}
                aria-label="Close node info"
                className="absolute right-3.5 top-3.5 rounded-full p-1 text-[#8998AE] hover:text-[#F5F8FF]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <div className="space-y-2 pr-6">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#00D9FF] uppercase">
                  {selectedHub.role}
                </span>
                <h2 className="font-display text-lg font-semibold text-[#F5F8FF]">
                  {selectedHub.city}, {selectedHub.country}
                </h2>
                <p className="text-xs leading-relaxed text-[#8998AE]">
                  {selectedHub.focus}
                </p>
                <div className="flex items-center justify-between border-t border-[#8998AE]/15 pt-2.5 font-mono text-[10px] text-[#B8C6DC]">
                  <span>{selectedHub.coordinates}</span>
                  <span>{selectedHub.timezone}</span>
                </div>
              </div>
            </motion.aside>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Subtle Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => scrollToSection(e, "about")}
        aria-label="Scroll to About AIVA Labs"
        className="absolute bottom-7 left-1/2 z-[3] hidden -translate-x-1/2 flex-col items-center gap-2 text-[#8998AE] transition-colors hover:text-[#00D9FF] sm:flex"
      >
        <span className="font-mono text-[9px] tracking-[0.24em] uppercase">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4 text-[#00D9FF]/80" aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  );
}
