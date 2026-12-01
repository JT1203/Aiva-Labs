"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

const DELIVERY_STEPS = [
  {
    step: "01",
    phase: "24 hours",
    title: "Discovery & written scope",
    detail: "We map your workflow, agree on features, and send a fixed milestone quote.",
  },
  {
    step: "02",
    phase: "Weekly",
    title: "Live staging previews",
    detail: "You test real builds on a private link every week and give direct feedback.",
  },
  {
    step: "03",
    phase: "Pre-launch",
    title: "Speed, mobile & QA checks",
    detail: "Every form, WhatsApp trigger, mobile screen, and SEO tag is verified.",
  },
  {
    step: "04",
    phase: "Launch day",
    title: "Production launch & 100% handover",
    detail: "Deployed on your domain with SSL, team training, and full code ownership.",
  },
] as const;

const PRODUCTION_STANDARDS = [
  {
    label: "Architecture",
    value: "Next.js, TypeScript & clean APIs",
    note: "No slow page-builder bloat",
  },
  {
    label: "Mobile & Speed",
    value: "Mobile-first & fast Core Web Vitals",
    note: "Built for real 4G/5G phones",
  },
  {
    label: "Automation",
    value: "WhatsApp, email & sheet sync",
    note: "Zero manual copy-paste",
  },
  {
    label: "Ownership",
    value: "100% repo, database & domain",
    note: "Zero vendor lock-in",
  },
] as const;

export function HeroDeliveryPanel() {
  const [tab, setTab] = useState<"delivery" | "production">("delivery");

  return (
    <div className="rounded-2xl border border-[#1F1B16]/10 bg-white p-5 sm:p-6 shadow-[0_8px_24px_rgba(31,27,22,0.06)] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1F1B16]/10 pb-4">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8]">Studio execution</p>
          <p className="font-display text-base font-medium text-[#1F1B16]">
            How we build &amp; ship to production
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Delivery and production details"
          className="inline-flex rounded-lg border border-[#1F1B16]/10 bg-[#F7F4EE] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "delivery"}
            onClick={() => setTab("delivery")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 ${
              tab === "delivery"
                ? "bg-[#1F1B16] text-white"
                : "text-[#575046] hover:text-[#1F1B16]"
            }`}
          >
            How we deliver
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "production"}
            onClick={() => setTab("production")}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 ${
              tab === "production"
                ? "bg-[#1F1B16] text-white"
                : "text-[#575046] hover:text-[#1F1B16]"
            }`}
          >
            Production stack
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === "delivery" ? (
          <motion.div
            key="delivery"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            className="divide-y divide-[#1F1B16]/10"
          >
            {DELIVERY_STEPS.map((item) => (
              <div key={item.step} className="flex items-start gap-4 py-3.5 first:pt-0 last:pb-0">
                <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums pt-0.5">
                  {item.step}
                </span>
                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-sm font-medium text-[#1F1B16]">
                      {item.title}
                    </h2>
                    <span className="shrink-0 font-mono text-[11px] text-[#787065]">
                      {item.phase}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#575046]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="production"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: STUDIO_EASE }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {PRODUCTION_STANDARDS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#1F1B16]/10 bg-[#F7F4EE]/60 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[#787065]">
                    {item.label}
                  </span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#1D4ED8]" strokeWidth={2} aria-hidden="true" />
                </div>
                <p className="font-display text-sm font-medium text-[#1F1B16]">
                  {item.value}
                </p>
                <p className="text-xs text-[#575046]">{item.note}</p>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1B16]/10 pt-4 text-xs">
        <span className="text-[#575046]">
          Direct engineering with <span className="font-medium text-[#1F1B16]">Jeel Talsaniya</span>
        </span>
        <Link
          href="/about"
          className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] hover:underline"
        >
          How we work
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
