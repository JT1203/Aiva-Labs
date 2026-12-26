import Link from "next/link";
import { AivaLogo } from "@/components/AivaLogo";
import { SERVICES } from "@/data/services";
import { PORTFOLIO_PROJECTS } from "@/data/work";
import { PRIMARY_NAV, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#1F1B16]/10 bg-[#EFE9DF] py-16 text-[#575046]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <AivaLogo showTagline />
            <p className="max-w-xs text-sm leading-relaxed text-[#575046]">
              Websites, custom software, and automation built directly with{" "}
              <span className="font-medium text-[#1F1B16]">{SITE_CONFIG.founder}</span>.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs">
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-mono font-medium text-[#1F1B16] tabular-nums hover:underline"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1D4ED8] font-medium hover:underline"
              >
                WhatsApp
              </a>
              {SITE_CONFIG.optionalEmail ? (
                <a
                  href={`mailto:${SITE_CONFIG.optionalEmail}`}
                  className="text-[#575046] hover:text-[#1F1B16]"
                >
                  {SITE_CONFIG.optionalEmail}
                </a>
              ) : null}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-medium text-[#787065]">What we build</h2>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-[#575046] transition-colors duration-150 hover:text-[#1F1B16]"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-medium text-[#787065]">Studio</h2>
            <ul className="space-y-2 text-sm">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#575046] transition-colors duration-150 hover:text-[#1F1B16]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[#575046] transition-colors duration-150 hover:text-[#1F1B16]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-medium text-[#787065]">Work &amp; legal</h2>
            <ul className="space-y-2 text-sm">
              {PORTFOLIO_PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/work/${project.slug}`}
                    className="text-[#575046] transition-colors duration-150 hover:text-[#1F1B16]"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[#575046] transition-colors duration-150 hover:text-[#1F1B16]"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-and-conditions"
                  className="text-[#575046] transition-colors duration-150 hover:text-[#1F1B16]"
                >
                  Terms and conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#1F1B16]/10 pt-8 text-xs text-[#787065] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.legalName} &middot; Rajkot, India
          </p>
          <span>Serving India, USA, and UK</span>
        </div>
      </div>
    </footer>
  );
}
