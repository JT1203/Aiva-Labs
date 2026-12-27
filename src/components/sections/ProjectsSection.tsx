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
      className="relative border-t border-[#F5F8FF]/10 bg-[#05070B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="05"
            eyebrow="Our Work · Verified Builds"
            title="Real Interfaces Built For Production."
            highlight="Built For Production."
            description="Inspect live client launches and working system prototypes engineered by AIVA Labs. Prototype systems are clearly labeled — zero invented metrics or fictional clients."
          />
          <Link
            href="/work"
            className="inline-flex h-11 items-center gap-2 self-start rounded-[3px] border border-[#F5F8FF]/22 px-5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F5F8FF] transition-[background-color,color,border-color] duration-300 hover:border-[#00D9FF] hover:bg-[#087FFF]"
          >
            <span>All Case Studies</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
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
