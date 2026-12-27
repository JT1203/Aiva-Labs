export interface PortfolioView {
  id: string;
  label: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  isMobile?: boolean;
  badge?: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  name: string;
  industry: string;
  category: string;
  developedBy: string;
  location: string;
  status: string;
  isPrototype?: boolean;
  featured: boolean;
  liveUrl?: string;
  logoPath: string;
  views: PortfolioView[];
  shortDescription: string;
  overview: string;
  businessRequirements: string[];
  digitalSolution: string[];
  verifiedFeatures: string[];
  technologyStack: string[];
}

/**
 * Structured portfolio registry for AIVA Labs client and flagship projects.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "AIVA-PRJ-001",
    slug: "jeel-elegant-surfaces",
    name: "Jeel Elegant Surfaces",
    industry: "Flooring & Interior Surface Solutions",
    category: "Business Website Development",
    developedBy: "AIVA Labs",
    location: "Rajkot, Gujarat",
    status: "Hosted Website",
    featured: true,
    liveUrl: "https://skyblue-newt-507375.hostingersite.com/index.html",
    logoPath: "/images/work/jeel-logo.svg",
    views: [
      {
        id: "desktop",
        label: "Desktop",
        image: "/images/work/jeel-desktop.webp",
        alt: "Jeel Elegant Surfaces desktop website screenshot",
        width: 1440,
        height: 900,
        badge: "1440px",
      },
      {
        id: "estimator",
        label: "Cost estimator",
        image: "/images/work/jeel-estimator.webp",
        alt: "Jeel Elegant Surfaces flooring cost estimator screenshot",
        width: 1440,
        height: 900,
        badge: "contact.html",
      },
      {
        id: "mobile",
        label: "Mobile",
        image: "/images/work/jeel-mobile.webp",
        alt: "Jeel Elegant Surfaces mobile website screenshot",
        width: 780,
        height: 1688,
        isMobile: true,
        badge: "390px",
      },
    ],
    shortDescription:
      "A professional digital website for a flooring and interior surface solutions business, designed to showcase flooring products, simplify customer product exploration and generate direct business enquiries.",
    overview:
      "Jeel Elegant Surfaces supplies and installs residential and commercial flooring solutions in Rajkot, Gujarat—including wooden flooring, SPC flooring, gym rubber tiles, artificial grass, carpets, PVC planks and rolls, deck flooring, and wallpaper.",
    businessRequirements: [
      "Establish a credible online presence tailored to homeowners, gym operators, and interior projects in Rajkot and across Gujarat.",
      "Present a broad catalogue of surface categories clearly without overwhelming visitors.",
      "Allow prospective customers to preview surface types visually and calculate rough installation estimates before reaching out.",
      "Provide frictionless mobile navigation and direct WhatsApp enquiry pathways with pre-filled project details.",
    ],
    digitalSolution: [
      "Designed and structured a multi-page responsive business website with dedicated service pages for wooden flooring, SPC flooring, and gym rubber tiles.",
      "Built an interactive Surface Visualizer allowing visitors to switch between flooring materials and inspect textures and descriptions directly on the homepage.",
      "Implemented an Installation Cost Estimator & Inquiry page (contact.html) to help prospects estimate project scope prior to requesting a site visit.",
      "Added an installation photo gallery with lightbox viewing, a project showcase video section, Schema.org LocalBusiness structured data, and a floating WhatsApp enquiry widget.",
    ],
    verifiedFeatures: [
      "Business website",
      "Flooring product catalogue",
      "Interactive surface visualizer",
      "Flooring cost estimator",
      "Product and service information",
      "Installation gallery",
      "WhatsApp enquiries",
      "Responsive website design",
    ],
    technologyStack: [
      "HTML5",
      "CSS3",
      "Vanilla JavaScript",
      "Google Fonts (Cormorant Garamond & Source Sans 3)",
      "Schema.org JSON-LD",
      "WebP & MP4 Media",
      "WhatsApp Deep Linking",
      "Hostinger Static Hosting",
    ],
  },
  {
    id: "AIVA-PRJ-002",
    slug: "bajrang-restaurant",
    name: "Bajrang Restaurant",
    industry: "Restaurants & Hospitality",
    category: "Digital QR Ordering & Management System",
    developedBy: "AIVA Labs",
    location: "Rajkot, Gujarat",
    status: "Custom Web System · Prototype",
    isPrototype: true,
    featured: true,
    logoPath: "/images/work/bajrang-logo.svg",
    views: [
      {
        id: "main-site",
        label: "Restaurant website",
        image: "/images/work/bajrang-restaurant-desktop.webp",
        alt: "Bajrang Restaurant main website hero showing Gujarati and Kathiyawadi thali ordering interface",
        width: 1440,
        height: 810,
        badge: "1440px",
      },
    ],
    shortDescription:
      "A digital QR ordering and restaurant management system featuring an interactive dining floor where guests select or scan their table to open a tailored mobile menu.",
    overview:
      "Built for Bajrang Restaurant in Rajkot, Gujarat, this system replaces printed menus and manual order slips with table-specific QR ordering, live table availability tracking across 2-seat, 4-seat, and 6-seat zones, and streamlined dining floor management.",
    businessRequirements: [
      "Eliminate delays from printed menu handoffs during peak dining hours.",
      "Map every dining table (T01–T08 and beyond) with clear seat capacity and live availability status.",
      "Route guests from any table directly into a fast, mobile-friendly digital menu without app downloads.",
      "Keep restaurant operations and menu updates simple for floor staff to manage.",
    ],
    digitalSolution: [
      "Built an Interactive Dining Floor view showing table codes (T01–T08), seat capacities, availability badges, and one-tap menu launches.",
      "Engineered table-aware guest mobile menus so every order is tied directly to its table number.",
      "Designed a clean, high-contrast hospitality interface optimized for both counter displays and guest smartphones.",
      "Structured the application with Next.js for fast navigation and reliable daily restaurant service.",
    ],
    verifiedFeatures: [
      "Interactive dining floor",
      "Customer QR table ordering",
      "Live table availability status",
      "Seat capacity mapping",
      "Guest mobile menu routing",
      "Restaurant management workflow",
    ],
    technologyStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "QR Table Deep Linking",
      "Responsive Web UI",
    ],
  },
  {
    id: "AIVA-PRJ-003",
    slug: "hydrafit-gym",
    name: "HydraFit Gym",
    industry: "Gyms & Fitness Centres",
    category: "Role-Based Management Portal",
    developedBy: "AIVA Labs",
    location: "Rajkot, Gujarat",
    status: "Role-Based Portal · Prototype",
    isPrototype: true,
    featured: true,
    logoPath: "/images/work/hydrafit-logo.svg",
    views: [
      {
        id: "owner-dashboard",
        label: "Owner dashboard",
        image: "/images/work/hydrafit-gym-desktop.webp",
        alt: "HydraFit Gym owner management dashboard showing memberships, collections, renewals, and attendance overview",
        width: 1440,
        height: 810,
        badge: "Dashboard",
      },
    ],
    shortDescription:
      "A centralized gym operations and automation portal with dedicated role-based access for owners, receptionists, trainers, and members.",
    overview:
      "HydraFit Gym in Rajkot, Gujarat uses this unified platform to manage memberships, QR attendance check-ins, trainer scheduling, automated renewal reminders, and payment receipts inside one structured portal.",
    businessRequirements: [
      "Replace scattered spreadsheets and manual attendance registers with one central gym platform.",
      "Separate permissions and dashboards cleanly between Gym Owner, Receptionist, Trainer, and Gym Member roles.",
      "Automate membership renewal reminders and generate clear payment receipts.",
      "Speed up front-desk check-ins and enquiry handling with QR attendance.",
    ],
    digitalSolution: [
      "Built a Role-Based Management Portal with tailored workspaces for Gym Owners, Receptionists, Trainers, and Members.",
      "Implemented membership lifecycle management paired with automated renewal alerts and payment receipt tracking.",
      "Added QR-based member attendance and check-in workflows alongside trainer and workout scheduling.",
      "Included quick role-based demo access and clean authentication flows on a responsive Next.js architecture.",
    ],
    verifiedFeatures: [
      "Role-based access control",
      "Membership management",
      "QR attendance tracking",
      "Trainer scheduling",
      "Automated renewal reminders",
      "Payment receipt tracking",
    ],
    technologyStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Role-Based Auth",
      "QR Attendance System",
    ],
  },
  {
    id: "AIVA-PRJ-004",
    slug: "sineva-ai",
    name: "Sineva AI",
    industry: "AI & Marketing Automation SaaS",
    category: "Multi-Brand AI Automation Studio",
    developedBy: "AIVA Labs",
    location: "Rajkot, Gujarat",
    status: "Live Web App",
    featured: true,
    liveUrl: "https://sineva-ai.vercel.app",
    logoPath: "/images/work/sineva-logo.svg",
    views: [
      {
        id: "studio-dashboard",
        label: "Studio dashboard",
        image: "/images/work/sineva-ai-desktop.webp",
        alt: "Sineva AI Automation multi-brand studio dashboard workspace showing modules, brand kit, checklist, and scheduler",
        width: 1440,
        height: 810,
        badge: "sineva-ai.vercel.app",
      },
    ],
    shortDescription:
      "An AI-powered multi-brand marketing and growth automation studio uniting persistent brand kits, AI graphic generation, social scheduling, email campaigns, and analytics in one workspace.",
    overview:
      "Sineva AI consolidates fragmented marketing workflows into a single authenticated studio backed by Supabase PostgreSQL (with Row-Level Security across 10 relational tables), server-side Edge Function AI proxying, and HTML5 Canvas brand compositing.",
    businessRequirements: [
      "Eliminate repetitive prompt re-entry by storing brand colors, typography, tone of voice, audience, and logos in one active Brand Kit.",
      "Protect shared Anthropic Claude and OpenAI DALL·E 3 API credentials server-side while isolating multi-tenant workspace data.",
      "Unify AI graphic synthesis, multi-platform social queues, monthly content calendars, email builders, and analytics in one app.",
      "Deliver crisp dark and light workspace modes with fast client-side Canvas PNG export and batch generation.",
    ],
    digitalSolution: [
      "Built a full-stack React 18 and Tailwind CSS studio connected to Supabase Auth (Password, Magic Link, Google OAuth) and PostgreSQL 17 with RLS.",
      "Deployed a JWT-verified Deno Edge Function (ai-proxy) for Claude copy/brief generation and DALL·E 3 alongside deterministic Pollinations Flux rendering.",
      "Engineered a 6-step Create Wizard, HTML5 Canvas brand overlay compositor, lazy-loaded photo editor, and CSV/XLSX batch ZIP exporter.",
      "Added Social Composer, Monthly Content Calendar, Email Campaign live previewer, Cross-Channel Analytics, and an Automation Suite (AI Video, Website Builder, Telecalling, AI Orchestrator).",
    ],
    verifiedFeatures: [
      "Multi-brand Brand Kit manager",
      "AI Graphics & Canvas export",
      "Social media & content calendar",
      "Live-rendered email campaigns",
      "Cross-channel analytics score",
      "Serverless JWT AI proxy",
      "PostgreSQL Row-Level Security",
      "AI Video & Automation Suite",
    ],
    technologyStack: [
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Supabase Auth & Storage",
      "PostgreSQL 17 (RLS)",
      "Deno Edge Functions",
      "HTML5 Canvas",
      "Vercel",
    ],
  },
  {
    id: "AIVA-PRJ-005",
    slug: "shyam-agencies",
    name: "Shyam Agencies",
    industry: "Wedding Mandap & Event Decor Manufacturing",
    category: "Business Website & Export Catalogue",
    developedBy: "AIVA Labs",
    location: "Rajkot, Gujarat",
    status: "Hosted Website",
    featured: true,
    liveUrl: "https://www.shyamagencies.com/",
    logoPath: "/images/work/shyam-agencies-logo.webp",
    views: [
      {
        id: "desktop",
        label: "Desktop",
        image: "/images/work/shyam-agencies-desktop.webp",
        alt: "Shyam Agencies luxury wedding mandap manufacturer and exporter website screenshot",
        width: 1440,
        height: 900,
        badge: "shyamagencies.com",
      },
    ],
    shortDescription:
      "A global manufacturer and exporter website for Shyam Agencies showcasing luxury wedding mandaps, reception stages, furniture, and event decor across 10+ international markets.",
    overview:
      "Based in Rajkot, Gujarat, Shyam Agencies manufactures and exports luxury Indian wedding mandaps, reception stages, gates, backdrops, wedding furniture, and event accessories worldwide—shipping to the USA, UK, Canada, Australia, New Zealand, UAE, Singapore, Malaysia, and South Africa.",
    businessRequirements: [
      "Present a wide manufacturing catalogue—mandaps, pillars, statues, canopies, swings, chairs, sofas, gates, backdrops, and stages—in a clear navigable structure.",
      "Support international buyers with dedicated export-market landing pages for the USA, UK, Canada, Australia, New Zealand, UAE, and APAC.",
      "Give wedding planners and decorators a fast Quick Catalogue view alongside instant WhatsApp and Quote enquiry flows.",
      "Highlight factory infrastructure, quality standards, client testimonials, and SEO-ready regional metadata.",
    ],
    digitalSolution: [
      "Structured a responsive multi-page website with categorized product navigation covering Wedding Mandaps, Accessories, Furniture, Gates & Backdrops, and Reception Stages.",
      "Built dedicated Quick Catalogue browsing (53 products) and country-specific export landing pages to capture global search traffic.",
      "Integrated prominent WhatsApp chat actions, Get a Quote CTAs, and geo-targeted Open Graph & metadata for Rajkot and export markets.",
      "Showcased live factory & venue highlights, infrastructure credibility, testimonials, and educational blog content.",
    ],
    verifiedFeatures: [
      "Multi-page export website",
      "Categorized product catalogue",
      "Quick Catalogue (53 items)",
      "Country export landing pages",
      "WhatsApp & quote enquiries",
      "Infrastructure & quality showcase",
      "Client testimonials & blog",
      "Geo-targeted SEO metadata",
    ],
    technologyStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Web Design",
      "Geo & Open Graph SEO",
      "WhatsApp Deep Linking",
    ],
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((project) => project.slug === slug);
}

export function getFeaturedProject(): PortfolioProject {
  return (
    PORTFOLIO_PROJECTS.find((project) => project.featured) ||
    PORTFOLIO_PROJECTS[0]
  );
}
