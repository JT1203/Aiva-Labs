"use client";

import dynamic from "next/dynamic";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { ContactForm } from "@/components/ui/ContactForm";
import { ClipReveal, CountUp, Reveal } from "@/components/MotionPrimitives";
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
      className="relative overflow-hidden border-t border-[#F5F8FF]/10 bg-[#05070B] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-65"
      >
        <div className="h-full w-full lg:-translate-x-[22%] lg:scale-105">
          <LazyMount fallback={<PortalFallback />}>
            <PortalScene />
          </LazyMount>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-l from-[#05070B] via-[#05070B]/90 to-[#05070B]/45"
      />

      <div className="relative z-[2] mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <Reveal className="flex items-center gap-3">
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#00D9FF] tabular-nums">
                  <CountUp value={8} pad={2} duration={650} />
                </span>
                <span className="h-px w-8 bg-[#087FFF]/70" aria-hidden="true" />
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
                  Project Enquiry
                </span>
              </Reveal>

              <ClipReveal delay={0.06}>
                <h2 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F8FF] uppercase sm:text-5xl">
                  HAVE AN IDEA?{" "}
                  <span className="text-[#00D9FF]">LET&apos;S MAKE IT INTELLIGENT.</span>
                </h2>
              </ClipReveal>

              <Reveal delay={0.14}>
                <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  Share your goals, operational challenges, or product vision. We
                  will reply with clear next steps and an honest scope breakdown.
                </p>
              </Reveal>
            </div>

            <div className="divide-y divide-[#F5F8FF]/10 border-y border-[#F5F8FF]/10">
              <Reveal delay={0.08}>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 transition-colors duration-300"
                >
                  <div className="flex items-center gap-4">
                    <MessageCircle className="h-4 w-4 text-[#00D9FF]" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                        WhatsApp Enquiry
                      </p>
                      <p className="font-display text-base font-medium text-[#F5F8FF] transition-colors group-hover:text-[#00D9FF]">
                        Chat directly with {SITE_CONFIG.founder}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00D9FF]" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Reveal>

              <Reveal delay={0.12}>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="group flex items-center justify-between py-5 transition-colors duration-300"
                >
                  <div className="flex items-center gap-4">
                    <Phone className="h-4 w-4 text-[#087FFF]" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                        Project Consultation Call
                      </p>
                      <p className="font-mono text-base font-medium text-[#F5F8FF] tabular-nums transition-colors group-hover:text-[#00D9FF]">
                        {SITE_CONFIG.phoneDisplay}
                      </p>
                    </div>
                  </div>
                </a>
              </Reveal>

              {SITE_CONFIG.optionalEmail ? (
                <Reveal delay={0.16}>
                  <a
                    href={`mailto:${SITE_CONFIG.optionalEmail}`}
                    className="group flex items-center justify-between py-5 transition-colors duration-300"
                  >
                    <div className="flex items-center gap-4">
                      <Mail className="h-4 w-4 text-[#087FFF]" strokeWidth={1.5} aria-hidden="true" />
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                          Email Contact
                        </p>
                        <p className="text-base font-medium text-[#F5F8FF] transition-colors group-hover:text-[#00D9FF]">
                          {SITE_CONFIG.optionalEmail}
                        </p>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ) : null}

              <Reveal delay={0.2}>
                <div className="flex items-center gap-4 py-5 text-xs text-[#94A3B8]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#087FFF]" strokeWidth={1.5} aria-hidden="true" />
                  <span>
                    {SITE_CONFIG.location} &middot; Serving {SITE_CONFIG.markets.join(", ")}
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.12} className="lg:col-span-7">
            <ContactForm initialService={selectedService} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
