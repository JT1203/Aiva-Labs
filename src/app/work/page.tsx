import type { Metadata } from "next";
import { PORTFOLIO_PROJECTS } from "@/data/work";
import { PortfolioPreviewFrame } from "@/components/PortfolioPreviewFrame";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Our Work | Real Client Projects",
  description:
    "Explore real client work delivered by AIVA Labs, featuring Jeel Elegant Surfaces — a custom business website with interactive surface visualizer and cost estimator.",
  alternates: {
    canonical: "/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-[#1D4ED8]">Our work</p>
            <h1 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#1F1B16] sm:text-5xl">
              Real websites and tools running in production
            </h1>
            <p className="text-base leading-relaxed text-[#575046] sm:text-lg">
              Every project shown here is a real, live website or system built
              by AIVA Labs—you can inspect the views and visit the live site.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F4EE] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-16">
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
