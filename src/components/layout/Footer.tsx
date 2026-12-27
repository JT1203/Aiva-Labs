import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { AivaLogo } from "@/components/AivaLogo";
import { SERVICES } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/work";
import { PRIMARY_NAV, SECONDARY_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-[#F5F8FF]/10 bg-[#05070B] pt-16 pb-10 text-[#94A3B8]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <AivaLogo size="lg" showTagline />
            <p className="max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              AI technology studio founded by{" "}
              <span className="text-[#F5F8FF] font-medium">{SITE_CONFIG.founder}</span>{" "}
              in {SITE_CONFIG.location}. Engineering intelligent web platforms,
              custom software, and workflow automation for India, USA &amp; UK.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[3px] border border-[#F5F8FF]/16 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F5F8FF] transition-colors hover:border-[#00D9FF] hover:bg-[#087FFF]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-[3px] border border-[#F5F8FF]/16 px-3.5 py-2 font-mono text-[11px] text-[#F5F8FF] tabular-nums transition-colors hover:border-[#00D9FF]/60"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              {SITE_CONFIG.optionalEmail ? (
                <a
                  href={`mailto:${SITE_CONFIG.optionalEmail}`}
                  className="inline-flex items-center gap-2 rounded-[3px] border border-[#F5F8FF]/16 px-3.5 py-2 text-xs text-[#F5F8FF] transition-colors hover:border-[#00D9FF]/60"
                >
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {SITE_CONFIG.optionalEmail}
                </a>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F8FF]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_NAV.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#00D9FF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F8FF]">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#00D9FF]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F8FF]">
              Selected Work
            </h2>
            <ul className="space-y-2.5 text-sm">
              {PORTFOLIO_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors hover:text-[#00D9FF]"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
              {SECONDARY_LINKS.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#00D9FF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F5F8FF]/10 pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-[#73829A] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName}. All rights reserved. &middot;{" "}
            {SITE_CONFIG.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {SITE_CONFIG.socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#00D9FF]"
              >
                {social.name}
              </a>
            ))}
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#F5F8FF]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#F5F8FF]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
