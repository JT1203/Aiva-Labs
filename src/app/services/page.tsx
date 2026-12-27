import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title:
    "Website Development, AI Automation & Custom Web Application Services",
  description:
    "Explore AIVA Labs services: website development, web application development, AI & business automation, custom software, management portals, data analytics, and maintenance.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#F5F8FF]/12 bg-[#05070B] pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
              Capabilities
            </p>
            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F8FF] sm:text-6xl lg:text-7xl">
              Custom-built digital systems engineered around your goals
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Every project is architected around how your team actually works —
              zero bloated templates or unnecessary complexity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#05070B] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 divide-y divide-[#F5F8FF]/14 border-b border-[#F5F8FF]/14">
          {SERVICES.map((service) => (
            <div key={service.slug} className="py-12 lg:py-16">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-4xl font-bold leading-none text-[#00D9FF] tabular-nums sm:text-5xl">
                      {service.code}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#73829A]">
                      {service.shortTitle}
                    </span>
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F8FF] sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {service.overview}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#00D9FF] px-5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#05070B] transition-colors hover:bg-[#F5F8FF]"
                    >
                      Explore service
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 border-t border-[#F5F8FF]/12 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
                  <h3 className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#73829A]">
                    What we deliver
                  </h3>
                  <ul className="grid grid-cols-1 gap-x-6 gap-y-3 text-sm text-[#F5F8FF] sm:grid-cols-2">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-baseline gap-2.5">
                        <span className="text-[#00D9FF]" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
