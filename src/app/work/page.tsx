import type { Metadata } from "next";
import { PORTFOLIO_PROJECTS } from "@/data/work";
import { PortfolioPreviewFrame } from "@/components/PortfolioPreviewFrame";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Selected Projects | Our Work",
  description:
    "Explore live websites, desktop software, and working prototype systems built by AIVA Labs — including Shyam Agencies, Jeel Elegant Surfaces, JES Business Manager, Bajrang Restaurant, and HydraFit Gym.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#8998AE]/15 bg-[#05070B] pt-32 pb-20 sm:pt-36 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-[#087FFF]/12 blur-[140px]"
        />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
              Selected Projects
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
              Live launches and working prototypes
            </h1>
            <p className="text-base leading-relaxed text-[#8998AE] sm:text-lg">
              Every project shown here was genuinely built by AIVA Labs.
              Prototype systems are clearly labeled alongside live hosted
              deployments.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#060912] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-12">
          {PORTFOLIO_PROJECTS.map((project, idx) => (
            <PortfolioPreviewFrame
              key={project.id}
              project={project}
              priority={idx === 0}
            />
          ))}
        </div>
      </section>

      <FinalCtaSection
        headline="Want something like this for your business?"
        primaryLabel="Start your project"
        primaryHref="/contact"
      />
    </>
  );
}
