import Image from "next/image";
import Link from "next/link";

interface AivaLogoProps {
  href?: string;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AivaLogo({
  href = "/",
  showTagline = false,
  size = "md",
  className = "",
}: AivaLogoProps) {
  const imgSize = size === "lg" ? 42 : size === "sm" ? 28 : 34;

  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className="relative shrink-0 overflow-hidden rounded-full border border-[#00D9FF]/30 bg-[#05070B] shadow-[0_0_16px_rgba(8,127,255,0.28)]"
        style={{ width: imgSize, height: imgSize }}
      >
        <Image
          src="/brand/logo.png"
          alt="AIVA Labs logo"
          width={imgSize}
          height={imgSize}
          unoptimized
          priority
          className="h-full w-full object-cover scale-[1.06]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[0.14em] text-[#F5F8FF] uppercase">
          AIVA <span className="text-[#00D9FF] font-medium">Labs</span>
        </span>
        {showTagline ? (
          <span className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
            Intelligence. Innovation. Impact.
          </span>
        ) : null}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      aria-label="AIVA Labs Home"
      data-cursor="interactive"
      className="inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
    >
      {content}
    </Link>
  );
}
