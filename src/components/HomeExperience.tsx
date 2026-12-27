"use client";

import { useState } from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TechShowcaseSection } from "@/components/sections/TechShowcaseSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WhyAivaSection } from "@/components/sections/WhyAivaSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function HomeExperience() {
  const [selectedService, setSelectedService] = useState<string>("");

  const handleEnquireService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById("contact");
    if (!contactEl) return;
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(contactEl);
    else contactEl.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <AboutSection />
      <ServicesSection onEnquireService={handleEnquireService} />
      <TechShowcaseSection />
      <ProjectsSection />
      <WhyAivaSection />
      <ProcessSection />
      <ContactSection selectedService={selectedService} />
    </>
  );
}
