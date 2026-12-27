"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/data/work";

interface PortfolioPreviewFrameProps {
  project: PortfolioProject;
  showCaseStudyButton?: boolean;
  priority?: boolean;
}

export function PortfolioPreviewFrame({
  project,
  showCaseStudyButton = true,
  priority = false,
}: PortfolioPreviewFrameProps) {
  const [activeViewId, setActiveViewId] = useState<string>(
    project.views[0]?.id ?? ""
  );

  const currentView =
    project.views.find((view) => view.id === activeViewId) ?? project.views[0];
  const hasMultipleViews = project.views.length > 1;

  return (
    <div className="border-y border-[#F3F3EE]/16 bg-[#0E0E11] py-10 sm:py-14">
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Visual Preview Stage */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3F3EE]/12 pb-3">
            <div className="inline-flex items-center bg-[#F3F3EE] px-3 py-1.5">
              <Image
                src={project.logoPath}
                alt={`${project.name} logo`}
                width={140}
                height={32}
                unoptimized
                className="h-5 w-auto object-contain"
              />
            </div>

            {hasMultipleViews ? (
              <div
                role="tablist"
                aria-label={`Preview views for ${project.name}`}
                className="inline-flex items-center gap-4"
              >
                {project.views.map((view) => {
                  const selected = view.id === currentView?.id;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveViewId(view.id)}
                      className={`pb-0.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                        selected
                          ? "border-b border-[#C6F135] text-[#C6F135]"
                          : "text-[#7F7F87] hover:text-[#F3F3EE]"
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>
            ) : currentView ? (
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#7F7F87]">
                {currentView.label}
              </span>
            ) : null}
          </div>

          {currentView ? (
            currentView.isMobile ? (
              <div className="flex flex-1 items-center justify-center border border-[#F3F3EE]/14 bg-[#141418] py-8">
                <div className="w-[240px] overflow-hidden border border-[#F3F3EE]/20 bg-[#0E0E11]">
                  <div className="relative aspect-[9/16] w-full overflow-hidden">
                    <Image
                      src={currentView.image}
                      alt={currentView.alt}
                      fill
                      sizes="240px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div data-cursor="view" className="overflow-hidden border border-[#F3F3EE]/14 bg-[#141418]">
                <Image
                  src={currentView.image}
                  alt={currentView.alt}
                  width={currentView.width}
                  height={currentView.height}
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  priority={priority}
                  className="block h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.05]"
                />
              </div>
            )
          ) : null}
        </div>

        {/* Project Details */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8 lg:border-l lg:border-[#F3F3EE]/12 lg:pl-10">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="text-[#7F7F87] tabular-nums">
                  {project.location}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#F3F3EE]">
                  <span
                    className={`h-1.5 w-1.5 ${
                      project.isPrototype ? "bg-[#7F7F87]" : "bg-[#C6F135]"
                    }`}
                    aria-hidden="true"
                  />
                  {project.status}
                </span>
              </div>
              <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F3EE] sm:text-4xl">
                {project.name}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#C6F135]">
                {project.industry}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#9E9EA6] sm:text-base">
              {project.shortDescription}
            </p>

            <div className="space-y-3 border-t border-[#F3F3EE]/12 pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7F7F87]">
                Key capabilities delivered
              </p>
              <ul className="space-y-2 text-sm text-[#F3F3EE]">
                {project.verifiedFeatures.slice(0, 6).map((feature) => (
                  <li key={feature} className="flex items-baseline gap-2.5">
                    <span className="text-[#C6F135]" aria-hidden="true">
                      &mdash;
                    </span>
                    <span className="capitalize">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#F3F3EE]/12 pt-5">
            {showCaseStudyButton ? (
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#C6F135] px-5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#0E0E11] transition-colors hover:bg-[#F3F3EE]"
              >
                Read case study
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-[#F3F3EE]/25 px-5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#F3F3EE] transition-colors hover:bg-[#F3F3EE] hover:text-[#0E0E11]"
              >
                Live demo
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-[#F3F3EE]/25 px-5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#F3F3EE] transition-colors hover:bg-[#F3F3EE] hover:text-[#0E0E11]"
              >
                Request similar system
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
