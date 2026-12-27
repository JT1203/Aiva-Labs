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
  CONTACT_SERVICE_OPTIONS,
  buildEnquiryWhatsAppSummary,
  normalizeAndValidateContact,
  type ContactPayload,
  type FieldErrors,
} from "@/lib/contactValidation";

interface ContactFormProps {
  initialService?: string;
}

const PRIMARY_SERVICE_CHOICES = [
  "Website & Web App Development",
  "AI Solutions & Integration",
  "Business Automation",
  "UI/UX & Digital Experiences",
  "Custom Software Solutions",
  "Data Analytics",
  "Website Redesign",
  "Maintenance",
  "Other",
] as const;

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
  if (lower.includes("ui/ux")) return "UI/UX & Digital Experiences";
  if (lower.includes("business automation")) return "Business Automation";
  if (lower.includes("ai")) return "AI Solutions & Integration";
  if (lower.includes("custom")) return "Custom Software Solutions";
  if (lower.includes("web")) return "Website & Web App Development";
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

  const [prevInitialService, setPrevInitialService] = useState(initialService);
  if (initialService !== prevInitialService) {
    setPrevInitialService(initialService);
    const mapped = mapInitialService(initialService);
    if (mapped) {
      setForm((prev) => ({ ...prev, requiredService: mapped }));
    }
  }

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
            "Thank you. Your enquiry has been delivered successfully. We will reply shortly.",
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
            "Unable to deliver your enquiry right now. Please send it directly via WhatsApp below.",
          whatsappFallbackUrl:
            data.whatsappUrl ||
            buildWhatsAppUrl(buildEnquiryWhatsAppSummary(clean)),
        });
      }
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Network error while sending your enquiry. Your message was not lost—send it directly on WhatsApp below.",
        whatsappFallbackUrl: buildWhatsAppUrl(
          buildEnquiryWhatsAppSummary(form)
        ),
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-none border-b border-[#F3F3EE]/20 bg-transparent px-0 py-3 text-sm text-[#F3F3EE] placeholder-[#7F7F87] transition-colors duration-150 focus:border-[#C6F135] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border-t border-[#F3F3EE]/12 pt-8 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0 space-y-6"
    >
      {/* Honeypot */}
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
          className="border border-[#C6F135]/40 bg-[#141418] p-4 text-sm text-[#F3F3EE] flex items-start gap-3"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-[#C6F135] mt-0.5"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <div>
            <p className="font-medium text-[#C6F135]">Enquiry delivered</p>
            <p className="mt-1 text-[#9E9EA6]">{submitStatus.message}</p>
          </div>
        </div>
      ) : null}

      {submitStatus.type === "error" ? (
        <div
          role="alert"
          className="border border-[#F3F3EE]/25 bg-[#141418] p-4 text-sm text-[#F3F3EE] space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="h-5 w-5 shrink-0 text-[#C6F135] mt-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div>
              <p className="font-medium">Delivery notice</p>
              <p className="mt-1 text-[#9E9EA6]">{submitStatus.message}</p>
            </div>
          </div>
          {submitStatus.whatsappFallbackUrl ? (
            <a
              href={submitStatus.whatsappFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-[2px] bg-[#C6F135] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#0E0E11] hover:bg-[#F3F3EE]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Send this enquiry via WhatsApp
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-1">
          <label
            htmlFor="fullName"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6]"
          >
            Full Name <span className="text-[#C6F135]">*</span>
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
            <p className="text-xs text-[#C6F135]">{fieldErrors.fullName}</p>
          ) : null}
        </div>

        <div className="space-y-1">
          <label
            htmlFor="email"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6]"
          >
            Email Address <span className="text-[#C6F135]">*</span>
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
            <p className="text-xs text-[#C6F135]">{fieldErrors.email}</p>
          ) : null}
        </div>

        <div className="space-y-1">
          <label
            htmlFor="mobile"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6]"
          >
            Phone / WhatsApp <span className="text-[#C6F135]">*</span>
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
            <p className="text-xs text-[#C6F135]">{fieldErrors.mobile}</p>
          ) : null}
        </div>

        <div className="space-y-1">
          <label
            htmlFor="businessName"
            className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6]"
          >
            Company / Business Name
          </label>
          <input
            id="businessName"
            name="businessName"
            type="text"
            placeholder="Your company or brand"
            value={form.businessName}
            onChange={(e) => updateField("businessName", e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="requiredService"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6]"
        >
          Service Required <span className="text-[#C6F135]">*</span>
        </label>
        <select
          id="requiredService"
          name="requiredService"
          required
          value={form.requiredService}
          onChange={(e) => updateField("requiredService", e.target.value)}
          aria-invalid={Boolean(fieldErrors.requiredService)}
          className={`${inputClass} bg-[#0E0E11]`}
        >
          <option value="" className="bg-[#141418] text-[#9E9EA6]">
            Select a service
          </option>
          {PRIMARY_SERVICE_CHOICES.map((opt) => (
            <option key={opt} value={opt} className="bg-[#141418] text-[#F3F3EE]">
              {opt}
            </option>
          ))}
        </select>
        {fieldErrors.requiredService ? (
          <p className="text-xs text-[#C6F135]">{fieldErrors.requiredService}</p>
        ) : null}
      </div>

      <div className="space-y-1">
        <label
          htmlFor="requirements"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6]"
        >
          Project Description <span className="text-[#C6F135]">*</span>
        </label>
        <textarea
          id="requirements"
          name="requirements"
          required
          rows={4}
          placeholder="Tell us about your idea, business goals, or what you want to automate"
          value={form.requirements}
          onChange={(e) => updateField("requirements", e.target.value)}
          aria-invalid={Boolean(fieldErrors.requirements)}
          className={inputClass}
        />
        {fieldErrors.requirements ? (
          <p className="text-xs text-[#C6F135]">{fieldErrors.requirements}</p>
        ) : null}
      </div>

      <div className="space-y-1">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#9E9EA6] cursor-pointer">
          <input
            id="privacyConsent"
            name="privacyConsent"
            type="checkbox"
            checked={form.privacyConsent}
            onChange={(e) => updateField("privacyConsent", e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded-none border border-[#F3F3EE]/30 bg-[#0E0E11] accent-[#C6F135]"
          />
          <span>
            I agree to the{" "}
            <Link
              href="/privacy-policy"
              className="text-[#F3F3EE] underline decoration-[#C6F135]/60 underline-offset-4 hover:text-[#C6F135]"
            >
              Privacy Policy
            </Link>{" "}
            and allow AIVA Labs to contact me about this enquiry.{" "}
            <span className="text-[#C6F135]">*</span>
          </span>
        </label>
        {fieldErrors.privacyConsent ? (
          <p className="text-xs text-[#C6F135]">{fieldErrors.privacyConsent}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] bg-[#C6F135] px-7 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0E0E11] transition-[background-color,color,transform] duration-150 hover:bg-[#F3F3EE] active:scale-[0.98] disabled:opacity-55 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} aria-hidden="true" />
              <span>Sending</span>
            </>
          ) : (
            <>
              <span>Let&apos;s Build Together</span>
              <Send className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(buildEnquiryWhatsAppSummary(form))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[2px] border border-[#F3F3EE]/25 px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F3F3EE] transition-[background-color,color,border-color] duration-150 hover:border-[#F3F3EE] hover:bg-[#F3F3EE] hover:text-[#0E0E11]"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
