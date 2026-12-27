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
  { ssr: false, loading: () => <ProcessEnergyFallback /> }
);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0.18);
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayPercent, setDisplayPercent] = useState(17);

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
      className="relative border-t border-[#F5F8FF]/10 bg-[#05070B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="07"
            eyebrow="Our Development Process"
            title="Six Disciplined Stages To Launch."
            highlight="Stages To Launch."
            description="A transparent engineering timeline from initial discovery through verification and production deployment."
          />

          <Reveal className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-[#73829A]">
              Stage {JOURNEY_STAGES[activeIndex].step} / 0{JOURNEY_STAGES.length}
            </span>
            <span className="text-[#00D9FF]">
              {JOURNEY_STAGES[activeIndex].title}
            </span>
          </Reveal>
        </div>

        <Scroll3DStage tilt={5} depthY={22}>
          <div className="relative h-36 w-full overflow-hidden border border-[#F5F8FF]/12 bg-[#0B0F17] sm:h-44">
            <LazyMount fallback={<ProcessEnergyFallback />}>
              <ProcessEnergyScene progressRef={progressRef} />
            </LazyMount>
            <div className="pointer-events-none absolute inset-x-6 top-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#73829A]">
              <span>Development Pipeline &middot; Stage {JOURNEY_STAGES[activeIndex].step}</span>
              <span className="text-[#00D9FF]">
                {JOURNEY_STAGES[activeIndex].title}
              </span>
            </div>
          </div>
        </Scroll3DStage>

        <div className="relative h-[2px] w-full bg-[#F5F8FF]/10" aria-hidden="true">
          <div
            className="h-full origin-left bg-[#00D9FF] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ transform: `scaleX(${displayPercent / 100})` }}
          />
        </div>

        {/* Six stages */}
        <div className="grid border-b border-[#F5F8FF]/12 sm:grid-cols-2 lg:grid-cols-6 lg:divide-x lg:divide-[#F5F8FF]/10">
          {JOURNEY_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;
            return (
              <Reveal key={stage.step} delay={idx * 0.05} y={24}>
                <button
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  className={`group flex h-full w-full flex-col justify-between gap-6 border-t border-[#F5F8FF]/10 p-5 text-left transition-[background-color,color] duration-300 lg:border-t-0 ${
                    active
                      ? "bg-[#0B0F17] text-[#F5F8FF]"
                      : "bg-transparent text-[#94A3B8] hover:bg-[#0B0F17]/60"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display text-3xl font-bold leading-none tabular-nums transition-colors duration-300 ${
                          active ? "text-[#00D9FF]" : "text-[#F5F8FF]/22"
                        }`}
                      >
                        <CountUp value={idx + 1} pad={2} duration={650} />
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${
                          active ? "bg-[#00D9FF]" : "bg-[#F5F8FF]/20"
                        }`}
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-[-0.01em] text-[#F5F8FF]">
                        {stage.title}
                      </h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#73829A]">
                        {stage.subtitle}
                      </p>
                    </div>
                    <p className="text-xs leading-relaxed text-[#94A3B8]">
                      {stage.summary}
                    </p>
                  </div>

                  <ul className="space-y-1.5 border-t border-[#F5F8FF]/10 pt-3 font-mono text-[10px] text-[#94A3B8]">
                    {stage.details.map((d) => (
                      <li key={d} className="flex items-baseline gap-2">
                        <span className="text-[#00D9FF]" aria-hidden="true">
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
