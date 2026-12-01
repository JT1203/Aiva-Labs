import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "About AIVA Labs | Founder-Led Digital Studio",
  description:
    "Learn about AIVA Labs and founder Jeel Talsaniya — building practical websites, custom software, and AI automation from Rajkot, Gujarat for businesses worldwide.",
  alternates: {
    canonical: "/about",
  },
};

const PRINCIPLES = [
  {
    code: "01",
    title: "Built properly, not patched together",
    detail:
      "We build clean, fast websites and software with Next.js and TypeScript instead of slow page-builder templates.",
    note: "Fast & reliable",
  },
  {
    code: "02",
    title: "Automation only where it saves real time",
    detail:
      "We add AI and automation where it removes repetitive work: WhatsApp lead routing, document search, and automatic billing/updates.",
    note: "Practical ROI",
  },
  {
    code: "03",
    title: "Clear price & plan before we start",
    detail:
      "You get a written breakdown of what we are building, the timeline, and the exact cost before any work begins.",
    note: "No surprises",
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
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-[#1D4ED8]">About AIVA Labs</p>
            <h1 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#1F1B16] sm:text-5xl">
              Software built to solve real work, not add complexity
            </h1>
            <p className="text-base leading-relaxed text-[#575046] sm:text-lg">
              AIVA Labs was started with one goal: give growing businesses fast
              websites, dependable custom software, and practical automation at
              an honest, transparent price.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-[#1F1B16]/10 pt-8 md:grid-cols-4">
            <div>
              <span className="text-xs text-[#787065]">Led by</span>
              <p className="mt-1 font-display text-base font-medium text-[#1F1B16]">
                {SITE_CONFIG.founder}
              </p>
            </div>
            <div>
              <span className="text-xs text-[#787065]">Based in</span>
              <p className="mt-1 font-display text-base font-medium text-[#1F1B16]">
                Rajkot, Gujarat
              </p>
            </div>
            <div>
              <span className="text-xs text-[#787065]">Serving</span>
              <p className="mt-1 font-display text-base font-medium text-[#1F1B16]">
                India, USA, UK
              </p>
            </div>
            <div>
              <span className="text-xs text-[#787065]">Ownership</span>
              <p className="mt-1 font-display text-base font-medium text-[#1F1B16]">
                100% client-owned
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24 border-b border-[#1F1B16]/10">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5 rounded-2xl border border-[#1F1B16]/10 bg-[#F7F4EE]/70 p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8]">
                Founder &amp; lead developer
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#1F1B16]">
                {SITE_CONFIG.founder}
              </h2>
              <p className="text-sm text-[#575046]">{SITE_CONFIG.location}</p>
            </div>

            <div className="divide-y divide-[#1F1B16]/10 border-t border-[#1F1B16]/10 text-sm">
              <div className="py-4 space-y-1">
                <p className="font-medium text-[#1F1B16]">
                  Hands-on from start to finish
                </p>
                <p className="text-[#575046]">
                  Every website, database, and automation flow is built or
                  reviewed directly by {SITE_CONFIG.founder}.
                </p>
              </div>
              <div className="pt-4 space-y-1">
                <p className="font-medium text-[#1F1B16]">
                  No middlemen or account managers
                </p>
                <p className="text-[#575046]">
                  You speak directly with the person building your project from
                  your first call through launch day.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.04} className="lg:col-span-7 rounded-2xl border border-[#1F1B16]/10 bg-[#F7F4EE]/70 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between text-xs text-[#787065] border-b border-[#1F1B16]/10 pb-4">
              <span>A note from the founder</span>
              <span className="font-mono">01</span>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#575046]">
              <p>
                I started{" "}
                <span className="font-medium text-[#1F1B16]">AIVA Labs</span>{" "}
                because business owners were stuck between two bad options: big
                agencies charging high fees for slow templates, or flashy AI
                demos that break as soon as real customers use them.
              </p>
              <p>
                We run AIVA Labs from Rajkot as a direct, hands-on studio—building
                clear websites and practical business tools for owners across{" "}
                {SITE_CONFIG.markets.join(", ")}.
              </p>
              <blockquote className="border-l-2 border-[#1D4ED8] pl-4 font-display text-lg text-[#1F1B16]">
                If a tool does not save your team hours, make your work easier,
                or bring in more customers, we will tell you not to build it.
              </blockquote>
            </div>

            <p className="text-xs text-[#787065]">
              {SITE_CONFIG.founder} &mdash; Rajkot, Gujarat
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#1F1B16]/10 pb-8 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#1D4ED8]">Our standards</p>
              <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#1F1B16]">
                Four promises behind every project
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F1B16] transition-colors duration-150 hover:text-[#1D4ED8]"
            >
              See our work
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#1F1B16]/10 border-b border-[#1F1B16]/10">
            {PRINCIPLES.map((item) => (
              <div
                key={item.code}
                className="grid gap-4 py-6 lg:grid-cols-12 lg:items-baseline"
              >
                <span className="font-mono text-xs text-[#787065] tabular-nums lg:col-span-1">
                  {item.code}
                </span>
                <h3 className="font-display text-lg font-medium text-[#1F1B16] lg:col-span-4">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#575046] lg:col-span-5">
                  {item.detail}
                </p>
                <span className="font-mono text-xs text-[#1D4ED8] lg:col-span-2 lg:text-right">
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
