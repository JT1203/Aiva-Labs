export type ServiceIconName =
  | "globe"
  | "cpu"
  | "code"
  | "layers"
  | "bar-chart"
  | "shield-check";

export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  overview: string;
  icon: ServiceIconName;
  capabilities: string[];
  deliverables: string[];
  useCases: {
    title: string;
    detail: string;
  }[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "web-development",
    code: "01",
    title: "Website Development",
    shortTitle: "Website Development",
    tagline: "Fast, conversion-focused websites built for modern businesses.",
    summary:
      "Responsive, SEO-ready business, corporate, portfolio, and e-commerce websites engineered for speed, clarity, and direct lead generation.",
    overview:
      "Your website is often the first place prospective customers evaluate your credibility. We design and engineer custom websites from the ground up—combining clear messaging, responsive layouts, structured SEO metadata, and fast page performance without bloated templates.",
    icon: "globe",
    capabilities: [
      "Business websites",
      "Corporate websites",
      "Portfolio websites",
      "E-commerce websites",
      "Landing pages",
      "Website redesign",
      "Responsive development",
      "SEO-friendly websites",
    ],
    deliverables: [
      "Custom responsive UI across mobile, tablet, and desktop viewports",
      "Semantic HTML architecture, Open Graph tags, XML sitemap, and schema markup",
      "Direct enquiry capture via validated contact forms and WhatsApp deep links",
      "Performance optimization targeting fast initial load and clean Core Web Vitals",
    ],
    useCases: [
      {
        title: "Product & Service Showcases",
        detail:
          "Structured catalogues, interactive tools, and clear enquiry pathways for regional and national businesses.",
      },
      {
        title: "Modern Website Redesigns",
        detail:
          "Upgrading legacy or slow websites into accessible, mobile-first web experiences.",
      },
      {
        title: "High-Intent Landing Pages",
        detail:
          "Focused campaign pages built to convert search and social traffic into qualified enquiries.",
      },
    ],
    seoTitle: "Website Development Services | AIVA Labs",
    seoDescription:
      "Custom business websites, corporate sites, e-commerce, landing pages, and SEO-friendly responsive web development by AIVA Labs in Rajkot, Gujarat and worldwide.",
    keywords: [
      "Website development company in Rajkot",
      "Website development company in Ahmedabad",
      "Business website development",
      "Responsive web development",
    ],
  },
  {
    slug: "ai-automation",
    code: "02",
    title: "AI & Workflow Automation",
    shortTitle: "AI & Automation",
    tagline: "Intelligent workflows that eliminate repetitive manual tasks.",
    summary:
      "Practical AI assistants, automated lead routing, customer support flows, email triggers, and API integrations tailored to daily operations.",
    overview:
      "Automation only delivers value when it fits how your team actually works. AIVA Labs designs reliable AI and workflow automation pipelines that connect your forms, messaging channels, documents, and internal tools—reducing response delays and manual data entry.",
    icon: "cpu",
    capabilities: [
      "AI chatbots",
      "AI business assistants",
      "Workflow automation",
      "Lead management automation",
      "Customer support automation",
      "Email automation",
      "API integrations",
      "Document processing",
    ],
    deliverables: [
      "Automated lead capture routing into email, notifications, or structured sheets",
      "Context-aware AI assistants trained on verified business documentation",
      "Cross-platform API bridges syncing orders, enquiries, and customer updates",
      "Document extraction and structured summarization workflows",
    ],
    useCases: [
      {
        title: "Instant Enquiry Response",
        detail:
          "Acknowledge customer enquiries immediately, qualify requirements, and notify your team without manual follow-up.",
      },
      {
        title: "Internal Knowledge Assistants",
        detail:
          "Help staff query product catalogues, pricing policies, or SOPs through a guided conversational interface.",
      },
      {
        title: "Back-Office Syncing",
        detail:
          "Eliminate copy-paste work between web forms, invoicing tools, and email updates.",
      },
    ],
    seoTitle: "AI & Workflow Automation Services | AIVA Labs",
    seoDescription:
      "AI automation agency in Gujarat building practical AI chatbots, workflow automation, lead management, email automation, and API integrations.",
    keywords: [
      "AI automation agency in Gujarat",
      "Business automation services",
      "AI chatbots for business",
      "Workflow automation development",
    ],
  },
  {
    slug: "custom-software",
    code: "03",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    tagline: "Tailored software systems engineered around your exact workflows.",
    summary:
      "Custom CRM, ERP, billing, inventory, booking, and employee management web applications built for long-term reliability.",
    overview:
      "Off-the-shelf software often forces teams into awkward workarounds or recurring per-seat fees for features they never use. We build bespoke web applications designed around your exact operational rules, roles, and reporting needs.",
    icon: "code",
    capabilities: [
      "CRM systems",
      "ERP systems",
      "Billing systems",
      "Inventory management",
      "Booking systems",
      "Employee management",
      "Custom web applications",
    ],
    deliverables: [
      "Role-based web application architecture tailored to your staff workflows",
      "Clean data models and modular APIs prepared for future module expansion",
      "Exportable records, operational logs, and automated status notifications",
      "Security-first input validation, access boundaries, and maintainable TypeScript code",
    ],
    useCases: [
      {
        title: "Operations & Inventory Control",
        detail:
          "Track stock movement, supplier orders, and billing workflows in one unified interface.",
      },
      {
        title: "Custom Lead & Client Pipelines",
        detail:
          "Manage enquiries, site visits, proposals, and follow-up schedules without spreadsheet clutter.",
      },
      {
        title: "Scheduling & Resource Booking",
        detail:
          "Coordinate appointments, bookings, and staff allocations cleanly across locations.",
      },
    ],
    seoTitle: "Custom Software Development | AIVA Labs",
    seoDescription:
      "Custom CRM, ERP, billing, inventory, booking, and tailored web application development by AIVA Labs.",
    keywords: [
      "Custom software development",
      "Custom CRM development",
      "Inventory management software",
      "Web application development India",
    ],
  },
  {
    slug: "business-solutions",
    code: "04",
    title: "Business Management Solutions",
    shortTitle: "Business Solutions",
    tagline: "Purpose-built digital systems for specialized industries.",
    summary:
      "Focused operational software for restaurants, gyms, salons, hotels, retail stores, and service businesses ready to digitize.",
    overview:
      "Different industries have distinct daily friction points—from table turnover and membership renewals to appointment scheduling and showroom quotes. We develop focused digital management systems built around those specific workflows.",
    icon: "layers",
    capabilities: [
      "Restaurant QR ordering systems",
      "Gym membership management",
      "Salon appointment systems",
      "Hotel booking systems",
      "Retail management",
      "Industry-specific software",
    ],
    deliverables: [
      "Customer-facing booking, menu, or catalogue interfaces optimized for mobile",
      "Staff management views for orders, appointments, memberships, and billing",
      "Automated WhatsApp or email reminders for renewals and confirmations",
      "Clean, practical onboarding without complex enterprise bloat",
    ],
    useCases: [
      {
        title: "Hospitality & Dining",
        detail:
          "QR digital menus, table-side ordering flows, and kitchen/billing coordination.",
      },
      {
        title: "Fitness & Personal Care",
        detail:
          "Membership tracking, attendance logs, trainer/stylist calendars, and renewal alerts.",
      },
      {
        title: "Showrooms & Retail",
        detail:
          "Digital product catalogues, quick cost estimators, and direct customer enquiry capture.",
      },
    ],
    seoTitle: "Business Management Solutions | AIVA Labs",
    seoDescription:
      "Industry-specific digital management systems including restaurant QR ordering, gym membership software, salon booking, and retail solutions by AIVA Labs.",
    keywords: [
      "Business management solutions",
      "Restaurant QR ordering system",
      "Gym membership software",
      "Salon appointment system",
    ],
  },
  {
    slug: "data-analytics",
    code: "05",
    title: "Data Analytics & Dashboards",
    shortTitle: "Data Analytics",
    tagline: "Clear visibility into revenue, operations, and business performance.",
    summary:
      "Business intelligence, Power BI dashboards, financial reporting, and structured data visualization built for decision-makers.",
    overview:
      "Businesses generate valuable operational data across sales, inventory, marketing, and finance—yet often struggle to read it in one place. We structure raw data sources into clear, accurate reporting dashboards that support faster decisions.",
    icon: "bar-chart",
    capabilities: [
      "Business intelligence",
      "Power BI dashboards",
      "Sales reports",
      "Financial dashboards",
      "Data visualization",
      "Business performance reporting",
    ],
    deliverables: [
      "Clean data modeling connecting spreadsheets, exports, or transactional systems",
      "Interactive Power BI or custom web dashboards tailored to KPIs that matter",
      "Automated periodic sales, expense, and margin summary views",
      "Role-appropriate views for founders, operations leads, and finance teams",
    ],
    useCases: [
      {
        title: "Executive Sales & Margin Tracking",
        detail:
          "Monitor product-line performance, regional demand, and monthly trends without manual pivot tables.",
      },
      {
        title: "Financial & Cashflow Visibility",
        detail:
          "Consolidate receivables, expenses, and recurring revenue metrics into clean visual reports.",
      },
      {
        title: "Operational Bottleneck Reporting",
        detail:
          "Spot fulfilment delays, conversion drop-offs, or seasonal inventory shifts early.",
      },
    ],
    seoTitle: "Data Analytics & Power BI Dashboards | AIVA Labs",
    seoDescription:
      "Business intelligence, Power BI dashboards, sales reports, financial dashboards, and performance analytics by AIVA Labs.",
    keywords: [
      "Power BI dashboard development",
      "Business intelligence services",
      "Sales and financial dashboards",
      "Data visualization agency",
    ],
  },
  {
    slug: "maintenance",
    code: "06",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance & Support",
    tagline: "Reliable ongoing care that keeps your digital systems fast and secure.",
    summary:
      "Proactive website updates, bug fixing, speed optimization, security hardening, and dependable hosting assistance.",
    overview:
      "Launching a website or software tool is only the beginning. Dependencies age, content evolves, and performance degrades without active care. Our maintenance service gives your business a dependable technical partner to keep everything running smoothly.",
    icon: "shield-check",
    capabilities: [
      "Website updates",
      "Bug fixing",
      "Performance optimization",
      "Security improvements",
      "Hosting assistance",
      "Technical maintenance",
    ],
    deliverables: [
      "Scheduled framework, dependency, and security patch updates",
      "Core Web Vitals tuning, image compression, and script optimization",
      "Form, link, SSL, and uptime verification checks",
      "Responsive support for content revisions and incremental enhancements",
    ],
    useCases: [
      {
        title: "Ongoing Content & Catalogue Updates",
        detail:
          "Keep product specifications, service pages, and galleries current as your offerings change.",
      },
      {
        title: "Speed & Technical Health Audits",
        detail:
          "Resolve slow assets, broken redirects, or layout regressions before they affect visitors.",
      },
      {
        title: "Hosting & Domain Assistance",
        detail:
          "Manage DNS configuration, SSL renewals, deployment pipelines, and server migrations safely.",
      },
    ],
    seoTitle: "Website Maintenance & Technical Support | AIVA Labs",
    seoDescription:
      "Dependable website updates, bug fixing, performance optimization, security improvements, and hosting assistance by AIVA Labs.",
    keywords: [
      "Website maintenance services",
      "Website speed optimization",
      "Technical website support",
      "Hosting assistance India",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
