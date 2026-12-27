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
        <span className="text-[#C6F135]">{highlight}</span>
        {parts.slice(1).join(highlight)}
      </>
    );
  };

  return (
    <Reveal
      className={`space-y-4 ${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <div
        className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
      >
        {index ? (
          <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#C6F135] tabular-nums">
            {index}
          </span>
        ) : null}
        <span className="h-px w-8 bg-[#F3F3EE]/25" aria-hidden="true" />
        <span className="font-mono text-[11px] tracking-[0.16em] text-[#9E9EA6] uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#F3F3EE] sm:text-5xl lg:text-[3.5rem]">
        {renderTitle()}
      </h2>

      {description ? (
        <p className="max-w-2xl text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
