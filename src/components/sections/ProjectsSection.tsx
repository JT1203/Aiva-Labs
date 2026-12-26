"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROJECTS, type PortfolioProject } from "@/data/work";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGallery } from "@/components/three/ProjectGallery";
import { ProjectModal } from "@/components/ui/ProjectModal";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[#8998AE]/12 bg-[#05070B] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[#087FFF]/10 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="04"
            eyebrow="Selected Projects · Digital Showcase"
            title="Real Interfaces Built For Production."
            highlight="Built For Production."
            description="Inspect live client launches and working system prototypes engineered by AIVA Labs. Prototype systems are clearly labeled — zero invented metrics or fictional clients."
          />
          <Link
            href="/work"
            data-cursor="interactive"
            className="inline-flex items-center gap-2 self-start rounded-full border border-[#8998AE]/25 bg-[#0B1220]/70 px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/60"
          >
            <span>All Case Studies</span>
            <ArrowUpRight className="h-4 w-4 text-[#00D9FF]" aria-hidden="true" />
          </Link>
        </div>

        <ProjectGallery
          projects={PORTFOLIO_PROJECTS}
          onInspect={(project) => setSelectedProject(project)}
        />
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
