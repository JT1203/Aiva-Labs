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
      <section className="border-b border-[#8998AE]/15 bg-[#05070B] pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
              By Industry
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
              Systems shaped around how your business actually runs
            </h1>
            <p className="text-base leading-relaxed text-[#8998AE] sm:text-lg">
              Every industry has different daily bottlenecks. We build around
              your real workflow instead of forcing you into a generic template.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#060912] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-6">
          {DETAILED_SOLUTIONS.map((group) => (
            <div
              key={group.id}
              className="rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]/70 p-6 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-6 space-y-3">
                  <span className="font-mono text-xs text-[#00D9FF] tabular-nums">
                    Solution {group.code}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F8FF]">
                    {group.title}
                  </h2>
                  <p className="font-mono text-[11px] tracking-[0.1em] text-[#00D9FF]/85 uppercase">
                    {group.subtitle}
                  </p>
                  <p className="pt-1 text-sm sm:text-base leading-relaxed text-[#8998AE]">
                    {group.description}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-5 border-t border-[#8998AE]/15 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <h3 className="font-mono text-[11px] tracking-[0.16em] text-[#8998AE] uppercase">
                    What we can include
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#DCE6F5]">
                    {group.features.map((feature) => (
                      <li key={feature} className="flex items-baseline gap-2.5">
                        <span className="text-[#00D9FF]" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#087FFF] px-5 text-xs font-semibold tracking-[0.06em] text-[#F5F8FF] uppercase transition-colors hover:bg-[#1A8BFF]"
                    >
                      Ask about this setup
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/services/${group.recommendedServiceSlug}`}
                      className="text-xs font-mono tracking-[0.1em] text-[#8998AE] uppercase hover:text-[#00D9FF]"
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

      <section className="border-t border-[#8998AE]/15 bg-[#05070B] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
              More Industries
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F8FF]">
              Other businesses we build for
            </h2>
          </div>

          <div className="grid gap-6 border-t border-[#8998AE]/15 pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {HOMEPAGE_INDUSTRIES.slice(5).map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#8998AE]/15 bg-[#0B1220]/60 p-6 space-y-2"
              >
                <h3 className="font-display text-lg font-medium text-[#F5F8FF]">
                  {item.industry}
                </h3>
                <p className="text-sm leading-relaxed text-[#8998AE]">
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
