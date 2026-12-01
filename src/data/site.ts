export const SITE_CONFIG = {
  name: "AIVA Labs",
  legalName: "AIVA Labs",
  founder: "Jeel Talsaniya",
  location: "Rajkot, Gujarat, India",
  tagline: "Build. Automate. Scale.",
  description:
    "AIVA Labs is a founder-led digital engineering studio specializing in high-performance websites, custom software, AI workflow automation, and practical business systems.",
  phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 7016090572",
  phoneHref: "tel:+917016090572",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917016090572",
  whatsappDefaultMessage:
    "Hello AIVA Labs, I am interested in your digital services and would like to discuss my business requirements.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  markets: ["India", "USA", "UK"] as const,
  optionalEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  socialLinks: [
    {
      name: "LinkedIn",
      href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    },
    {
      name: "Instagram",
      href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    },
    {
      name: "GitHub",
      href: process.env.NEXT_PUBLIC_GITHUB_URL || "",
    },
  ].filter((item) => Boolean(item.href)),
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage || SITE_CONFIG.whatsappDefaultMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export const PRIMARY_NAV = [
  { label: "Home", href: "/" },
  { label: "What we build", href: "/services" },
  { label: "By industry", href: "/solutions" },
  { label: "Our work", href: "/work" },
  { label: "About", href: "/about" },
] as const;

export const WHY_AIVA_ITEMS = [
  {
    title: "Custom-built solutions",
    description:
      "Every website, automation flow, and software module is engineered around your actual operations rather than forced into rigid templates.",
  },
  {
    title: "Business-focused development",
    description:
      "We prioritize measurable operational clarity—reducing manual bottlenecks, improving enquiry conversion, and keeping workflows intuitive.",
  },
  {
    title: "Modern technologies",
    description:
      "Built on reliable, industry-standard stacks including Next.js, TypeScript, modern APIs, and structured automation tooling.",
  },
  {
    title: "Scalable architecture",
    description:
      "Clean, modular codebases structured so new features, integrations, and business tools can be added cleanly over time.",
  },
  {
    title: "Transparent communication",
    description:
      "Clear scope breakdowns, direct technical collaboration, and honest timelines from initial discovery through launch.",
  },
  {
    title: "Affordable and flexible solutions",
    description:
      "Phased delivery options tailored to growing businesses—start with core digital essentials and expand as requirements evolve.",
  },
  {
    title: "Ongoing technical support",
    description:
      "Dependable post-launch maintenance, security updates, performance tuning, and hosting assistance when you need it.",
  },
] as const;

export const PROCESS_STAGES = [
  {
    step: "01",
    title: "Discovery",
    summary:
      "Understand your business model, operational pain points, target audience, and technical requirements.",
  },
  {
    step: "02",
    title: "Planning",
    summary:
      "Define project scope, architecture, information structure, and practical milestone deliverables.",
  },
  {
    step: "03",
    title: "Design",
    summary:
      "Craft responsive interfaces, clear visual hierarchy, and user journeys tailored to your brand.",
  },
  {
    step: "04",
    title: "Development",
    summary:
      "Build clean, maintainable frontend, backend, and automation systems using modern engineering standards.",
  },
  {
    step: "05",
    title: "Testing",
    summary:
      "Verify responsiveness, form validation, security controls, SEO metadata, and cross-device performance.",
  },
  {
    step: "06",
    title: "Launch",
    summary:
      "Deploy to production hosting, configure domain, SSL, search indexing, and final live checks.",
  },
  {
    step: "07",
    title: "Support",
    summary:
      "Provide ongoing maintenance, updates, troubleshooting, and iterative improvements as your business grows.",
  },
] as const;

export const HOME_FAQS = [
  {
    question: "What services does AIVA Labs provide?",
    answer:
      "AIVA Labs provides website development, AI and workflow automation, custom software development, industry-specific business management solutions, data analytics dashboards, and ongoing website maintenance and support.",
  },
  {
    question: "How much does a business website cost?",
    answer:
      "Project pricing depends on scope, number of pages, interactive tools, integrations, and custom functionality. After a short discovery call to understand your requirements, we share a transparent, itemized quotation.",
  },
  {
    question: "How long does development take?",
    answer:
      "Timelines vary based on complexity—a focused business website requires less time than a multi-module custom software application or automation suite. We provide a realistic milestone schedule once requirements are finalized.",
  },
  {
    question: "Do you provide custom software?",
    answer:
      "Yes. We engineer custom CRM systems, ERP workflows, billing and inventory tools, booking systems, and tailored web applications designed around your internal processes.",
  },
  {
    question: "Can you automate existing business processes?",
    answer:
      "Yes. We connect forms, WhatsApp enquiries, emails, spreadsheets, and APIs—and build AI assistants or document workflows—so repetitive manual tasks run automatically.",
  },
  {
    question: "Do you provide hosting and maintenance?",
    answer:
      "We assist with domain and hosting setup and provide ongoing technical maintenance, content updates, bug fixes, security checks, and speed optimization.",
  },
  {
    question: "Can you redesign an existing website?",
    answer:
      "Yes. We modernize outdated websites for mobile responsiveness, cleaner brand presentation, faster page loading, stronger SEO structure, and better lead capture.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. While serving businesses across Gujarat and India, AIVA Labs collaborates remotely with clients in the USA, the UK, and other international regions.",
  },
] as const;
