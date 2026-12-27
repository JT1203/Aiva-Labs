"use client";

import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { ContactForm } from "@/components/ui/ContactForm";

interface ContactSectionProps {
  selectedService?: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative border-t border-[#F3F3EE]/12 bg-[#0E0E11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Closing Vision & Verified Contact Options */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#C6F135] tabular-nums">
                  06
                </span>
                <span className="h-px w-8 bg-[#F3F3EE]/25" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA6]">
                  The Digital Portal
                </span>
              </div>

              <h2 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F3F3EE] uppercase sm:text-5xl lg:text-6xl">
                Your Next Big Idea{" "}
                <span className="text-[#C6F135]">Starts Here.</span>
              </h2>

              <p className="text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
                Have an idea, a business challenge or a digital vision?
                Let&apos;s turn it into something extraordinary.
              </p>
            </div>

            {/* Verified Contact Methods as flat hairline rows */}
            <div className="divide-y divide-[#F3F3EE]/12 border-y border-[#F3F3EE]/12">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 transition-colors duration-150 hover:text-[#C6F135]"
              >
                <div className="flex items-center gap-4">
                  <MessageCircle className="h-4 w-4 text-[#C6F135]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                      WhatsApp Enquiry
                    </p>
                    <p className="font-display text-base font-medium text-[#F3F3EE] group-hover:text-[#C6F135]">
                      Chat directly with {SITE_CONFIG.founder}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9E9EA6] group-hover:text-[#C6F135]" strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                className="group flex items-center justify-between py-5 transition-colors duration-150"
              >
                <div className="flex items-center gap-4">
                  <Phone className="h-4 w-4 text-[#9E9EA6]" strokeWidth={1.5} aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                      Project Consultation Call
                    </p>
                    <p className="font-mono text-base font-medium text-[#F3F3EE] tabular-nums group-hover:text-[#C6F135]">
                      {SITE_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </div>
              </a>

              {SITE_CONFIG.optionalEmail ? (
                <a
                  href={`mailto:${SITE_CONFIG.optionalEmail}`}
                  className="group flex items-center justify-between py-5 transition-colors duration-150"
                >
                  <div className="flex items-center gap-4">
                    <Mail className="h-4 w-4 text-[#9E9EA6]" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                        Email Contact
                      </p>
                      <p className="text-base font-medium text-[#F3F3EE] group-hover:text-[#C6F135]">
                        {SITE_CONFIG.optionalEmail}
                      </p>
                    </div>
                  </div>
                </a>
              ) : null}

              <div className="flex items-center gap-4 py-5 text-xs text-[#9E9EA6]">
                <MapPin className="h-4 w-4 shrink-0 text-[#9E9EA6]" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  {SITE_CONFIG.location} &middot; Serving {SITE_CONFIG.markets.join(", ")}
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
