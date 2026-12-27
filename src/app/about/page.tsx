import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About AIVA Labs | AI-Powered Digital Innovation Studio",
  description:
    "Learn about AIVA Labs and founder Jeel Talsaniya — building intelligent web platforms, custom software, and AI automation from Rajkot, Gujarat for businesses worldwide.",
  alternates: {
    canonical: "/about",
  },
};

const PRINCIPLES = [
  {
    code: "01",
    title: "Built properly, not patched together",
    detail:
      "We engineer clean, fast websites and software with Next.js and TypeScript instead of slow page-builder templates.",
    note: "Fast & reliable",
  },
  {
    code: "02",
    title: "Automation only where it saves real time",
    detail:
      "We add AI and automation where it removes repetitive work: lead routing, document processing, and connected workflows.",
    note: "Practical ROI",
  },
  {
    code: "03",
    title: "Clear price & plan before we start",
    detail:
      "You receive a written breakdown of architecture, timeline, and itemized cost before any build begins.",
    note: "Transparent",
  },
  {
    code: "04",
    title: "You own 100% of what we build",
    detail:
      "Your domain, hosting, database, and source code belong directly to your business when the project launches.",
    note: "Full ownership",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-[#F5F8FF]/12 bg-[#05070B] pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
              About AIVA Labs
            </p>
            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F8FF] sm:text-6xl lg:text-7xl">
              Software engineered to solve real work, not add complexity
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {SITE_CONFIG.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-[#F5F8FF]/12 pt-8 md:grid-cols-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Led by
              </span>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#F5F8FF]">
                {SITE_CONFIG.founder}
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Based in
              </span>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#F5F8FF]">
                Rajkot, Gujarat
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Serving
              </span>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#F5F8FF]">
                India, USA, UK
              </p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Ownership
              </span>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#00D9FF]">
                100% client-owned
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#F5F8FF]/12 bg-[#05070B] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
                Founder &amp; Lead Developer
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F8FF]">
                {SITE_CONFIG.founder}
              </h2>
              <p className="mt-1 text-sm text-[#94A3B8]">{SITE_CONFIG.location}</p>
            </div>

            <div className="divide-y divide-[#F5F8FF]/12 border-y border-[#F5F8FF]/12 text-sm">
              <div className="py-5 space-y-1.5">
                <p className="font-medium text-[#F5F8FF]">
                  Hands-on from start to finish
                </p>
                <p className="text-[#94A3B8]">
                  Every website, database, and automation flow is architected or
                  reviewed directly by {SITE_CONFIG.founder}.
                </p>
              </div>
              <div className="py-5 space-y-1.5">
                <p className="font-medium text-[#F5F8FF]">
                  Direct technical collaboration
                </p>
                <p className="text-[#94A3B8]">
                  You speak directly with the builder from initial discovery
                  through production launch.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-7 lg:border-l lg:border-[#F5F8FF]/12 lg:pl-12 space-y-6">
            <div className="flex items-center justify-between border-b border-[#F5F8FF]/12 pb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
              <span>A note from the founder</span>
              <span className="text-[#00D9FF] tabular-nums">01</span>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              <p>
                I started{" "}
                <span className="font-medium text-[#F5F8FF]">AIVA Labs</span>{" "}
                because business owners were stuck between two poor options:
                agencies charging high fees for slow templates, or flashy AI
                demos that break as soon as real customers use them.
              </p>
              <p>
                We run AIVA Labs from Rajkot as a focused, high-craft studio —
                engineering clear web platforms and practical intelligent tools
                for businesses across {SITE_CONFIG.markets.join(", ")}.
              </p>
              <blockquote className="border-l-2 border-[#00D9FF] pl-5 font-display text-xl font-medium text-[#F5F8FF] sm:text-2xl">
                If a tool does not save your team hours, elevate your brand, or
                bring in real customers, we will advise you not to build it.
              </blockquote>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#73829A]">
              {SITE_CONFIG.founder} &mdash; {SITE_CONFIG.location}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#05070B] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F5F8FF]/12 pb-8 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
                Our Standards
              </p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
                Four promises behind every project
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F8FF] transition-colors hover:text-[#00D9FF]"
            >
              See our work
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#F5F8FF]/12 border-b border-[#F5F8FF]/12">
            {PRINCIPLES.map((item) => (
              <div
                key={item.code}
                className="grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline"
              >
                <span className="font-display text-3xl font-bold text-[#00D9FF] tabular-nums lg:col-span-1">
                  {item.code}
                </span>
                <h3 className="font-display text-xl font-semibold text-[#F5F8FF] lg:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#94A3B8] lg:col-span-5">
                  {item.detail}
                </p>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#73829A] lg:col-span-2 lg:text-right">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
