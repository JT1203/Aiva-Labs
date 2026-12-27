export type ServiceModuleVariant =
  | "ai-neural"
  | "web-app"
  | "automation"
  | "custom-software"
  | "ui-ux"
  | "ai-tools";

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
    id: "ai-solutions",
    code: "01",
    variant: "ai-neural",
    title: "AI Solutions",
    shortTitle: "AI Solutions",
    accentLabel: "MODELS · ASSISTANTS · INTELLIGENCE",
    description:
      "Context-aware AI integrations, intelligent assistants, and document pipelines engineered safely for daily operations.",
    extendedOverview:
      "We bridge practical business needs with modern AI capabilities — building context-aware assistants, automated content pipelines, document intelligence flows, and secure server-side API proxies with strict credential protection.",
    contactServiceValue: "AI Solutions & Integration",
    routeSlug: "ai-automation",
    highlights: [
      "AI assistants & chatbots",
      "Secure LLM API integrations",
      "Document & brief processing",
      "Knowledge base querying",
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
    id: "website-development",
    code: "02",
    variant: "web-app",
    title: "Website Development",
    shortTitle: "Web Development",
    accentLabel: "ARCHITECTURE · PERFORMANCE · SEO",
    description:
      "Fast, responsive business websites, interactive catalogues, and web platforms built cleanly with Next.js and TypeScript.",
    extendedOverview:
      "Every web platform we build is crafted from the ground up with Next.js, React, and TypeScript — combining sharp visual storytelling, responsive ergonomics across mobile and desktop, structured SEO metadata, and fast production performance.",
    contactServiceValue: "Website & Web App Development",
    routeSlug: "web-development",
    highlights: [
      "Business & corporate websites",
      "Interactive product catalogues",
      "Cost estimators & configurators",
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
    id: "business-automation",
    code: "03",
    variant: "automation",
    title: "Business Automation",
    shortTitle: "Automation",
    accentLabel: "WORKFLOWS · APIS · PRECISION",
    description:
      "Connected pipelines linking web forms, WhatsApp enquiries, email alerts, CRM records, and third-party APIs.",
    extendedOverview:
      "Manual copy-pasting, missed follow-ups, and disconnected tools slow down growing teams. We connect your forms, WhatsApp messages, emails, databases, and third-party APIs into dependable automated pipelines that run quietly in the background.",
    contactServiceValue: "Business Automation",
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
    id: "custom-software-development",
    code: "04",
    variant: "custom-software",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    accentLabel: "MODULAR · SECURE · SCALABLE",
    description:
      "Role-based web portals for CRM, billing, QR dining floors, gym operations, booking workflows, and internal management.",
    extendedOverview:
      "When off-the-shelf software forces awkward workarounds, bespoke tools unlock real speed. We design role-based web applications — covering CRM, inventory, QR dining floors, gym portals, booking tools, and executive dashboards — built cleanly for growth.",
    contactServiceValue: "Custom Software Solutions",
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
  {
    id: "digital-experiences",
    code: "05",
    variant: "ui-ux",
    title: "Digital Experiences",
    shortTitle: "Digital Experiences",
    accentLabel: "SYSTEMS · MOTION · CRAFT",
    description:
      "Intuitive UI/UX design systems, purposeful motion choreography, and interactive WebGL experiences that stand apart.",
    extendedOverview:
      "Great design balances unmistakable craft with effortless clarity. We architect cohesive design systems, responsive interaction patterns, tactile micro-animations, and purposeful 3D visuals that elevate brand perception without sacrificing usability.",
    contactServiceValue: "UI/UX & Digital Experiences",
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
    id: "ai-powered-business-tools",
    code: "06",
    variant: "ai-tools",
    title: "AI-Powered Business Tools",
    shortTitle: "AI Business Tools",
    accentLabel: "DASHBOARDS · COPILOTS · INSIGHTS",
    description:
      "Purpose-built internal tools combining structured data dashboards, quoting estimators, and smart operational helpers.",
    extendedOverview:
      "We turn fragmented spreadsheets and manual calculators into focused web tools tailored to your team — combining clean dashboards, intelligent quoting helpers, automated summaries, and clear operational reporting.",
    contactServiceValue: "Data Analytics",
    routeSlug: "data-analytics",
    highlights: [
      "Interactive quoting & estimators",
      "Operational KPI dashboards",
      "Smart document generators",
      "Team utility web apps",
    ],
    deliverables: [
      "Dedicated browser-based internal tools scoped to one high-impact workflow",
      "Clean executive summary views with exportable records and clear metrics",
      "Safe role access and straightforward onboarding for non-technical staff",
      "Modular foundations ready for future AI features and API connections",
    ],
    useCases: [
      {
        title: "Quotation & Cost Calculators",
        detail:
          "Let sales teams or customers estimate material, area, and installation scope in seconds.",
      },
      {
        title: "Executive Reporting Portals",
        detail:
          "Bring membership, collection, renewal, and enquiry totals into one clear view.",
      },
      {
        title: "Internal Team Utilities",
        detail:
          "Replace error-prone manual sheets with validated forms and automated summaries.",
      },
    ],
  },
];
