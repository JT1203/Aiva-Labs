"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { JOURNEY_STAGES } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

import { ProcessEnergyFallback } from "@/components/three/SceneFallbacks";
import { LazyMount } from "@/components/three/LazyMount";

const ProcessEnergyScene = dynamic(
  () => import("@/components/three/ProcessEnergyScene"),
  {
    ssr: false,
    loading: () => <ProcessEnergyFallback />,
  }
);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0.25);
  const [activeIndex, setActiveIndex] = useState(1);
  const [displayPercent, setDisplayPercent] = useState(25);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = Math.max(1, rect.height + vh * 0.4);
      const passed = vh * 0.85 - rect.top;
      const p = Math.max(0.05, Math.min(1, passed / total));

      progressRef.current = p;

      const nextStage = Math.min(
        JOURNEY_STAGES.length - 1,
        Math.floor(p * JOURNEY_STAGES.length)
      );
      const nextPct = Math.round(p * 100);

      setActiveIndex((prev) => (prev === nextStage ? prev : nextStage));
      setDisplayPercent((prev) =>
        Math.abs(prev - nextPct) >= 5 || nextPct === 100 || nextPct === 5
          ? nextPct
          : prev
      );
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSelectStage = (idx: number) => {
    const p = idx / (JOURNEY_STAGES.length - 1);
    progressRef.current = Math.max(0.05, p);
    setActiveIndex(idx);
    setDisplayPercent(Math.round(p * 100));
  };

  const conduitProgress = displayPercent / 100;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#8998AE]/12 bg-[#060A14] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-[420px] w-[420px] rounded-full bg-[#00D9FF]/8 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
        <SectionHeading
          index="05"
          eyebrow="How We Work · The Development Journey"
          title="From Idea To Intelligent Launch."
          highlight="Intelligent Launch."
          description="A transparent five-stage engineering workflow driven by clarity, speed and measurable reliability."
        />

        {/* 3D Glowing Energy Line Stage */}
        <div className="relative h-36 sm:h-48 w-full overflow-hidden rounded-3xl border border-[#8998AE]/15 bg-[#05070B]">
          <LazyMount fallback={<ProcessEnergyFallback />}>
            <ProcessEnergyScene progressRef={progressRef} />
          </LazyMount>
          <div className="pointer-events-none absolute inset-x-6 top-4 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-[#8998AE] uppercase">
            <span>Energy Conduit · Stage {JOURNEY_STAGES[activeIndex].step}</span>
            <span className="text-[#00D9FF] tabular-nums">
              {displayPercent}% Complete
            </span>
          </div>
        </div>

        {/* Five Connected Stages */}
        <div className="grid gap-4 md:grid-cols-5">
          {JOURNEY_STAGES.map((stage, idx) => {
            const reached = conduitProgress >= idx / (JOURNEY_STAGES.length - 1) - 0.08;
            const active = idx === activeIndex;

            return (
              <motion.button
                key={stage.step}
                type="button"
                onClick={() => handleSelectStage(idx)}
                data-cursor="interactive"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.07 }}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
                  active
                    ? "border-[#00D9FF]/60 bg-[#087FFF]/14 shadow-[0_0_28px_rgba(8,127,255,0.2)]"
                    : reached
                      ? "border-[#087FFF]/35 bg-[#0B1220]/75"
                      : "border-[#8998AE]/14 bg-[#0B1220]/40 hover:border-[#8998AE]/35"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active || reached ? "text-[#00D9FF]" : "text-[#8998AE]/65"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full transition-all ${
                        active
                          ? "bg-[#00D9FF] shadow-[0_0_12px_#00D9FF]"
                          : reached
                            ? "bg-[#087FFF]"
                            : "bg-[#8998AE]/30"
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-[0.04em] text-[#F5F8FF]">
                      {stage.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-[#8998AE] uppercase">
                      {stage.subtitle}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-[#8998AE]">
                    {stage.summary}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-[#8998AE]/12 pt-3 text-[11px] text-[#B8C6DC]">
                  {stage.details.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[#00D9FF]/80" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
