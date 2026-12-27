import { WHY_AIVA_PILLARS } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CountUp, Reveal } from "@/components/MotionPrimitives";

export function WhyAivaSection() {
  return (
    <section
      id="why-aiva"
      className="relative border-t border-[#F5F8FF]/10 bg-[#05070B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-14">
        <SectionHeading
          index="06"
          eyebrow="Why AIVA Labs"
          title="Engineered For Real Business Reliability."
          highlight="Real Business Reliability."
          description="No fabricated stats or vague agency promises — just six engineering principles guiding every website, portal, and automation we ship."
        />

        <div className="grid border-t border-[#F5F8FF]/12 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_AIVA_PILLARS.map((pillar, idx) => (
            <Reveal
              key={pillar.code}
              delay={idx * 0.05}
              className="flex flex-col justify-between gap-6 border-b border-[#F5F8FF]/10 py-8 sm:px-6 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
            >
              <div className="space-y-4">
                <span className="font-display text-3xl font-bold leading-none text-[#00D9FF] tabular-nums">
                  <CountUp value={idx + 1} pad={2} duration={650} />
                </span>
                <h3 className="font-display text-xl font-bold tracking-[-0.01em] text-[#F5F8FF]">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {pillar.description}
                </p>
              </div>
              <div className="h-px w-10 bg-[#087FFF]/60" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
