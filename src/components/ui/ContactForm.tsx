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
    "w-full rounded-xl border border-[#8998AE]/20 bg-[#05070B]/75 px-4 py-3 text-sm text-[#F5F8FF] placeholder-[#8998AE]/65 transition-colors duration-200 focus:border-[#00D9FF]/75 focus:bg-[#070E1A] focus:outline-none focus:ring-1 focus:ring-[#00D9FF]/60";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#8998AE]/20 bg-[#0B1220]/75 p-6 sm:p-8 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)] space-y-5"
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
          className="rounded-2xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200 flex items-start gap-3"
        >
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold text-emerald-100">Enquiry delivered</p>
            <p className="mt-1 text-emerald-200/90">{submitStatus.message}</p>
          </div>
        </div>
      ) : null}

      {submitStatus.type === "error" ? (
        <div
          role="alert"
          className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-100 space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="h-5 w-5 shrink-0 text-amber-400 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Delivery notice</p>
              <p className="mt-1 text-amber-100/90">{submitStatus.message}</p>
            </div>
          </div>
          {submitStatus.whatsappFallbackUrl ? (
            <a
              href={submitStatus.whatsappFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#087FFF] px-4 py-2 text-xs font-semibold text-[#F5F8FF] transition-colors hover:bg-[#1A8BFF]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Send this enquiry via WhatsApp
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="fullName"
            className="block font-mono text-[11px] tracking-[0.12em] text-[#B8C6DC] uppercase"
          >
            Full Name <span className="text-[#00D9FF]">*</span>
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
            <p className="text-xs text-rose-400">{fieldErrors.fullName}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block font-mono text-[11px] tracking-[0.12em] text-[#B8C6DC] uppercase"
          >
            Email Address <span className="text-[#00D9FF]">*</span>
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
            <p className="text-xs text-rose-400">{fieldErrors.email}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="mobile"
            className="block font-mono text-[11px] tracking-[0.12em] text-[#B8C6DC] uppercase"
          >
            Phone / WhatsApp <span className="text-[#00D9FF]">*</span>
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
            <p className="text-xs text-rose-400">{fieldErrors.mobile}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="businessName"
            className="block font-mono text-[11px] tracking-[0.12em] text-[#B8C6DC] uppercase"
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

      <div className="space-y-1.5">
        <label
          htmlFor="requiredService"
          className="block font-mono text-[11px] tracking-[0.12em] text-[#B8C6DC] uppercase"
        >
          Service Required <span className="text-[#00D9FF]">*</span>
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
          <option value="" className="bg-[#0B1220]">
            Select a service
          </option>
          {PRIMARY_SERVICE_CHOICES.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0B1220]">
              {opt}
            </option>
          ))}
        </select>
        {fieldErrors.requiredService ? (
          <p className="text-xs text-rose-400">{fieldErrors.requiredService}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="requirements"
          className="block font-mono text-[11px] tracking-[0.12em] text-[#B8C6DC] uppercase"
        >
          Project Description <span className="text-[#00D9FF]">*</span>
        </label>
        <textarea
          id="requirements"
          name="requirements"
          required
          rows={4}
          placeholder="Tell us about your idea, business goals, or what you want to automate..."
          value={form.requirements}
          onChange={(e) => updateField("requirements", e.target.value)}
          aria-invalid={Boolean(fieldErrors.requirements)}
          className={inputClass}
        />
        {fieldErrors.requirements ? (
          <p className="text-xs text-rose-400">{fieldErrors.requirements}</p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 text-xs leading-relaxed text-[#8998AE] cursor-pointer">
          <input
            id="privacyConsent"
            name="privacyConsent"
            type="checkbox"
            checked={form.privacyConsent}
            onChange={(e) => updateField("privacyConsent", e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#8998AE]/35 bg-[#05070B] accent-[#087FFF]"
          />
          <span>
            I agree to the{" "}
            <Link
              href="/privacy-policy"
              className="text-[#F5F8FF] underline decoration-[#00D9FF]/50 underline-offset-4 hover:text-[#00D9FF]"
            >
              Privacy Policy
            </Link>{" "}
            and allow AIVA Labs to contact me about this enquiry.{" "}
            <span className="text-[#00D9FF]">*</span>
          </span>
        </label>
        {fieldErrors.privacyConsent ? (
          <p className="text-xs text-rose-400">{fieldErrors.privacyConsent}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          data-cursor="interactive"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#087FFF] px-7 text-xs font-semibold tracking-[0.1em] text-[#F5F8FF] uppercase shadow-[0_0_28px_rgba(8,127,255,0.38)] transition-all duration-200 hover:bg-[#1A8BFF] hover:shadow-[0_0_36px_rgba(0,217,255,0.48)] active:scale-[0.98] disabled:opacity-55 disabled:cursor-not-allowed"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Let&apos;s Build Together</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(buildEnquiryWhatsAppSummary(form))}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="interactive"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#8998AE]/25 bg-[#05070B]/70 px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/55"
        >
          <MessageCircle className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
