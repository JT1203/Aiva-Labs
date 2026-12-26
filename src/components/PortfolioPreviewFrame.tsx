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
    <div className="overflow-hidden rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]/70 shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
      <div className="grid lg:grid-cols-12">
        {/* Visual Preview Stage */}
        <div className="lg:col-span-7 border-b border-[#8998AE]/14 lg:border-b-0 lg:border-r bg-[#05070B]/70 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-xl border border-[#8998AE]/20 bg-[#F5F8FF] px-3 py-1.5">
              <Image
                src={project.logoPath}
                alt={`${project.name} logo`}
                width={140}
                height={32}
                unoptimized
                className="h-6 w-auto object-contain"
              />
            </div>

            {hasMultipleViews ? (
              <div
                role="tablist"
                aria-label={`Preview views for ${project.name}`}
                className="inline-flex rounded-full border border-[#8998AE]/20 bg-[#0B1220] p-1"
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
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        selected
                          ? "bg-[#087FFF] text-[#F5F8FF]"
                          : "text-[#8998AE] hover:text-[#F5F8FF]"
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>
            ) : currentView ? (
              <span className="inline-flex items-center rounded-full border border-[#8998AE]/20 bg-[#0B1220] px-3 py-1.5 font-mono text-[11px] text-[#8998AE]">
                {currentView.label}
              </span>
            ) : null}
          </div>

          {currentView ? (
            currentView.isMobile ? (
              <div className="flex flex-1 items-center justify-center py-4">
                <div className="w-[240px] overflow-hidden rounded-2xl border border-[#00D9FF]/30 bg-[#05070B] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-[#0B1220]">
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
              <div className="flex flex-1 items-center justify-center py-2">
                <div className="w-full overflow-hidden rounded-2xl border border-[#8998AE]/20 bg-[#05070B] shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
                  <Image
                    src={currentView.image}
                    alt={currentView.alt}
                    width={currentView.width}
                    height={currentView.height}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    priority={priority}
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            )
          ) : null}
        </div>

        {/* Project Details */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-[#8998AE] tabular-nums">
                  {project.location}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase ${
                    project.isPrototype
                      ? "border-amber-400/35 bg-amber-400/10 text-amber-300"
                      : "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F5F8FF]">
                {project.name}
              </h3>
              <p className="font-mono text-[11px] tracking-[0.12em] text-[#00D9FF] uppercase">
                {project.industry}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#8998AE]">
              {project.shortDescription}
            </p>

            <div className="space-y-2.5 border-t border-[#8998AE]/14 pt-5">
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#8998AE] uppercase">
                Key capabilities delivered
              </p>
              <ul className="space-y-2 text-sm text-[#DCE6F5]">
                {project.verifiedFeatures.slice(0, 6).map((feature) => (
                  <li key={feature} className="flex items-baseline gap-2.5">
                    <span className="text-[#00D9FF]" aria-hidden="true">
                      &mdash;
                    </span>
                    <span className="capitalize">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#8998AE]/14">
            {showCaseStudyButton ? (
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#087FFF] px-5 text-xs font-semibold tracking-[0.06em] text-[#F5F8FF] uppercase transition-colors hover:bg-[#1A8BFF]"
              >
                Read case study
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#8998AE]/25 bg-[#05070B]/70 px-5 text-xs font-semibold tracking-[0.06em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/55"
              >
                Live demo
                <ExternalLink className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#8998AE]/25 bg-[#05070B]/70 px-5 text-xs font-semibold tracking-[0.06em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/55"
              >
                Request similar system
                <ArrowUpRight className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
