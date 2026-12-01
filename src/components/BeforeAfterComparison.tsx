"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

const COMPARISON_ROWS = [
  {
    area: "Website & Enquiries",
    before: "Slow template site; visitors leave without messaging or calling.",
    after: "Fast mobile-first site with built-in quote tools and 1-tap WhatsApp leads.",
  },
  {
    area: "WhatsApp & Follow-ups",
    before: "Staff manually copy-paste leads into Excel and forget follow-ups.",
    after: "Every enquiry is logged automatically and gets an instant, accurate reply.",
  },
  {
    area: "Bookings, Billing & Stock",
    before: "Scattered spreadsheets, paper slips, and end-of-day reconciliation.",
    after: "One clean custom dashboard your staff can use from any phone or laptop.",
  },
  {
    area: "Ownership & Speed",
    before: "Locked into slow agencies or monthly per-seat SaaS fees you outgrow.",
    after: "100% of the code, domain, and data belongs to your business forever.",
  },
] as const;

export function BeforeAfterComparison() {
  const [mode, setMode] = useState<"after" | "before">("after");

  return (
    <div className="rounded-2xl border border-[#1F1B16]/10 bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(31,27,22,0.04)] space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1F1B16]/10 pb-6 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#1D4ED8]">Operational shift</p>
          <h3 className="font-display text-2xl font-medium text-[#1F1B16]">
            See what changes in your business
          </h3>
        </div>

        <div
          role="tablist"
          aria-label="Compare before and after AIVA Labs"
          className="inline-flex rounded-lg border border-[#1F1B16]/10 bg-[#F7F4EE] p-1 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            onClick={() => setMode("before")}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
              mode === "before"
                ? "bg-[#1F1B16] text-white"
                : "text-[#575046] hover:text-[#1F1B16]"
            }`}
          >
            Manual setup (Before)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "after"}
            onClick={() => setMode("after")}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
              mode === "after"
                ? "bg-[#1D4ED8] text-white"
                : "text-[#575046] hover:text-[#1F1B16]"
            }`}
          >
            With AIVA Labs (After)
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: STUDIO_EASE }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {COMPARISON_ROWS.map((row) => {
            const isAfter = mode === "after";
            return (
              <div
                key={row.area}
                className={`rounded-xl border p-5 space-y-2 transition-colors duration-150 ${
                  isAfter
                    ? "border-[#1D4ED8]/20 bg-[#F7F4EE]/60"
                    : "border-[#1F1B16]/10 bg-[#F7F4EE]/30"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#787065]">
                    {row.area}
                  </span>
                  {isAfter ? (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                  ) : (
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1F1B16]/10 text-[#575046]">
                      <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium leading-relaxed text-[#1F1B16]">
                  {isAfter ? row.after : row.before}
                </p>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
