import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InteractiveCard } from "@/components/MotionPrimitives";

const ENGAGEMENT_TRACKS = [
  {
    code: "Track 01",
    name: "Launch-Ready Website",
    timeline: "Typical delivery: 2–3 weeks",
    idealFor: "Businesses that need credibility, speed, and direct enquiries.",
    points: [
      "Custom mobile-first design (no slow templates)",
      "Product catalogue or interactive cost estimator",
      "WhatsApp deep-linking & SEO setup",
      "Hosted on your domain with full handover",
    ],
    ctaLabel: "Scope a website",
    href: "/contact?service=Website+Development",
    featured: false,
  },
  {
    code: "Track 02",
    name: "WhatsApp & AI Automation",
    timeline: "Typical delivery: 1–2 weeks",
    idealFor: "Teams losing hours to manual follow-ups and data entry.",
    points: [
      "Instant WhatsApp & form lead capture",
      "Google Sheets, email & CRM auto-sync",
      "Document-grounded AI assistant for FAQs",
      "Error alerts & reliable daily workflows",
    ],
    ctaLabel: "Automate my workflow",
    href: "/contact?service=AI+Automation",
    featured: true,
  },
  {
    code: "Track 03",
    name: "Custom Business Software",
    timeline: "Typical delivery: 4–8 weeks",
    idealFor: "Growing teams outgrowing Excel, paper slips, or generic apps.",
    points: [
      "Role-based staff, manager & client portals",
      "Custom booking, billing, or inventory logic",
      "Clear reporting & Power BI dashboards",
      "100% source code & database ownership",
    ],
    ctaLabel: "Plan custom software",
    href: "/contact?service=Business+Management+System",
    featured: false,
  },
] as const;

export function EngagementModels() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {ENGAGEMENT_TRACKS.map((track, idx) => (
        <InteractiveCard
          key={track.code}
          delay={idx * 0.06}
          className={`flex flex-col justify-between gap-8 rounded-2xl border p-6 sm:p-8 ${
            track.featured
              ? "border-[#1D4ED8]/35 bg-white shadow-[0_8px_24px_rgba(29,78,216,0.08)]"
              : "border-[#1F1B16]/10 bg-white shadow-[0_1px_2px_rgba(31,27,22,0.04)]"
          }`}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#787065] tabular-nums">
                {track.code}
              </span>
              <span className="rounded-md bg-[#F7F4EE] px-2.5 py-1 font-mono text-[11px] font-medium text-[#1D4ED8]">
                {track.timeline}
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-medium text-[#1F1B16]">
                {track.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#575046]">
                {track.idealFor}
              </p>
            </div>

            <ul className="space-y-2.5 border-t border-[#1F1B16]/10 pt-5 text-sm text-[#1F1B16]">
              {track.points.map((point) => (
                <li key={point} className="flex items-baseline gap-2.5">
                  <span className="text-[#1D4ED8]" aria-hidden="true">
                    &mdash;
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href={track.href}
            className={`inline-flex h-10 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors duration-150 active:scale-[0.98] ${
              track.featured
                ? "bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
                : "bg-[#1F1B16] text-white hover:bg-[#332D25]"
            }`}
          >
            {track.ctaLabel}
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </InteractiveCard>
      ))}
    </div>
  );
}
