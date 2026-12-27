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
      <section className="border-b border-[#F3F3EE]/12 bg-[#0E0E11] pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
              By Industry
            </p>
            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F3F3EE] sm:text-6xl lg:text-7xl">
              Systems shaped around how your business actually runs
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#9E9EA6] sm:text-lg">
              Every industry has different daily bottlenecks. We build around
              your real workflow instead of forcing you into a generic template.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0E0E11] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 divide-y divide-[#F3F3EE]/14 border-b border-[#F3F3EE]/14">
          {DETAILED_SOLUTIONS.map((group) => (
            <div key={group.id} className="py-12 lg:py-16">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-4xl font-bold leading-none text-[#C6F135] tabular-nums sm:text-5xl">
                      {group.code}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7F7F87]">
                      Solution
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F3F3EE] sm:text-4xl">
                    {group.title}
                  </h2>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C6F135]">
                    {group.subtitle}
                  </p>
                  <p className="pt-1 text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
                    {group.description}
                  </p>
                </div>

                <div className="lg:col-span-6 space-y-6 border-t border-[#F3F3EE]/12 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7F7F87]">
                    What we can include
                  </h3>
                  <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#F3F3EE] sm:grid-cols-2">
                    {group.features.map((feature) => (
                      <li key={feature} className="flex items-baseline gap-2.5">
                        <span className="text-[#C6F135]" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#C6F135] px-5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#0E0E11] transition-colors hover:bg-[#F3F3EE]"
                    >
                      Ask about this setup
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/services/${group.recommendedServiceSlug}`}
                      className="border-b border-[#F3F3EE]/30 pb-0.5 font-mono text-xs uppercase tracking-[0.12em] text-[#9E9EA6] hover:border-[#C6F135] hover:text-[#C6F135]"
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

      <section className="bg-[#0E0E11] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
              More Industries
            </p>
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F3F3EE]">
              Other businesses we build for
            </h2>
          </div>

          <div className="grid border-y border-[#F3F3EE]/12 sm:grid-cols-2 lg:grid-cols-3 sm:divide-x sm:divide-[#F3F3EE]/12">
            {HOMEPAGE_INDUSTRIES.slice(5).map((item) => (
              <div key={item.id} className="p-6 sm:p-8 space-y-2">
                <h3 className="font-display text-lg font-semibold text-[#F3F3EE]">
                  {item.industry}
                </h3>
                <p className="text-sm leading-relaxed text-[#9E9EA6]">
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
