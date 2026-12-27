"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_MODULES, type ServiceModule } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceModal } from "@/components/ui/ServiceModal";
import { CountUp, EDITORIAL_EASE, MagneticButton, Reveal } from "@/components/MotionPrimitives";
import { ServiceObjectFallback } from "@/components/three/SceneFallbacks";
import { LazyMount } from "@/components/three/LazyMount";
import { Button } from "@/components/ui/Button";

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

  return (
    <section
      id="services"
      className="relative border-t border-[#F3F3EE]/12 bg-[#0E0E11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="03"
            eyebrow="Our Services · Digital Technology Modules"
            title="Five Interactive Capability Systems."
            highlight="Capability Systems."
            description="Every capability is engineered as a bespoke digital module — explore each 3D system to see how we design, automate and scale modern businesses."
          />
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7F7F87] tabular-nums">
              <CountUp value={SERVICE_MODULES.length} pad={2} /> Core Disciplines
            </p>
          </Reveal>
        </div>

        {/* Clean editorial list with oversized numbers, arrows, 400ms lime inversion */}
        <div className="border-t border-[#F3F3EE]/16">
          {SERVICE_MODULES.map((mod, idx) => {
            const isOpen = idx === activeIndex;

            return (
              <Reveal key={mod.id} delay={idx * 0.04} className="border-b border-[#F3F3EE]/12">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isOpen}
                  className={`group flex w-full flex-col gap-4 px-3 py-8 text-left transition-[background-color,color,transform] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:py-10 hover:bg-[#C6F135] hover:text-[#0E0E11] ${
                    isOpen
                      ? "bg-[#C6F135] text-[#0E0E11]"
                      : "bg-transparent text-[#F3F3EE]"
                  }`}
                >
                  <div className="flex items-baseline gap-6 sm:gap-10 lg:gap-14 transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    <span
                      className={`font-display text-4xl font-bold leading-none tabular-nums transition-colors duration-[400ms] sm:text-6xl lg:text-7xl ${
                        isOpen
                          ? "text-[#0E0E11]"
                          : "text-[#F3F3EE]/25 group-hover:text-[#0E0E11]"
                      }`}
                    >
                      <CountUp value={idx + 1} pad={2} duration={650} />
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                        {mod.title}
                      </h3>
                      <p
                        className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-[400ms] ${
                          isOpen
                            ? "text-[#0E0E11]/75"
                            : "text-[#7F7F87] group-hover:text-[#0E0E11]/75"
                        }`}
                      >
                        {mod.accentLabel}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`h-7 w-7 shrink-0 transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-9 sm:w-9 ${
                      isOpen
                        ? "rotate-45 text-[#0E0E11]"
                        : "text-[#9E9EA6] group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:text-[#0E0E11]"
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                      className="grid gap-10 bg-[#141418] px-6 py-8 sm:px-8 lg:grid-cols-12 lg:items-center lg:py-10"
                    >
                      {/* Restored interactive 3D module sculpture (charcoal + lime restyle) */}
                      <div className="lg:col-span-5">
                        <button
                          type="button"
                          onClick={() => setModalService(mod)}
                          aria-label={`Inspect ${mod.title} details`}
                          data-cursor="view"
                          className="relative block h-[280px] w-full overflow-hidden border border-[#F3F3EE]/12 bg-[#0E0E11] sm:h-[320px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135]"
                        >
                          <LazyMount fallback={<ServiceObjectFallback />}>
                            <ServiceObjects variant={mod.variant} />
                          </LazyMount>
                          <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                            Move cursor to rotate
                          </span>
                        </button>
                      </div>

                      <div className="lg:col-span-7 space-y-6">
                        <p className="text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
                          {mod.description}
                        </p>

                        <div className="border-t border-[#F3F3EE]/12 pt-5">
                          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F7F87]">
                            Included Capabilities
                          </p>
                          <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#F3F3EE] sm:grid-cols-2">
                            {mod.highlights.map((item) => (
                              <li key={item} className="flex items-baseline gap-2.5">
                                <span className="text-[#C6F135]" aria-hidden="true">
                                  &mdash;
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-wrap items-center gap-5 pt-2">
                          <MagneticButton radius={40}>
                            <Button
                              type="button"
                              variant="primary"
                              size="md"
                              onClick={() => onEnquireService(mod.title)}
                            >
                              <span>Enquire About Module</span>
                              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                            </Button>
                          </MagneticButton>
                          <button
                            type="button"
                            onClick={() => setModalService(mod)}
                            className="inline-flex h-11 items-center gap-2 border-b border-[#F3F3EE]/35 px-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F3F3EE] transition-colors duration-300 hover:border-[#C6F135] hover:text-[#C6F135]"
                          >
                            <span>View Technical Details</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </Reveal>
            );
          })}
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
