export interface PortfolioProject {
  id: string;
  slug: string;
  name: string;
  industry: string;
  category: string;
  developedBy: string;
  location: string;
  status: string;
  featured: boolean;
  liveUrl: string;
  logoPath: string;
  screenshots: {
    desktop: string;
    mobile: string;
    estimator: string;
  };
  shortDescription: string;
  overview: string;
  businessRequirements: string[];
  digitalSolution: string[];
  verifiedFeatures: string[];
  technologyStack: string[];
}

/**
 * Structured portfolio registry.
 * Version 1.0 intentionally contains only the first official AIVA Labs project.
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
    screenshots: {
      desktop: "/images/work/jeel-desktop.png",
      mobile: "/images/work/jeel-mobile.png",
      estimator: "/images/work/jeel-estimator.png",
    },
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
