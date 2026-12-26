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
    <section className="relative overflow-hidden border-t border-[#8998AE]/15 bg-[#05070B] py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#087FFF]/14 blur-[130px]"
      />
      <div className="relative mx-auto max-w-4xl px-6 text-center space-y-6">
        <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
          Next Step
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
          {headline}
        </h2>
        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#8998AE] sm:text-base">
          {description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href={primaryHref}
            data-cursor="interactive"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#087FFF] px-7 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase shadow-[0_0_28px_rgba(8,127,255,0.34)] transition-all hover:bg-[#1A8BFF]"
          >
            <span>{primaryLabel}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="interactive"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[#8998AE]/25 bg-[#0B1220]/80 px-7 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/55"
          >
            <MessageCircle className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
            <span>WhatsApp Chat</span>
          </a>
        </div>
      </div>
    </section>
  );
}
