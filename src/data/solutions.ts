export interface IndustrySolutionItem {
  id: string;
  industry: string;
  headline: string;
  summary: string;
  capabilities: string[];
}

export const HOMEPAGE_INDUSTRIES: IndustrySolutionItem[] = [
  {
    id: "restaurants-cafes",
    industry: "Restaurants and cafés",
    headline: "Faster table service and direct digital ordering",
    summary:
      "Replace printed menus and fragmented order slips with QR digital menus, table ordering, kitchen coordination, and digital billing.",
    capabilities: ["Digital QR menus", "Table ordering", "Kitchen display", "Billing"],
  },
  {
    id: "gyms-fitness",
    industry: "Gyms and fitness centres",
    headline: "Automated membership and renewal tracking",
    summary:
      "Streamline member onboarding, attendance tracking, trainer schedules, payment records, and timely renewal reminders.",
    capabilities: ["Memberships", "Attendance", "Trainer scheduling", "Renewal alerts"],
  },
  {
    id: "salons-beauty",
    industry: "Salons and beauty businesses",
    headline: "Seamless appointment booking and client retention",
    summary:
      "Let clients browse service catalogues and book time slots online while automating appointment reminders and client history.",
    capabilities: ["Appointment booking", "Service catalogue", "Client records", "Reminders"],
  },
  {
    id: "architects-interiors",
    industry: "Architects and interior designers",
    headline: "Editorial project showcases that win high-value briefs",
    summary:
      "Present residential and commercial portfolios with clean visual storytelling, project filters, and structured consultation intake.",
    capabilities: ["Portfolio showcases", "Case studies", "Consultation forms", "Media galleries"],
  },
  {
    id: "flooring-businesses",
    industry: "Flooring businesses",
    headline: "Interactive product exploration and project estimation",
    summary:
      "Help homeowners and contractors compare materials with digital catalogues, surface visualizers, cost estimators, and WhatsApp quotes.",
    capabilities: ["Product catalogues", "Surface visualizers", "Cost estimators", "WhatsApp leads"],
  },
  {
    id: "hotels-resorts",
    industry: "Hotels and resorts",
    headline: "Direct room enquiries and property showcases",
    summary:
      "Showcase rooms, amenities, and event spaces with direct booking enquiry flows that reduce reliance on third-party commissions.",
    capabilities: ["Room showcases", "Direct bookings", "Event enquiries", "Guest support"],
  },
  {
    id: "retail-businesses",
    industry: "Retail businesses",
    headline: "Unified catalogues, stock visibility, and online reach",
    summary:
      "Move beyond manual stock registers with e-commerce storefronts, inventory tracking, and automated customer notifications.",
    capabilities: ["E-commerce", "Inventory control", "Order tracking", "Customer alerts"],
  },
  {
    id: "manufacturers",
    industry: "Manufacturers",
    headline: "B2B product credibility and structured dealer enquiries",
    summary:
      "Present technical specifications, certifications, and capacity clearly for domestic and export buyers with automated RFQ routing.",
    capabilities: ["Technical catalogues", "B2B RFQ capture", "ERP/CRM bridges", "Analytics"],
  },
  {
    id: "clinics-healthcare",
    industry: "Clinics and healthcare businesses",
    headline: "Clear patient information and appointment scheduling",
    summary:
      "Make doctor profiles, treatments, and appointment requests effortless for patients while keeping front-desk workflows organized.",
    capabilities: ["Appointment requests", "Department guides", "Patient reminders", "Accessible UI"],
  },
  {
    id: "educational-institutes",
    industry: "Educational institutes",
    headline: "Organized admissions enquiries and academic portals",
    summary:
      "Present courses, faculty, and campus resources clearly with streamlined admission enquiry capture and automated follow-ups.",
    capabilities: ["Course directories", "Admissions intake", "Automated follow-ups", "Announcements"],
  },
];

export interface DetailedSolutionGroup {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  recommendedServiceSlug: string;
}

export const DETAILED_SOLUTIONS: DetailedSolutionGroup[] = [
  {
    id: "restaurant-solutions",
    code: "01",
    title: "Restaurant solutions",
    subtitle: "For restaurants, cafés, cloud kitchens & hospitality outlets",
    description:
      "Available custom development capabilities designed to speed up table turnaround, reduce order errors, and unify front-of-house and kitchen workflows.",
    features: [
      "Digital QR menus",
      "Table ordering",
      "Kitchen display systems",
      "Digital billing",
      "Restaurant management",
    ],
    recommendedServiceSlug: "business-solutions",
  },
  {
    id: "gym-solutions",
    code: "02",
    title: "Gym solutions",
    subtitle: "For gyms, fitness studios, and personal training centres",
    description:
      "Dedicated management tools built to keep memberships organized, minimize missed renewals, and give owners clear visibility into daily operations.",
    features: [
      "Membership management",
      "Attendance tracking",
      "Trainer management",
      "Renewal reminders",
      "Payment tracking",
    ],
    recommendedServiceSlug: "business-solutions",
  },
  {
    id: "salon-solutions",
    code: "03",
    title: "Salon solutions",
    subtitle: "For salons, spas, grooming studios & beauty clinics",
    description:
      "Customer-friendly booking experiences paired with clean back-office scheduling and automated reminders that reduce no-shows.",
    features: [
      "Appointment booking",
      "Customer management",
      "Service catalogues",
      "Automated reminders",
    ],
    recommendedServiceSlug: "business-solutions",
  },
  {
    id: "flooring-solutions",
    code: "04",
    title: "Flooring & surface installation solutions",
    subtitle: "For flooring dealers, surface showrooms & installation teams",
    description:
      "Purpose-built websites and interactive showroom tools that help customers compare flooring materials, estimate installation costs, and request site visits.",
    features: [
      "Digital product catalogues",
      "Material visualizers",
      "Cost estimators",
      "Project galleries",
      "Customer enquiry systems",
    ],
    recommendedServiceSlug: "web-development",
  },
  {
    id: "general-business-solutions",
    code: "05",
    title: "General business solutions",
    subtitle: "For growing SMEs, service providers, retailers & manufacturers",
    description:
      "Foundational digital infrastructure combining customer-facing web presence with internal automation, inventory control, and executive reporting.",
    features: [
      "Business websites",
      "Custom CRM",
      "Workflow automation",
      "Inventory management",
      "Analytics dashboards",
    ],
    recommendedServiceSlug: "custom-software",
  },
];
