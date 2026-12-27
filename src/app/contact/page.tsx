import type { Metadata } from "next";
import { ContactForm } from "@/components/ui/ContactForm";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Start a Project | Contact AIVA Labs",
  description:
    "Start a project with AIVA Labs. Share your website, custom software, AI, or automation requirements or message directly on WhatsApp.",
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
      <section className="border-b border-[#F3F3EE]/12 bg-[#0E0E11] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-4xl space-y-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
              Start a Project
            </p>
            <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F3F3EE] sm:text-6xl lg:text-7xl">
              Tell us what you want to build or automate
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[#9E9EA6] sm:text-lg">
              Submit your project brief below or message founder{" "}
              <span className="font-medium text-[#F3F3EE]">{SITE_CONFIG.founder}</span>{" "}
              directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0E0E11] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 space-y-10">
            <dl className="divide-y divide-[#F3F3EE]/12 border-y border-[#F3F3EE]/12 text-sm">
              {SITE_CONFIG.optionalEmail ? (
                <div className="py-5 space-y-1">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                    Email
                  </dt>
                  <dd className="text-[#F3F3EE]">
                    <a
                      href={`mailto:${SITE_CONFIG.optionalEmail}`}
                      className="transition-colors hover:text-[#C6F135]"
                    >
                      {SITE_CONFIG.optionalEmail}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div className="py-5 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                  Phone
                </dt>
                <dd className="font-mono font-medium text-[#F3F3EE] tabular-nums">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="transition-colors hover:text-[#C6F135]"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-5 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                  WhatsApp Business
                </dt>
                <dd>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#C6F135] transition-colors hover:text-[#F3F3EE]"
                  >
                    Start WhatsApp chat &rarr;
                  </a>
                </dd>
              </div>
              <div className="py-5 space-y-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                  Serving
                </dt>
                <dd className="text-[#F3F3EE]">
                  {SITE_CONFIG.markets.join(", ")}
                </dd>
              </div>
            </dl>

            <div className="border-l-2 border-[#C6F135] pl-5 space-y-2 text-sm">
              <p className="font-display text-base font-semibold text-[#F3F3EE]">
                What happens next?
              </p>
              <p className="leading-relaxed text-[#9E9EA6]">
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
