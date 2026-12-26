import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface SharedProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#087FFF] text-[#F5F8FF] border border-[#3FA3FF]/40 shadow-[0_0_28px_rgba(8,127,255,0.34)] hover:bg-[#1A8BFF] hover:shadow-[0_0_34px_rgba(0,217,255,0.45)] active:scale-[0.98]",
  secondary:
    "bg-[#0B1220]/70 text-[#F5F8FF] border border-[#8998AE]/25 backdrop-blur-md hover:border-[#00D9FF]/55 hover:bg-[#0B1220] active:scale-[0.98]",
  ghost:
    "bg-transparent text-[#8998AE] border border-transparent hover:text-[#F5F8FF] hover:bg-[#0B1220]/60",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-xs tracking-[0.06em]",
  md: "h-11 px-6 text-xs sm:text-[13px] tracking-[0.08em]",
  lg: "h-12 px-7 text-xs sm:text-sm tracking-[0.08em]",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: SharedProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      data-cursor="interactive"
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070B] disabled:opacity-55 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  onClick,
  children,
}: SharedProps & {
  href: string;
  external?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070B] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="interactive"
        onClick={onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} data-cursor="interactive" onClick={onClick} className={classes}>
      {children}
    </Link>
  );
}
