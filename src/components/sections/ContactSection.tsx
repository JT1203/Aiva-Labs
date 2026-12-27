"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { ContactForm } from "@/components/ui/ContactForm";
import { PortalFallback } from "@/components/three/SceneFallbacks";
import { LazyMount } from "@/components/three/LazyMount";

const PortalScene = dynamic(() => import("@/components/three/PortalScene"), {
  ssr: false,
  loading: () => <PortalFallback />,
});

interface ContactSectionProps {
  selectedService?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#8998AE]/12 bg-[#05070B] py-24 sm:py-32"
    >
      {/* Background 3D Digital Portal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-75"
      >
        <div className="h-full w-full lg:-translate-x-[18%] lg:scale-110">
          <LazyMount fallback={<PortalFallback />}>
            <PortalScene />
          </LazyMount>
        </div>
      </div>

      {/* Subtle directional vignette ensuring crisp form legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_75%_50%,rgba(5,7,11,0.86)_0%,rgba(5,7,11,0.58)_55%,rgba(5,7,11,0.78)_100%)]"
      />

      <div className="relative z-[2] mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Closing Vision & Verified Contact Options */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3">
                <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#00D9FF]">
                  06
                </span>
                <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF]/80 to-transparent" />
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#8998AE] uppercase">
                  The Digital Portal
                </span>
              </div>

              <h2 className="font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] text-[#F5F8FF] uppercase sm:text-5xl">
                Your Next Big Idea{" "}
                <span className="text-gradient-electric">Starts Here.</span>
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#B8C6DC]">
                Have an idea, a business challenge or a digital vision?
                Let&apos;s turn it into something extraordinary.
              </p>
            </div>

            {/* Verified Contact Methods */}
            <div className="space-y-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="interactive"
                className="group flex items-center justify-between rounded-2xl border border-[#00D9FF]/30 bg-[#0B1220]/75 p-4 backdrop-blur-md transition-colors hover:border-[#00D9FF]/70 hover:bg-[#087FFF]/15"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#087FFF]/20 text-[#00D9FF]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                      WhatsApp Enquiry
                    </p>
                    <p className="font-display text-sm font-medium text-[#F5F8FF]">
                      Chat directly with {SITE_CONFIG.founder}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#00D9FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                data-cursor="interactive"
                className="flex items-center gap-3.5 rounded-2xl border border-[#8998AE]/15 bg-[#0B1220]/70 p-4 backdrop-blur-md transition-colors hover:border-[#8998AE]/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1220] text-[#087FFF] border border-[#8998AE]/15">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                    Project Consultation Call
                  </p>
                  <p className="font-mono text-sm font-medium text-[#F5F8FF] tabular-nums">
                    {SITE_CONFIG.phoneDisplay}
                  </p>
                </div>
              </a>

              {SITE_CONFIG.optionalEmail ? (
                <a
                  href={`mailto:${SITE_CONFIG.optionalEmail}`}
                  data-cursor="interactive"
                  className="flex items-center gap-3.5 rounded-2xl border border-[#8998AE]/15 bg-[#0B1220]/70 p-4 backdrop-blur-md transition-colors hover:border-[#8998AE]/40"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1220] text-[#087FFF] border border-[#8998AE]/15">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                      Email Contact
                    </p>
                    <p className="text-sm font-medium text-[#F5F8FF]">
                      {SITE_CONFIG.optionalEmail}
                    </p>
                  </div>
                </a>
              ) : null}

              <div className="flex items-center gap-3 px-2 pt-2 text-xs text-[#8998AE]">
                <MapPin className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.location} · Serving {SITE_CONFIG.markets.join(", ")}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Validated Functional Enquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm initialService={selectedService} />
          </div>
        </div>
      </div>
    </section>
  );
}
