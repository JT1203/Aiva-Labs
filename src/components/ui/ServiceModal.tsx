"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import type { ServiceModule } from "@/data/experience";

interface ServiceModalProps {
  service: ServiceModule | null;
  onClose: () => void;
  onEnquire: (serviceName: string) => void;
}

export function ServiceModal({
  service,
  onClose,
  onEnquire,
}: ServiceModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#05070B]/88 p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-[2px] border border-[#F5F8FF]/20 bg-[#0B0F17] p-6 sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#F5F8FF]/18 text-[#94A3B8] transition-colors hover:border-[#F5F8FF] hover:text-[#F5F8FF]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <div className="space-y-8 pr-8">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#00D9FF] tabular-nums">
                    MODULE {service.code}
                  </span>
                  <span className="h-px w-6 bg-[#F5F8FF]/20" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#94A3B8]">
                    {service.accentLabel}
                  </span>
                </div>
                <h3
                  id="service-modal-title"
                  className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F8FF] sm:text-4xl"
                >
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                  {service.extendedOverview}
                </p>
              </div>

              <div className="grid gap-8 border-t border-[#F5F8FF]/12 pt-6 sm:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#00D9FF]">
                    Core Deliverables
                  </h4>
                  <ul className="space-y-3 text-sm text-[#F5F8FF]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#00D9FF]">
                    Typical Applications
                  </h4>
                  <div className="divide-y divide-[#F5F8FF]/10 border-t border-[#F5F8FF]/10">
                    {service.useCases.map((uc) => (
                      <div key={uc.title} className="py-3.5">
                        <p className="font-display text-sm font-semibold text-[#F5F8FF]">
                          {uc.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                          {uc.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#F5F8FF]/12 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    onEnquire(service.title);
                    onClose();
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#00D9FF] px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#05070B] transition-colors hover:bg-[#F5F8FF]"
                >
                  <span>Enquire About This Service</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <Link
                  href={`/services/${service.routeSlug}`}
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-[#F5F8FF]/25 px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F5F8FF] transition-colors hover:bg-[#F5F8FF] hover:text-[#05070B]"
                >
                  Full Service Page
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
