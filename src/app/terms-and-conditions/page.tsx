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
      <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-8">
        <div className="space-y-3 border-b border-[#8998AE]/15 pb-8">
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
            Legal
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#F5F8FF] sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#8998AE]">
            Governing website usage for {SITE_CONFIG.legalName}
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#8998AE]">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#F5F8FF]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the {SITE_CONFIG.legalName} website, you
              agree to comply with these Terms &amp; Conditions and all
              applicable laws.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#F5F8FF]">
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

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#F5F8FF]">
              3. Intellectual Property
            </h2>
            <p>
              All AIVA Labs branding, copy, website code, and original visual
              elements on this site belong to {SITE_CONFIG.legalName}. Client
              trademarks and project screenshots displayed in our portfolio
              remain the property of their respective owners.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#F5F8FF]">
              4. External Links
            </h2>
            <p>
              Links to live client websites or third-party platforms such as
              WhatsApp are provided for reference and direct communication.{" "}
              {SITE_CONFIG.legalName} is not responsible for the availability
              or policies of external third-party platforms.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-medium text-[#F5F8FF]">
              5. Contact
            </h2>
            <p>
              For questions regarding these terms, contact{" "}
              {SITE_CONFIG.legalName} via our contact page or at{" "}
              {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
