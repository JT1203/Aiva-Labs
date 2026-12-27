import type { Metadata } from "next";
import { PORTFOLIO_PROJECTS } from "@/data/work";
import { PortfolioPreviewFrame } from "@/components/PortfolioPreviewFrame";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Portfolio — Websites, Web Applications & Automation Systems",
  description:
    "Explore verified websites, QR ordering apps, role-based gym portals, and export catalogues built by AIVA Labs in Rajkot, Gujarat.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="bg-[#05070B] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
              Selected Projects
            </p>
            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F8FF] sm:text-6xl lg:text-7xl">
              Live launches and working prototypes
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Every project shown here was genuinely built by AIVA Labs.
              Prototype systems are clearly labeled alongside live hosted
              deployments.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#05070B] pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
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
