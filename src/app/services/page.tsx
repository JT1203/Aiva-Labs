import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Services | Website Development, AI Automation & Custom Software",
  description:
    "Explore AIVA Labs services: website development, AI and workflow automation, custom software, business management solutions, data analytics, and technical maintenance.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#8998AE]/15 bg-[#05070B] pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-1/4 h-[400px] w-[600px] rounded-full bg-[#087FFF]/12 blur-[140px]"
        />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
              Capabilities
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
              Custom-built digital systems engineered around your goals
            </h1>
            <p className="text-base leading-relaxed text-[#8998AE] sm:text-lg">
              Every project is architected around how your team actually works —
              zero bloated templates or unnecessary complexity.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#060912] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-6">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]/70 p-6 sm:p-8 lg:p-10 transition-colors hover:border-[#00D9FF]/35"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5 space-y-4">
                  <span className="font-mono text-xs text-[#00D9FF] tabular-nums">
                    {service.code} / {service.shortTitle}
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F8FF] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#8998AE]">
                    {service.overview}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-[#087FFF] px-5 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase transition-colors hover:bg-[#1A8BFF]"
                    >
                      Explore service
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 border-t border-[#8998AE]/15 pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <h3 className="font-mono text-[11px] tracking-[0.16em] text-[#8998AE] uppercase mb-4">
                    What we deliver
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#DCE6F5]">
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
