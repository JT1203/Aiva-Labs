import type { Metadata } from "next";
import { HomeExperience } from "@/components/HomeExperience";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "AIVA Labs | We Build The Future Of Digital",
  description:
    "Intelligence. Innovation. Impact. AIVA Labs is an AI-powered digital innovation studio building intelligent web platforms, custom software, automation, and immersive 3D experiences.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AIVA Labs | We Build The Future Of Digital",
    description: SITE_CONFIG.description,
    url: "/",
  },
};

export default function HomePage() {
  return <HomeExperience />;
}
