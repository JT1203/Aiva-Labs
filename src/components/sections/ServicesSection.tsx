"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_MODULES, type ServiceModule } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceModal } from "@/components/ui/ServiceModal";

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
            description="Every capability is engineered as a bespoke digital module — explore each system to see how we design, automate and scale modern businesses."
          />
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7F7F87] tabular-nums">
            0{SERVICE_MODULES.length} Core Disciplines
          </p>
        </div>

        {/* Clean editorial service list with oversized numbers, arrows & thin dividers */}
        <div className="border-t border-[#F3F3EE]/16">
          {SERVICE_MODULES.map((mod, idx) => {
            const isOpen = idx === activeIndex;

            return (
              <div
                key={mod.id}
                className="border-b border-[#F3F3EE]/12"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isOpen}
                  className={`group flex w-full flex-col gap-4 py-8 px-3 text-left transition-[background-color,color] duration-150 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:py-10 ${
                    isOpen
                      ? "bg-[#C6F135] text-[#0E0E11]"
                      : "bg-transparent text-[#F3F3EE] hover:bg-[#C6F135] hover:text-[#0E0E11]"
                  }`}
                >
                  <div className="flex items-baseline gap-6 sm:gap-10 lg:gap-14">
                    <span
                      className={`font-display text-4xl font-bold leading-none tabular-nums sm:text-6xl lg:text-7xl transition-colors duration-150 ${
                        isOpen
                          ? "text-[#0E0E11]"
                          : "text-[#F3F3EE]/25 group-hover:text-[#0E0E11]"
                      }`}
                    >
                      {mod.code}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.03em] sm:text-4xl lg:text-5xl">
                        {mod.title}
                      </h3>
                      <p
                        className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-150 ${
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
                    className={`h-7 w-7 shrink-0 transition-transform duration-150 sm:h-9 sm:w-9 ${
                      isOpen
                        ? "rotate-45 text-[#0E0E11]"
                        : "text-[#9E9EA6] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#0E0E11]"
                    }`}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="grid gap-8 bg-[#141418] px-6 py-8 sm:px-8 lg:grid-cols-12 lg:items-start lg:py-10"
                    >
                      <div className="lg:col-span-6 space-y-5 lg:pl-24">
                        <p className="text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
                          {mod.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-4 pt-1">
                          <button
                            type="button"
                            onClick={() => onEnquireService(mod.title)}
                            className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#C6F135] px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#0E0E11] transition-colors duration-150 hover:bg-[#F3F3EE]"
                          >
                            <span>Enquire About Module</span>
                            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setModalService(mod)}
                            className="inline-flex h-11 items-center gap-2 border-b border-[#F3F3EE]/35 px-1 font-mono text-xs uppercase tracking-[0.12em] text-[#F3F3EE] transition-colors duration-150 hover:border-[#C6F135] hover:text-[#C6F135]"
                          >
                            <span>View Technical Details</span>
                          </button>
                        </div>
                      </div>

                      <div className="lg:col-span-6 lg:border-l lg:border-[#F3F3EE]/12 lg:pl-10">
                        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7F7F87]">
                          Included Capabilities
                        </p>
                        <ul className="grid grid-cols-1 gap-y-2.5 gap-x-6 text-sm text-[#F3F3EE] sm:grid-cols-2">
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
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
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
