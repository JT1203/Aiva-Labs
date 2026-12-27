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
  const markSize = size === "lg" ? 32 : size === "sm" ? 22 : 26;

  const content = (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Flat architectural geometric A mark — zero glow, zero sparkle */}
        <path
          d="M14 2L26 26H20.2L14 13.2L7.8 26H2L14 2Z"
          fill="#F3F3EE"
        />
        <rect x="9.5" y="20" width="9" height="3.2" fill="#C6F135" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-[0.06em] text-[#F3F3EE] uppercase">
          AIVA <span className="font-medium text-[#9E9EA6]">Labs</span>
        </span>
        {showTagline ? (
          <span className="mt-1.5 font-mono text-[10px] tracking-[0.14em] text-[#7F7F87] uppercase">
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
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0E0E11]"
    >
      {content}
    </Link>
  );
}
