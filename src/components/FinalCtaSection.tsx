import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

interface FinalCtaSectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

export function FinalCtaSection({
  headline = "Ready to build something intelligent?",
  description = "Share your goals with AIVA Labs — we will map the right architecture, timeline and transparent estimate for your project.",
  primaryLabel = "Start a project",
  primaryHref = "/contact",
}: FinalCtaSectionProps) {
  return (
    <section className="relative border-t border-[#F5F8FF]/12 bg-[#05070B] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
              Next Step
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F8FF] sm:text-6xl">
              {headline}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {description}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap items-center gap-3 lg:justify-end">
            <Link
              href={primaryHref}
              className="inline-flex h-12 items-center gap-2 rounded-[2px] bg-[#00D9FF] px-7 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#05070B] transition-colors duration-150 hover:bg-[#F5F8FF]"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[2px] border border-[#F5F8FF]/25 px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F5F8FF] transition-colors duration-150 hover:bg-[#F5F8FF] hover:text-[#05070B]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
