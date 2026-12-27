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
    "bg-[#C6F135] text-[#0E0E11] border border-[#C6F135] hover:bg-[#F3F3EE] hover:border-[#F3F3EE] active:scale-[0.98]",
  secondary:
    "bg-transparent text-[#F3F3EE] border border-[#F3F3EE]/25 hover:bg-[#F3F3EE] hover:text-[#0E0E11] hover:border-[#F3F3EE] active:scale-[0.98]",
  ghost:
    "bg-transparent text-[#9E9EA6] border border-transparent hover:text-[#F3F3EE]",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-[11px] tracking-[0.12em]",
  md: "h-11 px-6 text-xs tracking-[0.12em]",
  lg: "h-12 px-7 text-xs tracking-[0.14em]",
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
      className={`inline-flex items-center justify-center gap-2 rounded-[2px] font-mono font-medium uppercase transition-[background-color,color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E11] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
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
  const classes = `inline-flex items-center justify-center gap-2 rounded-[2px] font-mono font-medium uppercase transition-[background-color,color,border-color,transform] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6F135] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E0E11] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {children}
    </Link>
  );
}
