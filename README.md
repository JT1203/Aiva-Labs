# AIVA Labs — Official Agency Website

**Build. Automate. Scale.**

Official digital agency website for **AIVA Labs**, built with Next.js (App Router), React, TypeScript, Tailwind CSS, Motion, Lucide Icons, Next.js Route Handlers, and Nodemailer.

---

## Key Features & Routes

- `/` — Homepage (Hero, 6 Core Services, Featured Work: Jeel Elegant Surfaces, 10 Industry Solutions explorer, Why AIVA Labs, 7-Stage Process Timeline, FAQ, Final CTA, Footer)
- `/services` — Complete service catalogue
- `/services/web-development` — Website Development
- `/services/ai-automation` — AI & Workflow Automation
- `/services/custom-software` — Custom Software Development
- `/services/business-solutions` — Business Management Solutions
- `/services/data-analytics` — Data Analytics & Dashboards
- `/services/maintenance` — Website Maintenance & Support
- `/solutions` — Industry-specific digital solutions (Restaurants, Gyms, Salons, Flooring & Interiors, General Business)
- `/work` — Official portfolio showcasing **Jeel Elegant Surfaces** (`AIVA-PRJ-001`)
- `/work/jeel-elegant-surfaces` — Detailed case study with live website link and desktop/mobile screenshots
- `/about` — Agency overview, mission, vision, and core values
- `/contact` — Validated project enquiry form with SMTP delivery, spam protection, rate limiting, and WhatsApp fallback
- `/privacy-policy` & `/terms-and-conditions` — Legal pages
- `/sitemap.xml` & `/robots.txt` — Dynamic SEO sitemap and crawler directives

---

## Local Installation

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Environment Configuration

Copy `.env.example` to `.env.local` and configure as needed:

- `NEXT_PUBLIC_SITE_URL` — Canonical production domain (e.g., `https://aivalabs.in`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Digits-only WhatsApp number (default `917016090572`)
- `NEXT_PUBLIC_CONTACT_PHONE` — Display phone number (default `+91 7016090572`)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_TO_EMAIL` — SMTP credentials for Nodemailer enquiry delivery
- `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_META_PIXEL_ID` — Optional analytics & Search Console verification (inactive when empty)
- `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_GITHUB_URL` — Optional verified email and social links

> **Note on Enquiry Delivery:** If SMTP is not configured or email delivery fails, the `/api/contact` route returns a non-success response (`503`/`502`) with a pre-filled WhatsApp fallback link so no enquiry is silently discarded.

---

## Brand Logo & Favicon

The official AIVA Labs logo is stored at `public/brand/logo.png` (rendered via `src/components/AivaLogo.tsx`) and used as the application favicon at `src/app/icon.png`.

---

## Production Build

```bash
npm run build
npm start
```

---

## Hosting & Deployment

This application can be deployed on any Node.js / Next.js compatible platform (such as Vercel, Hostinger Node.js hosting, Railway, or a Linux VPS with PM2 + Nginx):

1. Set all required environment variables (especially `NEXT_PUBLIC_SITE_URL` and `SMTP_*` variables) in your hosting dashboard.
2. Run `npm ci` (or `npm install`) followed by `npm run build`.
3. Start the production server with `npm start` (default port `3000`) behind HTTPS.
