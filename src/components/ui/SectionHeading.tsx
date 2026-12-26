import { Reveal } from "@/components/MotionPrimitives";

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

  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return title;
    }
    const parts = title.split(highlight);
    return (
      <>
        {parts[0]}
        <span className="text-gradient-electric">{highlight}</span>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  return (
    <Reveal
      className={`space-y-4 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        {index ? (
          <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#00D9FF] tabular-nums">
            {index}
          </span>
        ) : null}
        <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF]/80 to-transparent" />
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#8998AE] uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F8FF] sm:text-4xl lg:text-[2.75rem]">
        {renderTitle()}
      </h2>

      {description ? (
        <p className="text-sm leading-relaxed text-[#8998AE] sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
