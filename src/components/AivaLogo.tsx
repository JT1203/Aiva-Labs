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
  const imgSize = size === "lg" ? 40 : size === "sm" ? 28 : 34;

  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className="relative shrink-0 overflow-hidden rounded-full border border-[#00D9FF]/30 bg-[#05070B]"
        style={{ width: imgSize, height: imgSize }}
      >
        <Image
          src="/brand/logo-nav.webp"
          alt="AIVA Labs logo"
          width={imgSize}
          height={imgSize}
          unoptimized
          className="h-full w-full object-cover scale-[1.06]"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[0.12em] text-[#F5F8FF] uppercase">
          AIVA <span className="font-normal text-[#00D9FF]">Labs</span>
        </span>
        {showTagline ? (
          <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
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
      className="inline-flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#05070B]"
    >
      {content}
    </Link>
  );
}
