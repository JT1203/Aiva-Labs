import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "What We Build | Website Development, AI Automation & Custom Software",
  description:
    "Explore AIVA Labs services: website development, AI and workflow automation, custom software, business management solutions, data analytics, and technical maintenance.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-[#1D4ED8]">What we build</p>
            <h1 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#1F1B16] sm:text-5xl">
              Clear, custom-built digital tools for your business
            </h1>
            <p className="text-base leading-relaxed text-[#575046] sm:text-lg">
              Every project is planned around how your team actually works—no
              bloated templates or features you don&apos;t need.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F4EE] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-6">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="rounded-2xl border border-[#1F1B16]/10 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_1px_2px_rgba(31,27,22,0.04)]"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5 space-y-4">
                  <span className="font-mono text-xs text-[#787065] tabular-nums">
                    {service.code} / {service.shortTitle}
                  </span>
                  <h2 className="font-display text-2xl font-medium text-[#1F1B16] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#575046]">
                    {service.overview}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1F1B16] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25]"
                    >
                      See what&apos;s included
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 border-t border-[#1F1B16]/10 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <h3 className="text-xs font-medium text-[#787065] mb-4">
                    What we deliver
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-[#1F1B16]">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="flex items-baseline gap-2.5">
                        <span className="text-[#1D4ED8]" aria-hidden="true">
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
