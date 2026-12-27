"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PIPELINE_STAGES } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp, Scroll3DStage } from "@/components/MotionPrimitives";
import { PipelineFallback } from "@/components/three/SceneFallbacks";
import { LazyMount } from "@/components/three/LazyMount";

gsap.registerPlugin(ScrollTrigger);

const PipelineScene = dynamic(
  () => import("@/components/three/PipelineScene"),
  { ssr: false, loading: () => <PipelineFallback /> }
);

export function TechShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0.15);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 75%",
      end: "bottom 35%",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const idx = Math.min(
          PIPELINE_STAGES.length - 1,
          Math.floor(self.progress * PIPELINE_STAGES.length)
        );
        setActiveIndex((prev) => (prev === idx ? prev : idx));
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const handleSelectStage = (idx: number) => {
    setActiveIndex(idx);
    progressRef.current = (idx + 0.5) / PIPELINE_STAGES.length;
  };

  return (
    <section
      id="technology"
      ref={sectionRef}
      className="relative border-t border-[#F5F8FF]/10 bg-[#05070B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="3D Technology Showcase"
            title="Idea To Real-World Solution."
            highlight="Real-World Solution."
            description="Scroll through the pipeline to watch a concept evolve from seed idea into wireframes, modular engineering, connected intelligence, and a finished digital product."
          />
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#00D9FF] tabular-nums">
            Stage {PIPELINE_STAGES[activeIndex].step} &middot;{" "}
            {PIPELINE_STAGES[activeIndex].label}
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Interactive 3D Pipeline Stage driven by GSAP ScrollTrigger */}
          <Scroll3DStage tilt={6} depthY={26} className="lg:col-span-6">
            <div className="relative h-[380px] w-full overflow-hidden border border-[#F5F8FF]/12 bg-[#0B0F17] sm:h-[460px]">
              <LazyMount fallback={<PipelineFallback />}>
                <PipelineScene progressRef={progressRef} />
              </LazyMount>
              <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between border-t border-[#F5F8FF]/10 pt-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[#94A3B8]">
                  3D Transformation Pipeline
                </span>
                <span className="text-[#00D9FF]">
                  {PIPELINE_STAGES[activeIndex].label}
                </span>
              </div>
            </div>
          </Scroll3DStage>

          {/* 5 Pipeline Stages */}
          <div className="lg:col-span-6 divide-y divide-[#F5F8FF]/10 border-y border-[#F5F8FF]/12">
            {PIPELINE_STAGES.map((stage, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  className={`flex w-full items-start gap-5 px-4 py-5 text-left transition-[background-color,color] duration-300 sm:px-6 ${
                    active
                      ? "bg-[#0B0F17] text-[#F5F8FF]"
                      : "bg-transparent text-[#94A3B8] hover:bg-[#0B0F17]/60 hover:text-[#F5F8FF]"
                  }`}
                >
                  <span
                    className={`font-display text-2xl font-bold leading-none tabular-nums pt-0.5 ${
                      active ? "text-[#00D9FF]" : "text-[#F5F8FF]/25"
                    }`}
                  >
                    <CountUp value={idx + 1} pad={2} duration={600} />
                  </span>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
                        {stage.label}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 ${
                          active ? "bg-[#00D9FF]" : "bg-[#F5F8FF]/20"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#F5F8FF]">
                      {stage.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
