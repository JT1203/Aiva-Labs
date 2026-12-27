import { ClipReveal, CountUp, Reveal } from "@/components/MotionPrimitives";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  const numericIndex = index ? Number.parseInt(index, 10) : NaN;

  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return title;
    }
    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="text-[#00D9FF]">{highlight}</span>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  return (
    <div
      className={`space-y-4 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <Reveal y={16} className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        {index ? (
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#00D9FF] tabular-nums">
            {Number.isFinite(numericIndex) ? (
              <CountUp value={numericIndex} pad={2} duration={650} />
            ) : (
              index
            )}
          </span>
        ) : null}
        <span className="h-px w-8 bg-[#087FFF]/70" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
          {eyebrow}
        </span>
      </Reveal>

      <ClipReveal delay={0.05}>
        <h2 className="font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl lg:text-[3.25rem]">
          {renderTitle()}
        </h2>
      </ClipReveal>

      {description ? (
        <Reveal delay={0.12} y={20}>
          <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
