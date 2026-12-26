"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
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
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#05070B]/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#00D9FF]/30 bg-[#0B1220] p-6 sm:p-9 shadow-[0_32px_100px_rgba(0,0,0,0.85),0_0_60px_rgba(8,127,255,0.16)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close service details"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#8998AE]/25 bg-[#05070B]/70 text-[#8998AE] transition-colors hover:border-[#00D9FF]/60 hover:text-[#F5F8FF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="space-y-7 pr-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-3">
                  <span className="font-mono text-xs text-[#00D9FF] tabular-nums">
                    MODULE {service.code}
                  </span>
                  <span className="h-px w-6 bg-[#00D9FF]/50" />
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#8998AE] uppercase">
                    {service.accentLabel}
                  </span>
                </div>
                <h3
                  id="service-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F8FF]"
                >
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#8998AE]">
                  {service.extendedOverview}
                </p>
              </div>

              <div className="grid gap-6 border-t border-[#8998AE]/15 pt-6 sm:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-mono text-[11px] tracking-[0.16em] text-[#00D9FF] uppercase">
                    Core Deliverables
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#DCE6F5]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-[11px] tracking-[0.16em] text-[#00D9FF] uppercase">
                    Typical Applications
                  </h4>
                  <div className="space-y-3">
                    {service.useCases.map((uc) => (
                      <div
                        key={uc.title}
                        className="rounded-xl border border-[#8998AE]/12 bg-[#05070B]/60 p-3.5"
                      >
                        <p className="font-display text-sm font-medium text-[#F5F8FF]">
                          {uc.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#8998AE]">
                          {uc.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#8998AE]/15 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    onEnquire(service.title);
                    onClose();
                  }}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#087FFF] px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase shadow-[0_0_24px_rgba(8,127,255,0.35)] transition-colors hover:bg-[#1A8BFF]"
                >
                  <span>Enquire About This Service</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  href={`/services/${service.routeSlug}`}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#8998AE]/25 bg-[#05070B]/60 px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/55"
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
