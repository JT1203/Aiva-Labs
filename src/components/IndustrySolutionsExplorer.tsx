"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HOMEPAGE_INDUSTRIES } from "@/data/solutions";

export function IndustrySolutionsExplorer() {
  const [selectedId, setSelectedId] = useState<string>(HOMEPAGE_INDUSTRIES[0].id);
  const active =
    HOMEPAGE_INDUSTRIES.find((item) => item.id === selectedId) ||
    HOMEPAGE_INDUSTRIES[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left directory list */}
      <div
        role="tablist"
        aria-label="Industries we serve"
        className="lg:col-span-5 divide-y divide-[#1F1B16]/10 border-y border-[#1F1B16]/10"
      >
        {HOMEPAGE_INDUSTRIES.map((item, idx) => {
          const selected = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`industry-panel-${item.id}`}
              id={`industry-tab-${item.id}`}
              onClick={() => setSelectedId(item.id)}
              className={`flex w-full items-center justify-between gap-4 px-2 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                selected
                  ? "bg-white text-[#1F1B16]"
                  : "text-[#575046] hover:text-[#1F1B16]"
              }`}
            >
              <span className="flex items-center gap-4 min-w-0">
                <span className="font-mono text-xs tabular-nums text-[#787065]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className={`text-sm truncate ${selected ? "font-medium" : "font-normal"}`}>
                  {item.industry}
                </span>
              </span>
              {selected ? (
                <span className="text-xs font-medium text-[#1D4ED8]" aria-hidden="true">
                  &rarr;
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Right clean specification sheet */}
      <div
        role="tabpanel"
        id={`industry-panel-${active.id}`}
        aria-labelledby={`industry-tab-${active.id}`}
        className="lg:col-span-7 rounded-2xl border border-[#1F1B16]/10 bg-white p-6 sm:p-8 space-y-6 shadow-[0_1px_2px_rgba(31,27,22,0.04)]"
      >
        <div className="space-y-2 border-b border-[#1F1B16]/10 pb-5">
          <p className="text-xs font-medium text-[#1D4ED8]">{active.industry}</p>
          <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1F1B16]">
            {active.headline}
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#575046]">
            {active.summary}
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium text-[#787065]">
            What you get in this setup
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#1F1B16]">
            {active.capabilities.map((cap) => (
              <li key={cap} className="flex items-baseline gap-2.5">
                <span className="text-[#1D4ED8]" aria-hidden="true">
                  &mdash;
                </span>
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1F1B16]/10 pt-5">
          <Link
            href="/solutions"
            className="text-sm text-[#575046] transition-colors duration-150 hover:text-[#1F1B16]"
          >
            See all industries &rarr;
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1F1B16] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98]"
          >
            Ask about this setup
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
