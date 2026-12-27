export const SITE_CONFIG = {
  name: "AIVA Labs",
  legalName: "AIVA Labs",
  founder: "Jeel Talsaniya",
  location: "Rajkot, Gujarat, India",
  tagline: "Intelligence. Innovation. Impact.",
  secondaryTagline: "Build. Automate. Scale.",
  description:
    "An AI-powered digital innovation studio delivering intelligent digital solutions, web development, automation and next-generation business experiences.",
  phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 7016090572",
  phoneHref: "tel:+917016090572",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917016090572",
  whatsappDefaultMessage:
    "Hello AIVA Labs, I am interested in your AI, web development, and automation services and would like to discuss my project.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://aivalabs.wasmer.app",
  markets: ["India", "USA", "UK"] as const,
  optionalEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "aivalabs523@gmail.com",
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
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Technology", href: "/#technology", sectionId: "technology" },
  { label: "Work", href: "/#projects", sectionId: "projects" },
  { label: "Process", href: "/#process", sectionId: "process" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
] as const;

export const SECONDARY_LINKS = [
  { label: "Services Overview", href: "/services" },
  { label: "Industry Solutions", href: "/solutions" },
  { label: "Project Portfolio", href: "/work" },
  { label: "About Studio", href: "/about" },
] as const;

export interface NetworkHub {
  id: string;
  city: string;
  region: string;
  country: string;
  role: string;
  coordinates: string;
  lat: number;
  lon: number;
  timezone: string;
  focus: string;
  isPrimary?: boolean;
}

export const NETWORK_HUBS: NetworkHub[] = [
  {
    id: "rajkot",
    city: "Rajkot",
    region: "Gujarat",
    country: "India",
    role: "Studio Headquarters",
    coordinates: "22.30° N, 70.80° E",
    lat: 22.3039,
    lon: 70.8022,
    timezone: "IST (UTC+5:30)",
    focus: "Core engineering, AI automation & leadership",
    isPrimary: true,
  },
  {
    id: "dubai",
    city: "Dubai",
    region: "Middle East",
    country: "UAE",
    role: "Remote Connectivity Corridor",
    coordinates: "25.20° N, 55.27° E",
    lat: 25.2048,
    lon: 55.2708,
    timezone: "GST (UTC+4)",
    focus: "Digital transformation & web platforms",
  },
  {
    id: "london",
    city: "London",
    region: "Europe",
    country: "United Kingdom",
    role: "Active Market Region",
    coordinates: "51.51° N, 0.13° W",
    lat: 51.5072,
    lon: -0.1276,
    timezone: "GMT / BST",
    focus: "Remote delivery for UK businesses",
  },
  {
    id: "new-york",
    city: "New York",
    region: "North America",
    country: "USA",
    role: "Active Market Region",
    coordinates: "40.71° N, 74.01° W",
    lat: 40.7128,
    lon: -74.006,
    timezone: "EST / EDT",
    focus: "Remote engineering & AI integration",
  },
  {
    id: "san-francisco",
    city: "San Francisco",
    region: "North America",
    country: "USA",
    role: "Tech Ecosystem Node",
    coordinates: "37.77° N, 122.42° W",
    lat: 37.7749,
    lon: -122.4194,
    timezone: "PST / PDT",
    focus: "Modern AI tooling & cloud stacks",
  },
  {
    id: "singapore",
    city: "Singapore",
    region: "Asia-Pacific",
    country: "Singapore",
    role: "APAC Network Relay",
    coordinates: "1.35° N, 103.82° E",
    lat: 1.3521,
    lon: 103.8198,
    timezone: "SGT (UTC+8)",
    focus: "Scalable SaaS & automation architecture",
  },
  {
    id: "tokyo",
    city: "Tokyo",
    region: "East Asia",
    country: "Japan",
    role: "Global Reach Node",
    coordinates: "35.68° N, 139.65° E",
    lat: 35.6762,
    lon: 139.6503,
    timezone: "JST (UTC+9)",
    focus: "High-precision UI & web experiences",
  },
  {
    id: "sydney",
    city: "Sydney",
    region: "Oceania",
    country: "Australia",
    role: "Global Reach Node",
    coordinates: "33.87° S, 151.21° E",
    lat: -33.8688,
    lon: 151.2093,
    timezone: "AEST (UTC+10)",
    focus: "Remote product consulting",
  },
];

export const NETWORK_ROUTES: [string, string][] = [
  ["rajkot", "london"],
  ["rajkot", "dubai"],
  ["rajkot", "singapore"],
  ["rajkot", "new-york"],
  ["rajkot", "tokyo"],
  ["dubai", "london"],
  ["london", "new-york"],
  ["new-york", "san-francisco"],
  ["singapore", "tokyo"],
  ["singapore", "sydney"],
  ["san-francisco", "tokyo"],
];

export interface NeuralCapability {
  id: string;
  code: string;
  title: string;
  shortLabel: string;
  description: string;
  tags: string[];
  serviceSlug: string;
  position: [number, number, number];
}

export const NEURAL_CAPABILITIES: NeuralCapability[] = [
  {
    id: "ai",
    code: "01",
    title: "ARTIFICIAL INTELLIGENCE",
    shortLabel: "AI Intelligence",
    description:
      "AI integrations, intelligent assistants and AI-powered solutions designed to elevate products and daily operations.",
    tags: ["AI Assistants", "LLM Integrations", "Smart Workflows"],
    serviceSlug: "ai-automation",
    position: [-2.15, 1.35, 0.45],
  },
  {
    id: "development",
    code: "02",
    title: "DEVELOPMENT",
    shortLabel: "Engineering",
    description:
      "Websites, web applications and custom software engineered with clean, scalable architecture and fast performance.",
    tags: ["Next.js", "Web Apps", "Custom Software"],
    serviceSlug: "web-development",
    position: [2.2, 1.25, -0.35],
  },
  {
    id: "automation",
    code: "03",
    title: "AUTOMATION",
    shortLabel: "Automation",
    description:
      "Business process automation and intelligent workflows that eliminate manual bottlenecks across forms, CRM and messaging.",
    tags: ["Process Flows", "API Bridges", "Lead Routing"],
    serviceSlug: "ai-automation",
    position: [-2.05, -1.35, -0.25],
  },
  {
    id: "design",
    code: "04",
    title: "DESIGN",
    shortLabel: "UI / UX",
    description:
      "UI/UX, digital experiences and modern interfaces crafted for intuitive usability, clarity and visual distinction.",
    tags: ["Interface Systems", "Interactive 3D", "Responsive UX"],
    serviceSlug: "web-development",
    position: [2.1, -1.25, 0.55],
  },
];

export const PIPELINE_STAGES = [
  {
    step: "01",
    label: "IDEA",
    title: "Concept & Opportunity",
    description:
      "Define the core business problem, user need, and target operational outcome before writing code.",
  },
  {
    step: "02",
    label: "DESIGN",
    title: "Wireframes & Systems",
    description:
      "Shape information architecture, interface hierarchy, responsive flows, and interactive visual direction.",
  },
  {
    step: "03",
    label: "DEVELOPMENT",
    title: "Engineering & Assembly",
    description:
      "Build modular Next.js frontends, typed APIs, relational data layers, and scalable cloud architecture.",
  },
  {
    step: "04",
    label: "INTELLIGENCE",
    title: "AI & Automation Layer",
    description:
      "Connect intelligent assistants, workflow triggers, document pipelines, and cross-platform API bridges.",
  },
  {
    step: "05",
    label: "SOLUTION",
    title: "Real-World Product",
    description:
      "Ship a fast, verified, client-owned digital system engineered to convert visitors and save team hours.",
  },
] as const;

export const WHY_AIVA_PILLARS = [
  {
    code: "01",
    title: "Innovation-first approach",
    description:
      "Every engagement starts with practical modern engineering — choosing tools that deliver real durability over passing trends.",
  },
  {
    code: "02",
    title: "Intelligent automation",
    description:
      "Eliminate repetitive lead handling, follow-ups, and manual data entry by connecting forms, WhatsApp, APIs, and AI.",
  },
  {
    code: "03",
    title: "Custom-built solutions",
    description:
      "Websites, operational portals, and internal software shaped around your actual workflow rather than rigid page builders.",
  },
  {
    code: "04",
    title: "Modern technology",
    description:
      "Engineered on Next.js, React, TypeScript, Tailwind CSS, and structured cloud APIs for fast load times and clean handoff.",
  },
  {
    code: "05",
    title: "Scalable architecture",
    description:
      "Modular codebases and clean data schemas ready to absorb new features, roles, catalogues, and integrations as you grow.",
  },
  {
    code: "06",
    title: "User-focused experiences",
    description:
      "Clear visual hierarchy, responsive mobile ergonomics, accessible contrast, and purposeful motion that guides action.",
  },
] as const;

export const JOURNEY_STAGES = [
  {
    step: "01",
    title: "DISCOVER",
    subtitle: "Alignment & Insight",
    summary:
      "Understand the client's business, goals and challenges through focused discovery and operational mapping.",
    details: [
      "Stakeholder & workflow audit",
      "Technical feasibility review",
      "Clear requirement framing",
    ],
  },
  {
    step: "02",
    title: "STRATEGIZE",
    subtitle: "Architecture & Plan",
    summary:
      "Identify the right technology and solution architecture with transparent scope, milestones and deliverables.",
    details: [
      "System & data architecture",
      "AI & automation mapping",
      "Milestone schedule & estimate",
    ],
  },
  {
    step: "03",
    title: "DESIGN",
    subtitle: "Experience & Direction",
    summary:
      "Create the interface, experience and visual direction tailored to brand credibility and effortless usability.",
    details: [
      "Visual direction & systems",
      "Responsive layout flows",
      "Interactive prototypes",
    ],
  },
  {
    step: "04",
    title: "DEVELOP",
    subtitle: "Build & Integrate",
    summary:
      "Build and integrate the solution with clean TypeScript code, connected APIs, and intelligent automation flows.",
    details: [
      "Full-stack engineering",
      "AI & workflow integration",
      "Clean modular codebase",
    ],
  },
  {
    step: "05",
    title: "TEST",
    subtitle: "Verify & Optimize",
    summary:
      "Audit responsiveness, accessibility, validation, edge cases, and runtime performance across desktop and mobile.",
    details: [
      "Cross-device responsive QA",
      "Form & security validation",
      "Speed & metadata checks",
    ],
  },
  {
    step: "06",
    title: "DEPLOY",
    subtitle: "Launch & Evolution",
    summary:
      "Launch, monitor and improve the final product with production setup, SEO readiness and dependable ongoing support.",
    details: [
      "Production cloud launch",
      "SEO, SSL & monitoring",
      "Iterative support & scaling",
    ],
  },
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

export const PROCESS_STAGES = JOURNEY_STAGES.map((stage) => ({
  step: stage.step,
  title: stage.title,
  summary: stage.summary,
}));

export const HOME_FAQS = [
  {
    question: "What services does AIVA Labs provide?",
    answer:
      "AIVA Labs provides website development, AI and workflow automation, custom software development, UI/UX and digital experiences, business management solutions, data analytics dashboards, and ongoing technical support.",
  },
  {
    question: "How much does a business website cost?",
    answer:
      "Project pricing depends on scope, number of pages, interactive tools, integrations, and custom functionality. After a short discovery call to understand your requirements, we share a transparent, itemized quotation.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. While headquartered in Rajkot, Gujarat, India, AIVA Labs collaborates remotely with clients in the USA, the UK, and other international regions.",
  },
  {
    question: "Can you automate existing business processes?",
    answer:
      "Yes. We connect forms, WhatsApp enquiries, emails, spreadsheets, and APIs—and build AI assistants or document workflows—so repetitive manual tasks run automatically.",
  },
] as const;
