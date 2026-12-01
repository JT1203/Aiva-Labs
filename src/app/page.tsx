import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HeroReveal, Reveal } from "@/components/MotionPrimitives";
import { HeroDeliveryPanel } from "@/components/HeroDeliveryPanel";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { BeforeAfterComparison } from "@/components/BeforeAfterComparison";
import { EngagementModels } from "@/components/EngagementModels";
import { ProjectShowcaseSlider } from "@/components/ProjectShowcaseSlider";
import { IndustrySolutionsExplorer } from "@/components/IndustrySolutionsExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FinalCtaSection } from "@/components/FinalCtaSection";
import { getFeaturedProject } from "@/data/work";
import { HOME_FAQS, SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "AIVA Labs | Websites, Custom Software & Business Automation",
  description:
    "AIVA Labs turns outdated websites and manual spreadsheets into fast, self-running digital systems for businesses across India, the USA, and the UK.",
  alternates: {
    canonical: "/",
  },
};

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "20-minute discovery call",
    detail:
      "You tell us what is slowing your business down or what you want to launch. No technical jargon required.",
  },
  {
    step: "02",
    title: "Clear plan & fixed quote in 24h",
    detail:
      "We send a plain-English breakdown of what we will build, how long it takes, and the exact cost.",
  },
  {
    step: "03",
    title: "Weekly live previews",
    detail:
      "You see real progress on a private test link each week and give feedback before anything goes live.",
  },
  {
    step: "04",
    title: "Launch & 100% ownership",
    detail:
      "We launch on your domain, train your team, and hand over full ownership of the code and accounts.",
  },
] as const;

export default function HomePage() {
  const featuredProject = getFeaturedProject();

  return (
    <>
      {/* 1. HERO — OUTCOME-DRIVEN VALUE PROPOSITION + IMMEDIATE PROOF */}
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <HeroReveal delay={0.02}>
                <p className="text-xs font-medium text-[#1D4ED8]">
                  AIVA Labs &middot; Led by {SITE_CONFIG.founder}
                </p>
              </HeroReveal>

              <HeroReveal delay={0.06}>
                <h1 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.03em] text-[#1F1B16] sm:text-5xl lg:text-[3.25rem]">
                  Turn manual operations into software that runs your business
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.1}>
                <p className="max-w-xl text-base leading-relaxed text-[#575046] sm:text-lg">
                  We help ambitious businesses in India, the USA, and the UK
                  replace slow websites and scattered spreadsheets with custom
                  websites, WhatsApp automation, and internal tools you 100% own.
                </p>
              </HeroReveal>

              <HeroReveal delay={0.14}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1F1B16] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98]"
                  >
                    Book a discovery call
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <Link
                    href="#real-work"
                    className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#1F1B16]/15 bg-white px-6 text-sm font-medium text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35"
                  >
                    See live client work
                  </Link>
                </div>
              </HeroReveal>

              <HeroReveal delay={0.18}>
                <dl className="grid grid-cols-3 gap-4 border-t border-[#1F1B16]/10 pt-6 text-xs">
                  <div>
                    <dt className="text-[#787065]">Quotation</dt>
                    <dd className="mt-1 font-medium text-[#1F1B16]">Written in 24h</dd>
                  </div>
                  <div>
                    <dt className="text-[#787065]">Delivery</dt>
                    <dd className="mt-1 font-medium text-[#1F1B16]">Weekly live links</dd>
                  </div>
                  <div>
                    <dt className="text-[#787065]">Ownership</dt>
                    <dd className="mt-1 font-medium text-[#1F1B16]">100% IP &amp; code</dd>
                  </div>
                </dl>
              </HeroReveal>
            </div>

            {/* Right: How we deliver & production details */}
            <HeroReveal delay={0.12} className="lg:col-span-6">
              <HeroDeliveryPanel />
            </HeroReveal>
          </div>
        </div>
      </section>

      {/* 2. MARQUEE — SMOOTH CONTINUOUS CAPABILITIES STRIP */}
      <MarqueeStrip />

      {/* 3. BEFORE vs AFTER — INSTANT ROI CLARITY */}
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <BeforeAfterComparison />
          </Reveal>
        </div>
      </section>

      {/* 4. HOW WE ENGAGE — CLEAR TRACKS WITH TIMELINES */}
      <section className="border-b border-[#1F1B16]/10 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-medium text-[#1D4ED8]">Ways we work together</p>
              <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#1F1B16] sm:text-4xl">
                Clear scope and predictable timelines
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F1B16] hover:text-[#1D4ED8]"
            >
              Explore all 6 services
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>

          <EngagementModels />
        </div>
      </section>

      {/* 5. REAL WORK IN DETAIL — INTERACTIVE SLIDER */}
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-20 sm:py-24" id="real-work">
        <div className="mx-auto max-w-6xl px-6 space-y-10">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl space-y-2">
              <p className="text-xs font-medium text-[#1D4ED8]">Proof in production</p>
              <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#1F1B16] sm:text-4xl">
                Built, launched, and winning enquiries
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F1B16] hover:text-[#1D4ED8]"
            >
              View portfolio
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <ProjectShowcaseSlider project={featuredProject} />
          </Reveal>
        </div>
      </section>

      {/* 6. BY INDUSTRY — INTERACTIVE EXPLORER */}
      <section className="border-b border-[#1F1B16]/10 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-10">
          <Reveal className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#1D4ED8]">Built for your business type</p>
            <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#1F1B16] sm:text-4xl">
              Select your industry to see what we build
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <IndustrySolutionsExplorer />
          </Reveal>
        </div>
      </section>

      {/* 7. HOW WORKING WITH US WORKS — STEP BY STEP */}
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <Reveal className="max-w-xl space-y-2">
            <p className="text-xs font-medium text-[#1D4ED8]">Execution process</p>
            <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#1F1B16] sm:text-4xl">
              From first call to launch in four simple steps
            </h2>
          </Reveal>

          <div className="grid gap-8 border-t border-[#1F1B16]/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06} className="space-y-2.5">
                <span className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="font-display text-base font-medium text-[#1F1B16]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#575046]">
                  {item.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ — CLEAR ANSWERS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium text-[#1D4ED8]">Questions</p>
            <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#1F1B16]">
              Common questions answered
            </h2>
            <p className="text-sm leading-relaxed text-[#575046]">
              Clear answers on pricing, timelines, custom software, and support.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="lg:col-span-8">
            <FaqAccordion items={HOME_FAQS.slice(0, 5)} />
          </Reveal>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
