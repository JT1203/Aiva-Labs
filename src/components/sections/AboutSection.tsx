"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { NEURAL_CAPABILITIES, SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { NeuralFallback } from "@/components/three/SceneFallbacks";
import { LazyMount } from "@/components/three/LazyMount";

const NeuralNetwork = dynamic(() => import("@/components/three/NeuralNetwork"), {
  ssr: false,
  loading: () => <NeuralFallback activeId="ai" />,
});

export function AboutSection() {
  const [activeId, setActiveId] = useState<string>(NEURAL_CAPABILITIES[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const focusedCap =
    NEURAL_CAPABILITIES.find((c) => c.id === (hoveredId ?? activeId)) ??
    NEURAL_CAPABILITIES[0];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-[#8998AE]/12 bg-[#05070B] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#087FFF]/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Studio Introduction & Capability Nodes List */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              index="02"
              eyebrow="About AIVA · Connected Intelligence"
              title="One Studio. Four Intelligent Disciplines."
              highlight="Four Intelligent Disciplines."
              description="Founded by Jeel Talsaniya in Rajkot, India, AIVA Labs operates as a connected intelligence studio — uniting AI, engineering, automation and design to ship dependable digital systems for businesses across India, the USA and the UK."
            />

            <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
              {SITE_CONFIG.tagline}
            </p>

            {/* Interactive 4 Capability Selector */}
            <div className="divide-y divide-[#8998AE]/14 border-y border-[#8998AE]/14">
              {NEURAL_CAPABILITIES.map((cap) => {
                const isSelected = activeId === cap.id;
                const isLit = isSelected || hoveredId === cap.id;

                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveId(cap.id)}
                    onMouseEnter={() => setHoveredId(cap.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    data-cursor="interactive"
                    className={`group flex w-full items-start gap-4 py-4 text-left transition-colors ${
                      isLit ? "text-[#F5F8FF]" : "text-[#8998AE] hover:text-[#F5F8FF]"
                    }`}
                  >
                    <span
                      className={`mt-1 font-mono text-xs tabular-nums transition-colors ${
                        isLit ? "text-[#00D9FF]" : "text-[#8998AE]/65"
                      }`}
                    >
                      {cap.code}
                    </span>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm sm:text-base font-semibold tracking-[0.04em]">
                          {cap.title}
                        </span>
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-all ${
                            isLit
                              ? "bg-[#00D9FF] shadow-[0_0_10px_#00D9FF] scale-125"
                              : "bg-[#8998AE]/30"
                          }`}
                        />
                      </div>
                      {isSelected ? (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-xs sm:text-sm leading-relaxed text-[#8998AE]"
                        >
                          {cap.description}
                        </motion.p>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                data-cursor="interactive"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#00D9FF] uppercase transition-colors hover:text-[#F5F8FF]"
              >
                <span>More About AIVA Labs</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Interactive 3D Neural Network Stage */}
          <div className="lg:col-span-7">
            <div className="relative h-[420px] sm:h-[520px] lg:h-[580px] w-full overflow-hidden rounded-3xl border border-[#8998AE]/18 bg-[#05070B] shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
              <LazyMount
                fallback={<NeuralFallback activeId={activeId} />}
                rootMargin="0px"
                threshold={0.2}
              >
                <NeuralNetwork
                  activeId={activeId}
                  hoveredId={hoveredId}
                  onSelect={(id) => setActiveId(id)}
                  onHover={(id) => setHoveredId(id)}
                />
              </LazyMount>

              {/* Subtle bottom overlay readout */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-[#8998AE]/15 bg-[#05070B]/78 p-4 backdrop-blur-md">
                <div className="space-y-1 max-w-md">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#00D9FF] uppercase">
                    Node {focusedCap.code} · Active Core Link
                  </span>
                  <p className="font-display text-sm sm:text-base font-semibold text-[#F5F8FF]">
                    {focusedCap.title}
                  </p>
                  <p className="text-xs leading-relaxed text-[#8998AE]">
                    {focusedCap.description}
                  </p>
                </div>
                <div className="hidden sm:flex flex-wrap gap-1.5">
                  {focusedCap.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#00D9FF]/25 bg-[#087FFF]/12 px-2.5 py-1 font-mono text-[10px] text-[#DCE6F5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
