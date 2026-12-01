import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

interface FinalCtaSectionProps {
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
}

const GUARANTEES = [
  "Written scope & quote in 24h",
  "Weekly live preview links",
  "100% code & domain ownership",
  "30-day post-launch support",
] as const;

export function FinalCtaSection({
  headline = "Ready to replace manual work with software that runs itself?",
  description = "Tell us what your business needs in plain words. Jeel Talsaniya will review it personally and reply within 24 hours with a clear plan and timeline.",
  primaryLabel = "Book a 20-min discovery call",
  primaryHref = "/contact",
}: FinalCtaSectionProps) {
  return (
    <section className="w-full border-t border-[#1F1B16]/10 bg-[#F7F4EE] px-6 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl rounded-2xl border border-[#1F1B16]/10 bg-white p-8 sm:p-12 shadow-[0_4px_20px_rgba(31,27,22,0.05)] space-y-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl space-y-3">
            <p className="text-xs font-medium text-[#1D4ED8]">Start with clarity</p>
            <h2 className="font-display text-3xl font-medium tracking-[-0.025em] text-[#1F1B16] sm:text-4xl">
              {headline}
            </h2>
            <p className="text-base leading-relaxed text-[#575046]">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href={primaryHref}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1F1B16] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98]"
            >
              {primaryLabel}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-lg border border-[#1F1B16]/15 bg-[#F7F4EE] px-5 text-sm font-medium text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35"
            >
              WhatsApp ({SITE_CONFIG.phoneDisplay})
            </a>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-3 border-t border-[#1F1B16]/10 pt-6 text-xs font-medium text-[#1F1B16] sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-[#1D4ED8]" strokeWidth={2} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
