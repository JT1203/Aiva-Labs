"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { NEURAL_CAPABILITIES, SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp, Reveal, Scroll3DStage } from "@/components/MotionPrimitives";
import { NeuralFallback } from "@/components/three/SceneFallbacks";
import { LazyMount } from "@/components/three/LazyMount";

const NeuralNetwork = dynamic(() => import("@/components/three/NeuralNetwork"), {
  ssr: false,
  loading: () => <NeuralFallback activeId="ai" />,
});

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0.5);
  const [activeId, setActiveId] = useState<string>(NEURAL_CAPABILITIES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
      scrollProgressRef.current = p;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const focusedCap =
    NEURAL_CAPABILITIES.find((c) => c.id === (hoveredId ?? activeId)) ??
    NEURAL_CAPABILITIES[0];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#0E0E11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Studio Introduction */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              index="02"
              eyebrow="About AIVA · Connected Intelligence"
              title="One Studio. Four Intelligent Disciplines."
              highlight="Four Intelligent Disciplines."
              description="Founded by Jeel Talsaniya in Rajkot, India, AIVA Labs operates as a connected intelligence studio — uniting AI, engineering, automation and design to ship dependable digital systems for businesses across India, the USA and the UK."
            />

            <Reveal delay={0.14}>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
                {SITE_CONFIG.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.18} className="border-t border-[#F3F3EE]/12 pt-6">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F3F3EE] transition-colors duration-300 hover:text-[#C6F135]"
              >
                <span>More About AIVA Labs</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          {/* Right: Restored Interactive 3D Neural Network with 3D scroll depth */}
          <Scroll3DStage tilt={6} depthY={28} className="lg:col-span-7">
            <div className="relative h-[380px] w-full overflow-hidden border border-[#F3F3EE]/14 bg-[#141418] sm:h-[460px] lg:h-[500px]">
              <LazyMount
                fallback={<NeuralFallback activeId={activeId} />}
                rootMargin="0px"
                threshold={0.15}
              >
                <NeuralNetwork
                  activeId={activeId}
                  hoveredId={hoveredId}
                  onSelect={(id) => setActiveId(id)}
                  onHover={(id) => setHoveredId(id)}
                  scrollProgressRef={scrollProgressRef}
                />
              </LazyMount>

              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-4 border-t border-[#F3F3EE]/12 bg-[#0E0E11]/90 p-4 sm:inset-x-6 sm:bottom-6">
                <div className="space-y-1 max-w-md">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#C6F135]">
                    Node {focusedCap.code} &middot; Active Core Link
                  </span>
                  <p className="font-display text-sm font-semibold text-[#F3F3EE] sm:text-base">
                    {focusedCap.title}
                  </p>
                </div>
                <div className="hidden sm:flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-[0.1em] text-[#9E9EA6]">
                  {focusedCap.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </Scroll3DStage>
        </div>

        {/* Bottom hairline 4-discipline interactive ledger */}
        <div className="grid border-y border-[#F3F3EE]/14 sm:grid-cols-2 lg:grid-cols-4 sm:divide-x sm:divide-[#F3F3EE]/12">
          {NEURAL_CAPABILITIES.map((cap, idx) => {
            const isSelected = activeId === cap.id;

            return (
              <Reveal key={cap.id} delay={idx * 0.06}>
                <button
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  onMouseEnter={() => setHoveredId(cap.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`flex h-full w-full flex-col justify-between gap-4 p-6 text-left transition-[background-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isSelected
                      ? "bg-[#141418] text-[#F3F3EE]"
                      : "bg-transparent text-[#9E9EA6] hover:bg-[#141418]/70 hover:text-[#F3F3EE]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display text-3xl font-bold leading-none transition-colors duration-300 ${
                          isSelected ? "text-[#C6F135]" : "text-[#F3F3EE]/25"
                        }`}
                      >
                        <CountUp value={idx + 1} pad={2} duration={650} />
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 transition-colors duration-300 ${
                          isSelected ? "bg-[#C6F135]" : "bg-[#F3F3EE]/20"
                        }`}
                      />
                    </div>
                    <h3 className="font-display text-base font-bold tracking-[-0.01em] text-[#F3F3EE]">
                      {cap.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#9E9EA6]">
                      {cap.description}
                    </p>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
