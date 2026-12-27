import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing the use of the AIVA Labs website and project enquiry services.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <section className="bg-[#05070B] pt-32 pb-24 sm:pt-36">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-10">
        <div className="space-y-3 border-b border-[#F5F8FF]/12 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
            Legal
          </p>
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Governing website usage for {SITE_CONFIG.legalName}
          </p>
        </div>

        <div className="divide-y divide-[#F5F8FF]/10 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          <section className="space-y-2 py-6 first:pt-0">
            <h2 className="font-display text-xl font-semibold text-[#F5F8FF]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the {SITE_CONFIG.legalName} website, you
              agree to comply with these Terms &amp; Conditions and all
              applicable laws.
            </p>
          </section>

          <section className="space-y-2 py-6">
            <h2 className="font-display text-xl font-semibold text-[#F5F8FF]">
              2. Services &amp; Project Quotations
            </h2>
            <p>
              Service descriptions and industry solution outlines presented on
              this website describe available development capabilities. Exact
              project scope, pricing, delivery milestones, and support terms are
              established only through written project proposals agreed upon by
              both parties after requirements review.
            </p>
          </section>

          <section className="space-y-2 py-6">
            <h2 className="font-display text-xl font-semibold text-[#F5F8FF]">
              3. Copyright &amp; Intellectual Property
            </h2>
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.legalName}. All
              rights reserved. All original content on this website — including
              the AIVA Labs name, logo, geometric brand mark, website design,
              layouts, source code, 3D visuals, animations, graphics, and copy —
              is the exclusive intellectual property of {SITE_CONFIG.legalName}{" "}
              (founded by {SITE_CONFIG.founder}) and is protected under
              applicable copyright and intellectual property laws.
            </p>
            <p>
              You may not copy, reproduce, republish, mirror, scrape, modify,
              distribute, or use any part of this website or its brand assets
              for commercial purposes without prior written permission from{" "}
              {SITE_CONFIG.legalName}. Client trademarks, brand logos, and
              project screenshots displayed in the portfolio remain the property
              of their respective owners and are shown solely as work samples.
            </p>
          </section>

          <section className="space-y-2 py-6">
            <h2 className="font-display text-xl font-semibold text-[#F5F8FF]">
              4. External Links
            </h2>
            <p>
              Links to live client websites or third-party platforms such as
              WhatsApp are provided for reference and direct communication.{" "}
              {SITE_CONFIG.legalName} is not responsible for the availability
              or policies of external third-party platforms.
            </p>
          </section>

          <section className="space-y-2 py-6">
            <h2 className="font-display text-xl font-semibold text-[#F5F8FF]">
              5. Contact
            </h2>
            <p>
              For questions regarding these terms, contact{" "}
              {SITE_CONFIG.legalName} via our contact page, at{" "}
              <a
                href={`mailto:${SITE_CONFIG.optionalEmail}`}
                className="text-[#F5F8FF] underline decoration-[#00D9FF]/60 underline-offset-4 hover:text-[#00D9FF]"
              >
                {SITE_CONFIG.optionalEmail}
              </a>
              , or at {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
