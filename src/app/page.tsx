import type { Metadata } from "next";
import { HomeExperience } from "@/components/HomeExperience";

export const metadata: Metadata = {
  title:
    "AIVA Labs — Website Development, AI Automation & Custom Web Applications",
  description:
    "Custom business websites, web application development, AI & business automation workflows, and tailored software built by AIVA Labs in Rajkot, Gujarat for India, USA & UK.",
  keywords: [
    "website development",
    "web application development",
    "business automation",
    "AI automation",
    "custom software development",
    "website developer Rajkot",
    "web development company Ahmedabad",
    "web development company Gujarat",
    "AI development company India",
    "AIVA Labs",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "AIVA Labs — Website Development, AI Automation & Custom Web Applications",
    description:
      "Custom business websites, web applications, AI & business automation, and tailored software engineered by AIVA Labs.",
    url: "/",
    siteName: "AIVA Labs",
    type: "website",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "AIVA Labs — Website Development, AI Automation & Custom Web Applications",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "AIVA Labs — Website Development, AI Automation & Custom Web Applications",
    description:
      "Custom business websites, web applications, AI & business automation, and tailored software engineered by AIVA Labs.",
    images: ["/images/og-preview.jpg"],
  },
};

export default function HomePage() {
  return <HomeExperience />;
}
