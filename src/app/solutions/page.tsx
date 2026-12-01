import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DETAILED_SOLUTIONS, HOMEPAGE_INDUSTRIES } from "@/data/solutions";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "By Industry | Digital Systems by Business Type",
  description:
    "Explore digital solutions from AIVA Labs for restaurants, gyms, salons, flooring businesses, retail, healthcare, and general businesses.",
  alternates: {
    canonical: "/solutions",
  },
};

export default function SolutionsPage() {
  return (
    <>
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-[#1D4ED8]">
              By industry
            </p>
            <h1 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#1F1B16] sm:text-5xl">
              Systems shaped around how your business actually runs
            </h1>
            <p className="text-base leading-relaxed text-[#575046] sm:text-lg">
              Every industry has different daily bottlenecks. We build around
              your real workflow instead of forcing you into a generic template.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F4EE] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-6">
          {DETAILED_SOLUTIONS.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#1F1B16]/10 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgba(31,27,22,0.04)]"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-6 space-y-3">
                  <span className="font-mono text-xs text-[#787065] tabular-nums">
                    Solution {group.code}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1B16]">
                    {group.title}
                  </h2>
                  <p className="text-xs font-medium text-[#1D4ED8]">
                    {group.subtitle}
                  </p>
                  <p className="pt-1 text-sm sm:text-base leading-relaxed text-[#575046]">
                    {group.description}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-5 border-t border-[#1F1B16]/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <h3 className="text-xs font-medium text-[#787065]">
                    What we can include
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#1F1B16]">
                    {group.features.map((feature) => (
                      <li key={feature} className="flex items-baseline gap-2.5">
                        <span className="text-[#1D4ED8]" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1F1B16] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25]"
                    >
                      Ask about this setup
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/services/${group.recommendedServiceSlug}`}
                      className="text-sm text-[#575046] underline decoration-[#1F1B16]/25 underline-offset-4 hover:text-[#1F1B16]"
                    >
                      Related service
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-[#1F1B16]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#1D4ED8]">
              More industries
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1B16]">
              Other businesses we build for
            </h2>
          </div>

          <div className="grid gap-6 border-t border-[#1F1B16]/10 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {HOMEPAGE_INDUSTRIES.slice(5).map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#1F1B16]/10 bg-[#F7F4EE]/60 p-5 space-y-2"
              >
                <h3 className="font-display text-lg font-medium text-[#1F1B16]">
                  {item.industry}
                </h3>
                <p className="text-sm leading-relaxed text-[#575046]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
