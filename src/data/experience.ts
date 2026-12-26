export type ServiceModuleVariant =
  | "web-app"
  | "ai-neural"
  | "automation"
  | "ui-ux"
  | "custom-software";

export interface ServiceModule {
  id: string;
  code: string;
  variant: ServiceModuleVariant;
  title: string;
  shortTitle: string;
  description: string;
  extendedOverview: string;
  contactServiceValue: string;
  routeSlug: string;
  accentLabel: string;
  highlights: string[];
  deliverables: string[];
  useCases: {
    title: string;
    detail: string;
  }[];
}

export const SERVICE_MODULES: ServiceModule[] = [
  {
    id: "web-app-development",
    code: "01",
    variant: "web-app",
    title: "Website & Web App Development",
    shortTitle: "Web Platforms",
    accentLabel: "INTERFACE · ARCHITECTURE · SPEED",
    description:
      "We design and develop modern, responsive digital platforms that help businesses establish a powerful online presence.",
    extendedOverview:
      "Every web platform we build is crafted from the ground up with Next.js, React, and TypeScript—combining sharp visual storytelling, responsive ergonomics across mobile and desktop, structured SEO metadata, and fast production performance.",
    contactServiceValue: "Website Development",
    routeSlug: "web-development",
    highlights: [
      "Business & corporate websites",
      "Interactive web applications",
      "E-commerce & product catalogues",
      "SEO-structured responsive builds",
    ],
    deliverables: [
      "Custom responsive frontend across desktop, tablet, and mobile viewports",
      "Semantic HTML, Open Graph tags, sitemap, and Schema.org structured data",
      "Validated enquiry capture, WhatsApp deep links, and fast media delivery",
      "Clean, modular codebase owned completely by your business",
    ],
    useCases: [
      {
        title: "Digital Showrooms",
        detail:
          "Interactive product catalogues, visualizers, and cost estimators that convert browsing into direct enquiries.",
      },
      {
        title: "Modern Redesigns",
        detail:
          "Transforming dated websites into fast, authoritative digital experiences engineered for clarity.",
      },
      {
        title: "SaaS & Client Portals",
        detail:
          "Authenticated web applications built with modern React state, API layers, and role-based workflows.",
      },
    ],
  },
  {
    id: "ai-solutions",
    code: "02",
    variant: "ai-neural",
    title: "AI Solutions & Integration",
    shortTitle: "AI Integration",
    accentLabel: "MODELS · ASSISTANTS · INTELLIGENCE",
    description:
      "We integrate artificial intelligence into business operations, products and digital experiences.",
    extendedOverview:
      "We bridge practical business needs with modern AI capabilities—building context-aware assistants, automated content/image pipelines, document intelligence flows, and secure server-side API proxies with strict credential protection.",
    contactServiceValue: "AI Automation",
    routeSlug: "ai-automation",
    highlights: [
      "AI assistants & chatbots",
      "Secure LLM API integrations",
      "Document & brief processing",
      "AI-powered product workflows",
    ],
    deliverables: [
      "Server-side AI integration architecture protecting API keys and quotas",
      "Business-specific assistants grounded in verified documentation and data",
      "Automated extraction, drafting, summarization, and classification flows",
      "Clear fallback handling, latency optimization, and usage boundaries",
    ],
    useCases: [
      {
        title: "Smart Customer Assistance",
        detail:
          "Answer enquiries, qualify project needs, and guide users smoothly toward booking or contact.",
      },
      {
        title: "Multi-Modal Content Pipelines",
        detail:
          "Unite brand rules, copy generation, visual synthesis, and scheduling in one AI studio.",
      },
      {
        title: "Operational Knowledge Access",
        detail:
          "Help teams query product catalogues, SOPs, and internal records through natural language.",
      },
    ],
  },
  {
    id: "business-automation",
    code: "03",
    variant: "automation",
    title: "Business Automation",
    shortTitle: "Automation",
    accentLabel: "WORKFLOWS · APIS · PRECISION",
    description:
      "We simplify repetitive operations through intelligent automation and connected systems.",
    extendedOverview:
      "Manual copy-pasting, missed follow-ups, and disconnected tools slow down growing teams. We connect your forms, WhatsApp messages, emails, databases, and third-party APIs into dependable automated pipelines that run quietly in the background.",
    contactServiceValue: "AI Automation",
    routeSlug: "ai-automation",
    highlights: [
      "Lead capture & instant routing",
      "Email & WhatsApp notifications",
      "Cross-platform API syncs",
      "Automated reporting triggers",
    ],
    deliverables: [
      "End-to-end mapped automation pipelines tailored to daily operations",
      "Retry-safe webhook and API connections with clean error alerts",
      "Automated renewal reminders, receipts, and status notifications",
      "Documentation so your team has full clarity over every trigger",
    ],
    useCases: [
      {
        title: "Zero-Delay Lead Handling",
        detail:
          "Route new enquiries straight into email alerts, WhatsApp summaries, and tracking records.",
      },
      {
        title: "Hospitality & Service Flows",
        detail:
          "Connect QR ordering, appointment reminders, and membership renewals without manual follow-up.",
      },
      {
        title: "Back-Office Integration",
        detail:
          "Synchronize web forms, spreadsheets, billing records, and analytics views automatically.",
      },
    ],
  },
  {
    id: "ui-ux-experiences",
    code: "04",
    variant: "ui-ux",
    title: "UI/UX & Digital Experiences",
    shortTitle: "UI/UX Design",
    accentLabel: "SYSTEMS · MOTION · CRAFT",
    description:
      "We create intuitive, visually sophisticated digital experiences that put usability first.",
    extendedOverview:
      "Great design balances unmistakable craft with effortless clarity. We architect cohesive design systems, responsive interaction patterns, tactile micro-animations, and purposeful 3D visuals that elevate brand perception without sacrificing usability.",
    contactServiceValue: "Website Development",
    routeSlug: "web-development",
    highlights: [
      "UI/UX interface architecture",
      "Design systems & tokens",
      "Interactive motion & 3D",
      "Mobile-first usability",
    ],
    deliverables: [
      "Cohesive visual language spanning typography, color, spacing, and components",
      "Accessible contrast, keyboard navigation, and reduced-motion fallbacks",
      "Interactive prototypes validating flows before full engineering",
      "Polished responsive experiences built for both desktop and mobile visitors",
    ],
    useCases: [
      {
        title: "Flagship Brand Experiences",
        detail:
          "Cinematic web presence combining sharp editorial structure with smooth 3D storytelling.",
      },
      {
        title: "Product Interface Redesigns",
        detail:
          "Simplifying complex dashboards and operational portals into calm, intuitive workspaces.",
      },
      {
        title: "Interactive Product Explorers",
        detail:
          "Guiding users through multi-option catalogues, estimators, and configuration flows.",
      },
    ],
  },
  {
    id: "custom-software",
    code: "05",
    variant: "custom-software",
    title: "Custom Software Solutions",
    shortTitle: "Custom Software",
    accentLabel: "MODULAR · SECURE · SCALABLE",
    description:
      "We engineer tailored software solutions designed around real business requirements.",
    extendedOverview:
      "When off-the-shelf software forces awkward workarounds, bespoke tools unlock real speed. We design role-based web applications—covering CRM, inventory, QR dining floors, gym portals, booking tools, and executive dashboards—built cleanly for growth.",
    contactServiceValue: "Custom Software",
    routeSlug: "custom-software",
    highlights: [
      "Role-based web portals",
      "CRM, billing & inventory",
      "Booking & QR management",
      "Analytics & reporting suites",
    ],
    deliverables: [
      "Structured relational data models and modular API architecture",
      "Role-scoped dashboards for owners, staff, trainers, or customers",
      "Security-first validation, rate limiting, and row-level access controls",
      "Long-term maintainability with clean TypeScript documentation",
    ],
    useCases: [
      {
        title: "Industry Operations Portals",
        detail:
          "Purpose-built platforms for gyms, restaurants, salons, showrooms, and service providers.",
      },
      {
        title: "Internal Management Tools",
        detail:
          "Unifying client pipelines, project tracking, receipts, and daily records under one login.",
      },
      {
        title: "Performance Dashboards",
        detail:
          "Structuring operational data into clear executive reporting and KPI views.",
      },
    ],
  },
];
