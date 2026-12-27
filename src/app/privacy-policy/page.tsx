import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the AIVA Labs privacy policy explaining how project enquiry details and communication data are handled.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#0E0E11] pt-32 pb-24 sm:pt-36">
      <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-10">
        <div className="space-y-3 border-b border-[#F3F3EE]/12 pb-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
            Legal
          </p>
          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-[#F3F3EE] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#9E9EA6]">
            Effective for {SITE_CONFIG.legalName} ({SITE_CONFIG.tagline})
          </p>
        </div>

        <div className="divide-y divide-[#F3F3EE]/10 text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
          <section className="space-y-2 py-6 first:pt-0">
            <h2 className="font-display text-xl font-semibold text-[#F3F3EE]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a project enquiry through our website contact
              form, we collect only the details you voluntarily provide: your
              name, business name (if provided), email address, mobile number,
              country, required service, optional budget range, project
              requirements, and preferred contact method.
            </p>
          </section>

          <section className="space-y-2 py-6">
            <h2 className="font-display text-xl font-semibold text-[#F3F3EE]">
              2. How We Use Your Information
            </h2>
            <p>
              We use your enquiry information solely to evaluate your project
              requirements, respond to your request, prepare technical
              proposals or quotations, and communicate regarding potential or
              active engagements. We do not sell, rent, or trade your personal
              or business information to third parties.
            </p>
          </section>

          <section className="space-y-2 py-6">
            <h2 className="font-display text-xl font-semibold text-[#F3F3EE]">
              3. Communication Channels &amp; Optional Analytics
            </h2>
            <p>
              If you choose to contact us via WhatsApp or telephone at{" "}
              {SITE_CONFIG.phoneDisplay}, your communication is governed by the
              respective platform&apos;s privacy practices. Optional website
              analytics tools are only active when explicitly configured by the
              site owner.
            </p>
          </section>

          <section className="space-y-2 py-6">
            <h2 className="font-display text-xl font-semibold text-[#F3F3EE]">
              4. Data Security &amp; Retention
            </h2>
            <p>
              We apply input validation, rate limiting, and secure transport
              practices to protect enquiry submissions. Information is retained
              only as long as needed for legitimate business communication and
              project evaluation.
            </p>
          </section>

          <section className="space-y-2 py-6">
            <h2 className="font-display text-xl font-semibold text-[#F3F3EE]">
              5. Contact Regarding Privacy
            </h2>
            <p>
              To request correction or deletion of enquiry details you
              submitted, please contact {SITE_CONFIG.legalName} directly at{" "}
              <a
                href={`mailto:${SITE_CONFIG.optionalEmail}`}
                className="text-[#F3F3EE] underline decoration-[#C6F135]/60 underline-offset-4 hover:text-[#C6F135]"
              >
                {SITE_CONFIG.optionalEmail}
              </a>{" "}
              or {SITE_CONFIG.phoneDisplay}.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
