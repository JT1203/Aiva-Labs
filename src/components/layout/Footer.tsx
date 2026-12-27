import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { SERVICES } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/work";
import { PRIMARY_NAV, SECONDARY_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-[#F3F3EE]/12 bg-[#0E0E11] pt-16 pb-10 text-[#9E9EA6]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#9E9EA6]">
              AI-powered digital innovation studio founded by{" "}
              <span className="text-[#F3F3EE] font-medium">{SITE_CONFIG.founder}</span>{" "}
              in {SITE_CONFIG.location}. Engineering intelligent web platforms,
              custom software, and workflow automation for India, USA &amp; UK.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#F3F3EE]/18 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#F3F3EE] transition-[background-color,color,border-color] duration-150 hover:border-[#C6F135] hover:bg-[#C6F135] hover:text-[#0E0E11]"
              >
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 rounded-[2px] border border-[#F3F3EE]/18 px-3.5 py-2 font-mono text-[11px] text-[#F3F3EE] tabular-nums transition-[border-color,color] duration-150 hover:border-[#F3F3EE]/45"
              >
                <Phone className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              {SITE_CONFIG.optionalEmail ? (
                <a
                  href={`mailto:${SITE_CONFIG.optionalEmail}`}
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[#F3F3EE]/18 px-3.5 py-2 text-xs text-[#F3F3EE] transition-[border-color] duration-150 hover:border-[#F3F3EE]/45"
                >
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  {SITE_CONFIG.optionalEmail}
                </a>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F3EE]">
              Experience
            </h2>
            <ul className="space-y-2.5 text-sm">
              {PRIMARY_NAV.map((item) => (
                <li key={item.sectionId}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-150 hover:text-[#C6F135]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F3EE]">
              Capabilities
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors duration-150 hover:text-[#C6F135]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F3F3EE]">
              Selected Work
            </h2>
            <ul className="space-y-2.5 text-sm">
              {PORTFOLIO_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="transition-colors duration-150 hover:text-[#C6F135]"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
              {SECONDARY_LINKS.slice(0, 2).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-150 hover:text-[#C6F135]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant editorial footer wordmark */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-t border-[#F3F3EE]/12 pt-8 pb-6"
        >
          <p className="font-display text-[17vw] font-bold leading-[0.82] tracking-[-0.05em] text-[#F3F3EE] uppercase select-none lg:text-[13.5vw]">
            AIVA<span className="text-[#C6F135]">.</span>LABS
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#F3F3EE]/12 pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-[#7F7F87] sm:flex-row sm:items-center">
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
                className="transition-colors duration-150 hover:text-[#C6F135]"
              >
                {social.name}
              </a>
            ))}
            <Link
              href="/privacy-policy"
              className="transition-colors duration-150 hover:text-[#F3F3EE]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors duration-150 hover:text-[#F3F3EE]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
