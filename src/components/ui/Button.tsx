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
    "bg-[#087FFF] text-[#F5F8FF] border border-[#087FFF] hover:border-[#00D9FF] hover:text-[#05070B]",
  secondary:
    "bg-transparent text-[#F5F8FF] border border-[#F5F8FF]/22 hover:border-[#00D9FF] hover:text-[#05070B]",
  ghost:
    "bg-transparent text-[#94A3B8] border border-transparent hover:text-[#F5F8FF]",
};

const fillClasses: Record<Variant, string> = {
  primary: "bg-[#00D9FF]",
  secondary: "bg-[#F5F8FF]",
  ghost: "bg-transparent",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-[11px] tracking-[0.12em]",
  md: "h-11 px-6 text-xs tracking-[0.12em]",
  lg: "h-12 px-7 text-xs tracking-[0.14em]",
};

function RollingContent({ children }: { children: ReactNode }) {
  return (
    <span className="relative z-[2] block overflow-hidden leading-none">
      <span className="flex items-center justify-center gap-2 transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-full flex items-center justify-center gap-2 transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full"
      >
        {children}
      </span>
    </span>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: SharedProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-[3px] font-mono font-medium uppercase transition-[color,border-color,transform] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070B] disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[1] translate-y-[102%] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${fillClasses[variant]}`}
      />
      <RollingContent>{children}</RollingContent>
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
  const classes = `group relative inline-flex items-center justify-center overflow-hidden rounded-[3px] font-mono font-medium uppercase transition-[color,border-color,transform] duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070B] ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-[1] translate-y-[102%] transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 ${fillClasses[variant]}`}
      />
      <RollingContent>{children}</RollingContent>
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={classes}>
      {inner}
    </Link>
  );
}
