"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import {
  BUDGET_OPTIONS,
  CONTACT_SERVICE_OPTIONS,
  PREFERRED_CONTACT_METHODS,
  buildEnquiryWhatsAppSummary,
  normalizeAndValidateContact,
  type ContactPayload,
  type FieldErrors,
} from "@/lib/contactValidation";

interface ContactFormProps {
  initialService?: string;
}

const INITIAL_STATE: ContactPayload = {
  fullName: "",
  businessName: "",
  email: "",
  mobile: "",
  country: "",
  requiredService: "",
  estimatedBudget: "",
  requirements: "",
  preferredContact: "WhatsApp",
  privacyConsent: false,
  honeypot: "",
};

function mapInitialService(raw?: string): string {
  if (!raw) return "";
  const lower = raw.toLowerCase();
  const exact = CONTACT_SERVICE_OPTIONS.find(
    (opt) => opt.toLowerCase() === lower
  );
  if (exact) return exact;
  if (lower.includes("ai")) return "AI Automation";
  if (lower.includes("business")) return "Business Management System";
  if (lower.includes("web")) return "Website Development";
  return "";
}

export function ContactForm({ initialService }: ContactFormProps) {
  const [form, setForm] = useState<ContactPayload>(() => ({
    ...INITIAL_STATE,
    requiredService: mapInitialService(initialService),
  }));
  const loadedAtRef = useRef<number>(0);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
    whatsappFallbackUrl?: string;
  }>({ type: "idle" });

  useEffect(() => {
    loadedAtRef.current = Date.now();
  }, []);

  const updateField = <K extends keyof ContactPayload>(
    key: K,
    value: ContactPayload[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setSubmitStatus({ type: "idle" });

    const { clean, errors } = normalizeAndValidateContact({
      ...form,
      formLoadedAt: loadedAtRef.current,
    });

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...clean, formLoadedAt: loadedAtRef.current }),
      });

      const data = await response.json();

      if (response.ok && data.ok === true) {
        setSubmitStatus({
          type: "success",
          message:
            data.message ||
            "Thank you. Your enquiry has been delivered successfully.",
        });
        setForm({ ...INITIAL_STATE });
        setFieldErrors({});
        loadedAtRef.current = Date.now();
      } else {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitStatus({
          type: "error",
          message:
            data.error ||
            "Unable to deliver your enquiry right now. Please use WhatsApp below.",
          whatsappFallbackUrl:
            data.whatsappUrl ||
            buildWhatsAppUrl(buildEnquiryWhatsAppSummary(clean)),
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error while sending your enquiry. Your details have not been lost—please send them directly via WhatsApp below.",
        whatsappFallbackUrl: buildWhatsAppUrl(
          buildEnquiryWhatsAppSummary(form)
        ),
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-[#1F1B16]/15 bg-[#F7F4EE]/60 px-3.5 py-2.5 text-sm text-[#1F1B16] placeholder-[#787065] transition-colors duration-150 focus:border-[#1D4ED8] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#1D4ED8]";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#1F1B16]/10 bg-white p-6 sm:p-8 space-y-6 shadow-[0_1px_2px_rgba(31,27,22,0.04)]"
    >
      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Leave this field empty</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => updateField("honeypot", e.target.value)}
        />
      </div>

      {submitStatus.type === "success" ? (
        <div
          role="status"
          className="rounded-lg border border-emerald-600/25 bg-emerald-50 p-4 text-sm text-emerald-900 flex items-start gap-3"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">Enquiry delivered</p>
            <p className="mt-1 text-emerald-800">{submitStatus.message}</p>
          </div>
        </div>
      ) : null}

      {submitStatus.type === "error" ? (
        <div
          role="alert"
          className="rounded-lg border border-amber-600/30 bg-amber-50 p-4 text-sm text-amber-950 space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="h-5 w-5 shrink-0 text-amber-700 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Delivery notice</p>
              <p className="mt-1 text-amber-900">{submitStatus.message}</p>
            </div>
          </div>
          {submitStatus.whatsappFallbackUrl ? (
            <a
              href={submitStatus.whatsappFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1F1B16] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#332D25]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send this enquiry via WhatsApp
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block text-xs font-medium text-[#1F1B16]"
          >
            Full name <span className="text-[#1D4ED8]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className={inputClass}
          />
          {fieldErrors.fullName ? (
            <p className="text-xs text-[#dc2626]">{fieldErrors.fullName}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="businessName"
            className="block text-xs font-medium text-[#1F1B16]"
          >
            Business name
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            placeholder="Company or shop name"
            value={form.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-xs font-medium text-[#1F1B16]"
          >
            Email address <span className="text-[#1D4ED8]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className={inputClass}
          />
          {fieldErrors.email ? (
            <p className="text-xs text-[#dc2626]">{fieldErrors.email}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="mobile"
            className="block text-xs font-medium text-[#1F1B16]"
          >
            Mobile or WhatsApp number <span className="text-[#1D4ED8]">*</span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            placeholder="+91 98XXXXXXXX"
            value={form.mobile}
            onChange={(e) => updateField("mobile", e.target.value)}
            aria-invalid={Boolean(fieldErrors.mobile)}
            className={inputClass}
          />
          {fieldErrors.mobile ? (
            <p className="text-xs text-[#dc2626]">{fieldErrors.mobile}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="country"
            className="block text-xs font-medium text-[#1F1B16]"
          >
            Country
          </label>
          <input
            id="country"
            name="country"
            type="text"
            placeholder="India, USA, UK"
            value={form.country}
            onChange={(e) => updateField("country", e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="requiredService"
            className="block text-xs font-medium text-[#1F1B16]"
          >
            What do you need? <span className="text-[#1D4ED8]">*</span>
          </label>
          <select
            id="requiredService"
            name="requiredService"
            required
            value={form.requiredService}
            onChange={(e) => updateField("requiredService", e.target.value)}
            aria-invalid={Boolean(fieldErrors.requiredService)}
            className={inputClass}
          >
            <option value="">Select an option</option>
            {CONTACT_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.requiredService ? (
            <p className="text-xs text-[#dc2626]">
              {fieldErrors.requiredService}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="estimatedBudget"
            className="block text-xs font-medium text-[#1F1B16]"
          >
            Estimated budget (optional)
          </label>
          <select
            id="estimatedBudget"
            name="estimatedBudget"
            value={form.estimatedBudget}
            onChange={(e) => updateField("estimatedBudget", e.target.value)}
            className={inputClass}
          >
            <option value="">Prefer to discuss</option>
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="preferredContact"
            className="block text-xs font-medium text-[#1F1B16]"
          >
            Preferred contact method
          </label>
          <select
            id="preferredContact"
            name="preferredContact"
            value={form.preferredContact}
            onChange={(e) => updateField("preferredContact", e.target.value)}
            className={inputClass}
          >
            {PREFERRED_CONTACT_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="requirements"
          className="block text-xs font-medium text-[#1F1B16]"
        >
          Tell us about your project <span className="text-[#1D4ED8]">*</span>
        </label>
        <textarea
          id="requirements"
          name="requirements"
          required
          rows={5}
          placeholder="Example: We need a new website with a product catalogue and WhatsApp enquiry form, or we want to automate our daily billing."
          value={form.requirements}
          onChange={(e) => updateField("requirements", e.target.value)}
          aria-invalid={Boolean(fieldErrors.requirements)}
          className={inputClass}
        />
        {fieldErrors.requirements ? (
          <p className="text-xs text-[#dc2626]">{fieldErrors.requirements}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 text-sm text-[#575046] cursor-pointer">
          <input
            id="privacyConsent"
            name="privacyConsent"
            type="checkbox"
            checked={form.privacyConsent}
            onChange={(e) => updateField("privacyConsent", e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-[#1F1B16]/25 bg-white text-[#1D4ED8] focus:ring-[#1D4ED8]"
          />
          <span>
            I agree to the{" "}
            <Link
              href="/privacy-policy"
              className="text-[#1F1B16] underline underline-offset-4 hover:text-[#1D4ED8]"
            >
              Privacy Policy
            </Link>{" "}
            and consent to AIVA Labs contacting me regarding this enquiry.{" "}
            <span className="text-[#1D4ED8]">*</span>
          </span>
        </label>
        {fieldErrors.privacyConsent ? (
          <p className="text-xs text-[#dc2626]">{fieldErrors.privacyConsent}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1F1B16] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
              Sending enquiry
            </>
          ) : (
            <>
              Send project details
              <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(buildEnquiryWhatsAppSummary(form))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#1F1B16]/15 bg-[#F7F4EE] px-6 text-sm font-medium text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35"
        >
          <MessageCircle className="h-4 w-4 text-[#1D4ED8]" strokeWidth={1.5} aria-hidden="true" />
          Send via WhatsApp instead
        </a>
      </div>
    </form>
  );
}
