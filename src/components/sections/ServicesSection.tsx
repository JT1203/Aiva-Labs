"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_MODULES, type ServiceModule } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceModal } from "@/components/ui/ServiceModal";
import {
  CountUp,
  EDITORIAL_EASE,
  MagneticButton,
  Reveal,
} from "@/components/MotionPrimitives";
import { ServiceObjectFallback } from "@/components/three/SceneFallbacks";
import { LazyMount } from "@/components/three/LazyMount";
import { Button } from "@/components/ui/Button";

const ServiceObjects = dynamic(
  () => import("@/components/three/ServiceObjects"),
  { ssr: false, loading: () => <ServiceObjectFallback /> }
);

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

function ServiceTiltCard({
  mod,
  idx,
  active,
  onSelect,
  onExplore,
}: {
  mod: ServiceModule;
  idx: number;
  active: boolean;
  onSelect: () => void;
  onExplore: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  return (
    <Reveal delay={idx * 0.05}>
      <div
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        style={{ perspective: "1000px" }}
        className="h-full"
      >
        <div
          onClick={onSelect}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect();
            }
          }}
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            transition:
              tilt.rx === 0 && tilt.ry === 0
                ? "transform 420ms cubic-bezier(0.16, 1, 0.3, 1), border-color 280ms, background-color 280ms"
                : "transform 80ms linear, border-color 280ms, background-color 280ms",
            transformStyle: "preserve-3d",
          }}
          className={`group flex h-full cursor-pointer flex-col justify-between gap-6 border p-6 sm:p-7 will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
            active
              ? "border-[#00D9FF]/60 bg-[#0B0F17]"
              : "border-[#F5F8FF]/10 bg-[#070A10] hover:border-[#087FFF]/50 hover:bg-[#0B0F17]"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <span
                className={`font-display text-3xl font-bold leading-none tabular-nums transition-colors duration-300 ${
                  active ? "text-[#00D9FF]" : "text-[#F5F8FF]/25 group-hover:text-[#087FFF]"
                }`}
              >
                <CountUp value={idx + 1} pad={2} duration={650} />
              </span>
              <ArrowUpRight
                className={`h-5 w-5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  active
                    ? "rotate-45 text-[#00D9FF]"
                    : "text-[#73829A] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#00D9FF]"
                }`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            <div className="space-y-1.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                {mod.accentLabel}
              </p>
              <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#F5F8FF] sm:text-2xl">
                {mod.title}
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-[#94A3B8]">
              {mod.description}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#F5F8FF]/10 pt-4">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExplore();
              }}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#00D9FF] transition-colors hover:text-[#F5F8FF]"
            >
              Explore service &rarr;
            </button>
            <span
              className={`h-1.5 w-1.5 ${
                active ? "bg-[#00D9FF]" : "bg-[#F5F8FF]/15"
              }`}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalService, setModalService] = useState<ServiceModule | null>(null);
  const active = SERVICE_MODULES[activeIndex];

  return (
    <section
      id="services"
      className="relative border-t border-[#F5F8FF]/10 bg-[#05070B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Our Services"
            title="Six Core Capability Systems."
            highlight="Capability Systems."
            description="Every capability is engineered as a focused module — hover any card for 3D depth or inspect the live interactive 3D preview below."
          />
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#73829A] tabular-nums">
              <CountUp value={SERVICE_MODULES.length} pad={2} /> Specialized Services
            </p>
          </Reveal>
        </div>

        {/* 6 interactive 3D tilt cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_MODULES.map((mod, idx) => (
            <ServiceTiltCard
              key={mod.id}
              mod={mod}
              idx={idx}
              active={idx === activeIndex}
              onSelect={() => setActiveIndex(idx)}
              onExplore={() => setModalService(mod)}
            />
          ))}
        </div>

        {/* Active Module Interactive 3D Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="grid gap-10 border border-[#F5F8FF]/12 bg-[#0B0F17] p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10"
          >
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => setModalService(active)}
                aria-label={`Inspect ${active.title} details`}
                data-cursor="view"
                className="relative block h-[280px] w-full overflow-hidden border border-[#F5F8FF]/10 bg-[#05070B] sm:h-[320px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
              >
                <LazyMount fallback={<ServiceObjectFallback />}>
                  <ServiceObjects variant={active.variant} />
                </LazyMount>
                <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                  Move cursor to rotate
                </span>
              </button>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#00D9FF]">
                  Module {active.code} &middot; {active.accentLabel}
                </p>
                <h3 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F8FF] sm:text-4xl">
                  {active.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {active.extendedOverview}
              </p>

              <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-[#F5F8FF]/10 pt-5 text-sm text-[#F5F8FF] sm:grid-cols-2">
                {active.highlights.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="text-[#00D9FF]" aria-hidden="true">
                      &mdash;
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <MagneticButton radius={40}>
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => onEnquireService(active.title)}
                  >
                    <span>Enquire About Service</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Button>
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => setModalService(active)}
                  className="inline-flex h-11 items-center border-b border-[#F5F8FF]/30 px-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F8FF] transition-colors hover:border-[#00D9FF] hover:text-[#00D9FF]"
                >
                  View Technical Specs
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <ServiceModal
        service={modalService}
        onClose={() => setModalService(null)}
        onEnquire={onEnquireService}
      />
    </section>
  );
}
