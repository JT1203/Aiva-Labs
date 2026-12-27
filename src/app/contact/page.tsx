import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact AIVA Labs — Start a Website, App or Automation Project",
  description:
    "Hire AIVA Labs for website development, custom web applications, AI solutions, or business automation. Email aivalabs523@gmail.com or chat on WhatsApp.",
  alternates: {
    canonical: "/contact",
  },
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;

  return (
    <>
      <section className="border-b border-[#F5F8FF]/12 bg-[#05070B] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
              Start a Project
            </p>
            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F8FF] sm:text-6xl lg:text-7xl">
              Tell us what you want to build or automate
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Submit your project brief below or message founder{" "}
              <span className="font-medium text-[#F5F8FF]">{SITE_CONFIG.founder}</span>{" "}
              directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#05070B] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 space-y-10">
            <dl className="divide-y divide-[#F5F8FF]/12 border-y border-[#F5F8FF]/12 text-sm">
              {SITE_CONFIG.optionalEmail ? (
                <div className="py-5 space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                    Email
                  </dt>
                  <dd className="text-[#F5F8FF]">
                    <a
                      href={`mailto:${SITE_CONFIG.optionalEmail}`}
                      className="transition-colors hover:text-[#00D9FF]"
                    >
                      {SITE_CONFIG.optionalEmail}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div className="py-5 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                  Phone
                </dt>
                <dd className="font-mono font-medium text-[#F5F8FF] tabular-nums">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="transition-colors hover:text-[#00D9FF]"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-5 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                  WhatsApp Business
                </dt>
                <dd>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#00D9FF] transition-colors hover:text-[#F5F8FF]"
                  >
                    Start WhatsApp chat &rarr;
                  </a>
                </dd>
              </div>
              <div className="py-5 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                  Serving
                </dt>
                <dd className="text-[#F5F8FF]">
                  {SITE_CONFIG.markets.join(", ")}
                </dd>
              </div>
            </dl>

            <div className="border-l-2 border-[#00D9FF] pl-5 space-y-2 text-sm">
              <p className="font-display text-base font-semibold text-[#F5F8FF]">
                What happens next?
              </p>
              <p className="leading-relaxed text-[#94A3B8]">
                We review your brief, schedule a concise discovery call to align
                on scope, and send a clear itemized proposal.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ContactForm initialService={service} />
          </div>
        </div>
      </section>
    </>
  );
}
