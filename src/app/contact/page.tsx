import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Start a Project | Contact AIVA Labs",
  description:
    "Start a project with AIVA Labs. Share your website, custom software, or automation needs or message directly on WhatsApp.",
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
      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-[#1D4ED8]">Start a project</p>
            <h1 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#1F1B16] sm:text-5xl">
              Tell us what you want to build or improve
            </h1>
            <p className="text-base leading-relaxed text-[#575046] sm:text-lg">
              Fill out the quick form below or message founder{" "}
              <span className="font-medium text-[#1F1B16]">{SITE_CONFIG.founder}</span>{" "}
              directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F4EE] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 space-y-8">
            <dl className="divide-y divide-[#1F1B16]/10 border-y border-[#1F1B16]/10 text-sm">
              {SITE_CONFIG.optionalEmail ? (
                <div className="py-4 space-y-1">
                  <dt className="text-xs text-[#787065]">Email</dt>
                  <dd className="text-[#1F1B16]">
                    <a
                      href={`mailto:${SITE_CONFIG.optionalEmail}`}
                      className="hover:underline"
                    >
                      {SITE_CONFIG.optionalEmail}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div className="py-4 space-y-1">
                <dt className="text-xs text-[#787065]">Phone</dt>
                <dd className="font-mono font-medium text-[#1F1B16] tabular-nums">
                  <a href={SITE_CONFIG.phoneHref} className="hover:underline">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs text-[#787065]">WhatsApp Business</dt>
                <dd>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#1D4ED8] underline underline-offset-4 hover:text-[#1F1B16]"
                  >
                    Start WhatsApp chat
                  </a>
                </dd>
              </div>
              <div className="py-4 space-y-1">
                <dt className="text-xs text-[#787065]">Serving</dt>
                <dd className="text-[#1F1B16]">
                  {SITE_CONFIG.markets.join(", ")}
                </dd>
              </div>
            </dl>

            <div className="rounded-xl border border-[#1F1B16]/10 bg-white p-5 space-y-2 text-sm">
              <p className="font-medium text-[#1F1B16]">What happens next?</p>
              <p className="leading-relaxed text-[#575046]">
                We review your message, schedule a quick 20-minute call to
                understand your workflow, and send a clear itemized quote within
                24 hours.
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
