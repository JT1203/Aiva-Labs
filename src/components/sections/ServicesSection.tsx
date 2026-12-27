"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SERVICE_MODULES, type ServiceModule } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceModal } from "@/components/ui/ServiceModal";
import { ServiceObjectFallback } from "@/components/three/SceneFallbacks";
import { LazyMount } from "@/components/three/LazyMount";

const ServiceObjects = dynamic(
  () => import("@/components/three/ServiceObjects"),
  {
    ssr: false,
    loading: () => <ServiceObjectFallback />,
  }
);

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalService, setModalService] = useState<ServiceModule | null>(null);

  const active = SERVICE_MODULES[activeIndex];
  const prev = () =>
    setActiveIndex(
      (i) => (i - 1 + SERVICE_MODULES.length) % SERVICE_MODULES.length
    );
  const next = () =>
    setActiveIndex((i) => (i + 1) % SERVICE_MODULES.length);

  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-[#8998AE]/12 bg-[#060912] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cosmic-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[#00D9FF]/8 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Our Services · Digital Technology Modules"
            title="Five Interactive Capability Systems."
            highlight="Capability Systems."
            description="Every capability is engineered as a bespoke digital module — explore each 3D system to see how we design, automate and scale modern businesses."
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous service module"
              data-cursor="interactive"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#8998AE]/25 bg-[#0B1220]/70 text-[#F5F8FF] transition-colors hover:border-[#00D9FF]/60 hover:text-[#00D9FF]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs text-[#8998AE] tabular-nums">
              {active.code} / 0{SERVICE_MODULES.length}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label="Next service module"
              data-cursor="interactive"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#8998AE]/25 bg-[#0B1220]/70 text-[#F5F8FF] transition-colors hover:border-[#00D9FF]/60 hover:text-[#00D9FF]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Module Selector Tabs */}
        <div
          role="tablist"
          aria-label="Service technology modules"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
        >
          {SERVICE_MODULES.map((mod, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveIndex(idx)}
                data-cursor="interactive"
                className={`group relative rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
                  selected
                    ? "border-[#00D9FF]/55 bg-[#087FFF]/15 text-[#F5F8FF] shadow-[0_0_24px_rgba(8,127,255,0.18)]"
                    : "border-[#8998AE]/15 bg-[#0B1220]/45 text-[#8998AE] hover:border-[#8998AE]/35 hover:text-[#F5F8FF]"
                }`}
              >
                <span
                  className={`font-mono text-[10px] tabular-nums ${
                    selected ? "text-[#00D9FF]" : "text-[#8998AE]/65"
                  }`}
                >
                  {mod.code}
                </span>
                <p className="mt-1 font-display text-sm font-medium leading-snug">
                  {mod.shortTitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Interactive 3D Stage */}
        <div className="grid gap-10 rounded-3xl border border-[#8998AE]/18 bg-[#05070B]/85 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.72)]">
          {/* 3D Object Viewport */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setModalService(active)}
              aria-label={`Inspect ${active.title} details`}
              data-cursor="interactive"
              className="group relative block h-[320px] sm:h-[400px] lg:h-[440px] w-full overflow-hidden rounded-2xl border border-[#00D9FF]/20 bg-[#060A14] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
            >
              <LazyMount fallback={<ServiceObjectFallback />}>
                <ServiceObjects variant={active.variant} />
              </LazyMount>
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                <span>Move cursor to rotate · Click for specs</span>
                <span className="text-[#00D9FF] group-hover:translate-x-0.5 transition-transform">
                  Inspect →
                </span>
              </div>
            </button>
          </div>

          {/* Editorial Description */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#00D9FF]/25 bg-[#087FFF]/10 px-3.5 py-1">
                  <Sparkles className="h-3 w-3 text-[#00D9FF]" aria-hidden="true" />
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#00D9FF] uppercase">
                    Module {active.code} · {active.accentLabel}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#F5F8FF]">
                  {active.title}
                </h3>

                <p className="text-sm sm:text-base leading-relaxed text-[#8998AE]">
                  {active.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[#8998AE]/14 pt-5 text-sm text-[#DCE6F5]">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => onEnquireService(active.title)}
                    data-cursor="interactive"
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-[#087FFF] px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase shadow-[0_0_24px_rgba(8,127,255,0.34)] transition-all hover:bg-[#1A8BFF]"
                  >
                    <span>Enquire About Module</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalService(active)}
                    data-cursor="interactive"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[#8998AE]/25 bg-[#0B1220]/70 px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/55"
                  >
                    <span>View Technical Details</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ServiceModal
        service={modalService}
        onClose={() => setModalService(null)}
        onEnquire={onEnquireService}
      />
    </section>
  );
}
