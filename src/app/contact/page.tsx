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
      <section className="relative overflow-hidden border-b border-[#8998AE]/15 bg-[#05070B] pt-32 pb-16 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 right-1/4 h-[380px] w-[520px] rounded-full bg-[#087FFF]/12 blur-[140px]"
        />
        <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
              Start a Project
            </p>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
              Tell us what you want to build or automate
            </h1>
            <p className="text-base leading-relaxed text-[#8998AE] sm:text-lg">
              Submit your project brief below or message founder{" "}
              <span className="font-medium text-[#F5F8FF]">{SITE_CONFIG.founder}</span>{" "}
              directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#060912] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 space-y-8">
            <dl className="divide-y divide-[#8998AE]/15 border-y border-[#8998AE]/15 text-sm">
              {SITE_CONFIG.optionalEmail ? (
                <div className="py-4 space-y-1">
                  <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                    Email
                  </dt>
                  <dd className="text-[#F5F8FF]">
                    <a
                      href={`mailto:${SITE_CONFIG.optionalEmail}`}
                      className="hover:text-[#00D9FF] transition-colors"
                    >
                      {SITE_CONFIG.optionalEmail}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div className="py-4 space-y-1">
                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                  Phone
                </dt>
                <dd className="font-mono font-medium text-[#F5F8FF] tabular-nums">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="hover:text-[#00D9FF] transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                  WhatsApp Business
                </dt>
                <dd>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#00D9FF] hover:text-[#F5F8FF] transition-colors"
                  >
                    Start WhatsApp chat &rarr;
                  </a>
                </dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                  Serving
                </dt>
                <dd className="text-[#F5F8FF]">
                  {SITE_CONFIG.markets.join(", ")}
                </dd>
              </div>
            </dl>

            <div className="rounded-2xl border border-[#8998AE]/15 bg-[#0B1220]/70 p-5 space-y-2 text-sm">
              <p className="font-display font-medium text-[#F5F8FF]">
                What happens next?
              </p>
              <p className="leading-relaxed text-[#8998AE]">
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
