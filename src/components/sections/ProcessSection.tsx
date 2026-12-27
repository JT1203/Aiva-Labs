"use client";

import { useEffect, useRef, useState } from "react";
import { JOURNEY_STAGES } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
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
    setActiveIndex(idx);
    setDisplayPercent(Math.round(((idx + 1) / JOURNEY_STAGES.length) * 100));
  };

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative border-t border-[#F3F3EE]/12 bg-[#0E0E11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="05"
            eyebrow="How We Work · The Development Journey"
            title="From Idea To Intelligent Launch."
            highlight="Intelligent Launch."
            description="A transparent five-stage engineering workflow driven by clarity, speed and measurable reliability."
          />

          <div className="flex items-baseline gap-3 font-mono text-xs uppercase tracking-[0.14em]">
            <span className="text-[#7F7F87]">
              Stage {JOURNEY_STAGES[activeIndex].step}
            </span>
            <span className="text-[#C6F135] tabular-nums">
              {displayPercent}% Complete
            </span>
          </div>
        </div>

        {/* Flat razor-thin progress line (replaces 3D energy conduit) */}
        <div className="relative h-[2px] w-full bg-[#F3F3EE]/12" aria-hidden="true">
          <div
            className="h-full origin-left bg-[#C6F135] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `scaleX(${displayPercent / 100})` }}
          />
        </div>

        {/* Editorial five-stage grid with thin divider rules */}
        <div className="grid border-b border-[#F3F3EE]/12 md:grid-cols-5 md:divide-x md:divide-[#F3F3EE]/12">
          {JOURNEY_STAGES.map((stage, idx) => {
            const active = idx === activeIndex;

            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => handleSelectStage(idx)}
                className={`group flex flex-col justify-between gap-8 border-t border-[#F3F3EE]/12 p-6 text-left transition-[background-color,color] duration-150 md:border-t-0 ${
                  active
                    ? "bg-[#141418] text-[#F3F3EE]"
                    : "bg-transparent text-[#9E9EA6] hover:bg-[#141418]/60"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-display text-4xl font-bold leading-none tabular-nums transition-colors duration-150 ${
                        active ? "text-[#C6F135]" : "text-[#F3F3EE]/22"
                      }`}
                    >
                      {stage.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 ${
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
