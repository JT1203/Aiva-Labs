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
    <section className="relative border-t border-[#F3F3EE]/12 bg-[#0E0E11] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
              Next Step
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-[#F3F3EE] sm:text-6xl">
              {headline}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
              {description}
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-wrap items-center gap-3 lg:justify-end">
            <Link
              href={primaryHref}
              className="inline-flex h-12 items-center gap-2 rounded-[2px] bg-[#C6F135] px-7 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#0E0E11] transition-colors duration-150 hover:bg-[#F3F3EE]"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-[2px] border border-[#F3F3EE]/25 px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F3F3EE] transition-colors duration-150 hover:bg-[#F3F3EE] hover:text-[#0E0E11]"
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
