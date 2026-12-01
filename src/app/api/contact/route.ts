import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import crypto from "crypto";
import { buildWhatsAppUrl } from "@/data/site";
import {
  buildEnquiryWhatsAppSummary,
  escapeHtml,
  normalizeAndValidateContact,
} from "@/lib/contactValidation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const DUPLICATE_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const MIN_FORM_TIME_MS = 2000;

const ipHits = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string, now: number): boolean {
  const existing = (ipHits.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, existing);
    return true;
  }
  existing.push(now);
  ipHits.set(ip, existing);
  return false;
}

function isDuplicateSubmission(signature: string, now: number): boolean {
  for (const [key, ts] of recentSubmissions.entries()) {
    if (now - ts > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
  const previous = recentSubmissions.get(signature);
  if (previous && now - previous < DUPLICATE_WINDOW_MS) {
    return true;
  }
  return false;
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  const ip = getClientIp(request);

  if (isRateLimited(ip, now)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiry attempts from this network. Please wait a few minutes or contact us directly on WhatsApp.",
        whatsappUrl: buildWhatsAppUrl(),
      },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const { clean, errors } = normalizeAndValidateContact(body);

  // Honeypot spam trap
  if (clean.honeypot && clean.honeypot.length > 0) {
    return NextResponse.json(
      { ok: false, error: "Unable to process enquiry." },
      { status: 400 }
    );
  }

  // Timing check against automated instant bot posts
  if (
    typeof clean.formLoadedAt === "number" &&
    now - clean.formLoadedAt < MIN_FORM_TIME_MS
  ) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please take a moment to review your details and submit again.",
      },
      { status: 400 }
    );
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please correct the highlighted form fields.",
        fieldErrors: errors,
      },
      { status: 400 }
    );
  }

  const submissionHash = crypto
    .createHash("sha256")
    .update(
      `${clean.email}|${clean.mobile}|${clean.requiredService}|${clean.requirements}`
    )
    .digest("hex");

  if (isDuplicateSubmission(submissionHash, now)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "A matching enquiry was already submitted recently. If you need immediate assistance, please reach out on WhatsApp.",
        whatsappUrl: buildWhatsAppUrl(buildEnquiryWhatsAppSummary(clean)),
      },
      { status: 409 }
    );
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const rawHost = process.env.SMTP_HOST?.trim();
  const smtpHost =
    rawHost ||
    (smtpUser?.toLowerCase().endsWith("@gmail.com")
      ? "smtp.gmail.com"
      : undefined);
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;
  const rawPass = process.env.SMTP_PASS?.trim();
  const smtpPass =
    smtpHost === "smtp.gmail.com" && rawPass
      ? rawPass.replace(/\s+/g, "")
      : rawPass;
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;
  const smtpFrom = process.env.SMTP_FROM?.trim() || smtpUser;

  const whatsappUrl = buildWhatsAppUrl(buildEnquiryWhatsAppSummary(clean));

  if (!smtpHost || !smtpUser || !smtpPass || !contactToEmail) {
    return NextResponse.json(
      {
        ok: false,
        code: "SMTP_NOT_CONFIGURED",
        error:
          "Email delivery is not currently configured on this server. Your enquiry was not discarded—please send it directly via WhatsApp below or call +91 7016090572.",
        whatsappUrl,
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `New AIVA Labs Enquiry: ${clean.requiredService} — ${clean.fullName}`;
    const textBody = [
      "New Project Enquiry — AIVA Labs",
      "---------------------------------",
      `Full Name: ${clean.fullName}`,
      `Business Name: ${clean.businessName || "Not provided"}`,
      `Email Address: ${clean.email}`,
      `Mobile Number: ${clean.mobile}`,
      `Country: ${clean.country || "Not provided"}`,
      `Required Service: ${clean.requiredService}`,
      `Estimated Budget: ${clean.estimatedBudget || "Not specified"}`,
      `Preferred Contact Method: ${clean.preferredContact || "Not specified"}`,
      "",
      "Project Requirements:",
      clean.requirements,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #090F1B; line-height: 1.5; max-width: 640px;">
        <h2 style="margin-bottom: 16px; color: #090F1B;">New Project Enquiry — AIVA Labs</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Full Name</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(clean.fullName)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Business Name</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(clean.businessName || "Not provided")}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Email Address</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(clean.email)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Mobile Number</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(clean.mobile)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Country</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(clean.country || "Not provided")}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Required Service</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(clean.requiredService)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Estimated Budget</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(clean.estimatedBudget || "Not specified")}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">Preferred Contact</td><td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(clean.preferredContact || "Not specified")}</td></tr>
        </table>
        <h3 style="margin-top: 20px; margin-bottom: 8px; color: #090F1B;">Project Requirements</h3>
        <p style="white-space: pre-wrap; background: #f8fafc; padding: 12px; border-radius: 6px; border: 1px solid #e2e8f0;">${escapeHtml(clean.requirements)}</p>
      </div>
    `;

    await transporter.sendMail({
      from: smtpFrom,
      to: contactToEmail,
      replyTo: clean.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    recentSubmissions.set(submissionHash, now);

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you. Your project enquiry has been delivered successfully. Our team will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("SMTP enquiry delivery failed:", error);
    return NextResponse.json(
      {
        ok: false,
        code: "SMTP_DELIVERY_FAILED",
        error:
          "We could not deliver your email right now due to a mail server error. Your enquiry was not discarded—please send it via WhatsApp below or call +91 7016090572.",
        whatsappUrl,
      },
      { status: 502 }
    );
  }
}
