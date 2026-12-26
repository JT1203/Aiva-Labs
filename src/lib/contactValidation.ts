export const CONTACT_SERVICE_OPTIONS = [
  "Website & Web App Development",
  "AI Solutions & Integration",
  "Business Automation",
  "UI/UX & Digital Experiences",
  "Custom Software Solutions",
  "Website Development",
  "AI Automation",
  "Custom Software",
  "Business Management System",
  "Data Analytics",
  "Website Redesign",
  "Maintenance",
  "Other",
] as const;

export const PREFERRED_CONTACT_METHODS = [
  "Phone Call",
  "WhatsApp",
  "Email",
] as const;

export const BUDGET_OPTIONS = [
  "Not sure yet / Need consultation",
  "Under ₹25,000 / $500",
  "₹25,000 – ₹75,000 / $500 – $1,500",
  "₹75,000 – ₹2,00,000 / $1,500 – $4,000",
  "₹2,00,000+ / $4,000+",
] as const;

export interface ContactPayload {
  fullName: string;
  businessName: string;
  email: string;
  mobile: string;
  country: string;
  requiredService: string;
  estimatedBudget: string;
  requirements: string;
  preferredContact: string;
  privacyConsent: boolean;
  honeypot?: string;
  formLoadedAt?: number;
}

export type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+]?[0-9\s\-().]{7,20}$/;

export function sanitizeSingleLine(value: unknown, maxLen = 160): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function sanitizeMultiline(value: unknown, maxLen = 3000): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLen);
}

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function normalizeAndValidateContact(raw: Partial<ContactPayload>): {
  clean: ContactPayload;
  errors: FieldErrors;
} {
  const clean: ContactPayload = {
    fullName: sanitizeSingleLine(raw.fullName, 120),
    businessName: sanitizeSingleLine(raw.businessName, 140),
    email: sanitizeSingleLine(raw.email, 160).toLowerCase(),
    mobile: sanitizeSingleLine(raw.mobile, 30),
    country: sanitizeSingleLine(raw.country, 80),
    requiredService: sanitizeSingleLine(raw.requiredService, 80),
    estimatedBudget: sanitizeSingleLine(raw.estimatedBudget, 80),
    requirements: sanitizeMultiline(raw.requirements, 3000),
    preferredContact: sanitizeSingleLine(raw.preferredContact, 40),
    privacyConsent: Boolean(raw.privacyConsent),
    honeypot: sanitizeSingleLine(raw.honeypot, 120),
    formLoadedAt:
      typeof raw.formLoadedAt === "number" ? raw.formLoadedAt : undefined,
  };

  const errors: FieldErrors = {};

  if (clean.fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!clean.email || !EMAIL_REGEX.test(clean.email)) {
    errors.email = "Please enter a valid email address.";
  }

  const digitsCount = clean.mobile.replace(/\D/g, "").length;
  if (!clean.mobile || !PHONE_REGEX.test(clean.mobile) || digitsCount < 7) {
    errors.mobile =
      "Please enter a valid mobile number including country code if applicable.";
  }

  if (
    !clean.requiredService ||
    !CONTACT_SERVICE_OPTIONS.includes(
      clean.requiredService as (typeof CONTACT_SERVICE_OPTIONS)[number]
    )
  ) {
    errors.requiredService = "Please select a required service.";
  }

  if (clean.requirements.length < 15) {
    errors.requirements =
      "Please describe your project requirements (at least 15 characters).";
  }

  if (!clean.privacyConsent) {
    errors.privacyConsent =
      "Please accept the Privacy Policy so we can process your enquiry.";
  }

  return { clean, errors };
}

export function buildEnquiryWhatsAppSummary(payload: Partial<ContactPayload>): string {
  const lines = [
    "Hello AIVA Labs, I would like to discuss a project enquiry.",
    payload.fullName ? `Name: ${payload.fullName}` : "",
    payload.businessName ? `Business: ${payload.businessName}` : "",
    payload.requiredService ? `Service: ${payload.requiredService}` : "",
    payload.mobile ? `Mobile: ${payload.mobile}` : "",
    payload.email ? `Email: ${payload.email}` : "",
    payload.country ? `Country: ${payload.country}` : "",
    payload.estimatedBudget ? `Estimated Budget: ${payload.estimatedBudget}` : "",
    payload.requirements ? `Requirements: ${payload.requirements}` : "",
  ].filter(Boolean);

  return lines.join("\n");
}
