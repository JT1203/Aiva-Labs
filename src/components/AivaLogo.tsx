import Image from "next/image";
import Link from "next/link";

interface AivaLogoProps {
  href?: string;
  showTagline?: boolean;
  className?: string;
}

export function AivaLogo({
  href = "/",
  showTagline = false,
  className = "",
}: AivaLogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src="/brand/logo.png"
        alt="AIVA Labs logo"
        width={28}
        height={28}
        unoptimized
        className="h-7 w-7 shrink-0 rounded-md object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-semibold tracking-[-0.02em] text-[#1F1B16]">
          AIVA Labs
        </span>
        {showTagline ? (
          <span className="mt-1 text-[11px] text-[#787065]">
            Build, automate, scale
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
      className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
    >
      {content}
    </Link>
  );
}
