"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { JOURNEY_STAGES } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp, Reveal, Scroll3DStage } from "@/components/MotionPrimitives";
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
  const progressRef = useRef(0.2);
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayPercent, setDisplayPercent] = useState(20);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = Math.max(1, rect.height + vh * 0.35);
      const passed = vh * 0.8 - rect.top;
      const p = Math.max(0.05, Math.min(1, passed / total));

      progressRef.current = p;

      const nextStage = Math.min(
        JOURNEY_STAGES.length - 1,
        Math.floor(p * JOURNEY_STAGES.length)
      );
      const nextPct = Math.round(p * 100);

      setActiveIndex((prev) => (prev === nextStage ? prev : nextStage));
      setDisplayPercent((prev) =>
        Math.abs(prev - nextPct) >= 4 || nextPct === 100 || nextPct === 5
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
    setDisplayPercent(Math.round(((idx + 1) / JOURNEY_STAGES.length) * 100));
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-t border-[#F3F3EE]/12 bg-[#0E0E11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="05"
            eyebrow="How We Work · The Development Journey"
            title="From Idea To Intelligent Launch."
            highlight="Intelligent Launch."
            description="A transparent five-stage engineering workflow driven by clarity, speed and measurable reliability."
          />

          <Reveal className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-[#7F7F87]">
              Stage {JOURNEY_STAGES[activeIndex].step}
            </span>
            <span className="text-[#C6F135] tabular-nums">
              {displayPercent}% Complete
            </span>
          </Reveal>
        </div>

        {/* Restored 3D Energy Conduit Stage with 3D scroll depth */}
        <Scroll3DStage tilt={5} depthY={22}>
          <div className="relative h-36 w-full overflow-hidden border border-[#F3F3EE]/12 bg-[#141418] sm:h-44">
            <LazyMount fallback={<ProcessEnergyFallback />}>
              <ProcessEnergyScene progressRef={progressRef} />
            </LazyMount>
            <div className="pointer-events-none absolute inset-x-6 top-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F7F87]">
              <span>Energy Conduit &middot; Stage {JOURNEY_STAGES[activeIndex].step}</span>
              <span className="text-[#C6F135] tabular-nums">
                {displayPercent}% Complete
              </span>
            </div>
          </div>
        </Scroll3DStage>

        {/* Flat razor-thin progress line */}
        <div className="relative h-[2px] w-full bg-[#F3F3EE]/12" aria-hidden="true">
          <div
            className="h-full origin-left bg-[#C6F135] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `scaleX(${displayPercent / 100})` }}
          />
        </div>

        {/* Editorial five-stage grid with thin divider rules */}
        <div className="grid border-b border-[#F3F3EE]/12 md:grid-cols-5 md:divide-x md:divide-[#F3F3EE]/12">
          {JOURNEY_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;

            return (
              <Reveal key={stage.step} delay={idx * 0.06} y={24}>
                <button
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  className={`group flex h-full w-full flex-col justify-between gap-8 border-t border-[#F3F3EE]/12 p-6 text-left transition-[background-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:border-t-0 ${
                    active
                      ? "bg-[#141418] text-[#F3F3EE]"
                      : "bg-transparent text-[#9E9EA6] hover:bg-[#141418]/60"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display text-4xl font-bold leading-none tabular-nums transition-colors duration-300 ${
                          active ? "text-[#C6F135]" : "text-[#F3F3EE]/22"
                        }`}
                      >
                        <CountUp value={idx + 1} pad={2} duration={650} />
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 transition-colors duration-300 ${
                          active ? "bg-[#C6F135]" : "bg-[#F3F3EE]/20"
                        }`}
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-[#F3F3EE]">
                        {stage.title}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                        {stage.subtitle}
                      </p>
                    </div>

                    <p className="text-xs leading-relaxed text-[#9E9EA6]">
                      {stage.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-[#F3F3EE]/12 pt-4 font-mono text-[11px] text-[#9E9EA6]">
                    {stage.details.map((d) => (
                      <li key={d} className="flex items-baseline gap-2">
                        <span className="text-[#C6F135]" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
