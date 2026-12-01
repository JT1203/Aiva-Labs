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

type PreviewTab = "desktop" | "estimator" | "mobile";

export function PortfolioPreviewFrame({
  project,
  showCaseStudyButton = true,
  priority = false,
}: PortfolioPreviewFrameProps) {
  const [activeView, setActiveView] = useState<PreviewTab>("desktop");

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1F1B16]/10 bg-white shadow-[0_1px_2px_rgba(31,27,22,0.04)]">
      <div className="grid lg:grid-cols-12">
        {/* Visual Preview Stage */}
        <div className="lg:col-span-7 border-b border-[#1F1B16]/10 lg:border-b-0 lg:border-r bg-[#EFE9DF]/65 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center rounded-lg border border-[#1F1B16]/10 bg-white px-3 py-1.5">
              <Image
                src={project.logoPath}
                alt={`${project.name} logo`}
                width={128}
                height={32}
                unoptimized
                className="h-6 w-auto object-contain"
              />
            </div>

            <div
              role="tablist"
              aria-label={`Preview views for ${project.name}`}
              className="inline-flex rounded-lg border border-[#1F1B16]/10 bg-white p-1"
            >
              {(
                [
                  { id: "desktop", label: "Desktop" },
                  { id: "estimator", label: "Cost estimator" },
                  { id: "mobile", label: "Mobile" },
                ] as const
              ).map(({ id, label }) => {
                const selected = activeView === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveView(id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      selected
                        ? "bg-[#1F1B16] text-white"
                        : "text-[#575046] hover:text-[#1F1B16]"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {activeView === "mobile" ? (
            <div className="flex justify-center py-4">
              <div className="w-[240px] overflow-hidden rounded-xl border border-[#1F1B16]/15 bg-[#1F1B16] p-1.5 shadow-[0_8px_24px_rgba(31,27,22,0.12)]">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-white">
                  <Image
                    src={project.screenshots.mobile}
                    alt={`${project.name} mobile website screenshot`}
                    fill
                    sizes="240px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-[#1F1B16]/10 bg-white shadow-[0_6px_20px_rgba(31,27,22,0.06)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={
                    activeView === "estimator"
                      ? project.screenshots.estimator
                      : project.screenshots.desktop
                  }
                  alt={
                    activeView === "estimator"
                      ? `${project.name} cost estimator screenshot`
                      : `${project.name} desktop website screenshot`
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  priority={priority}
                  className="object-cover object-top"
                />
              </div>
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div className="space-y-1.5">
              <p className="font-mono text-xs text-[#787065] tabular-nums">
                {project.location} &middot; {project.status}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1F1B16]">
                {project.name}
              </h3>
              <p className="text-xs font-medium text-[#1D4ED8]">{project.industry}</p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#575046]">
              {project.shortDescription}
            </p>

            <div className="space-y-2.5 border-t border-[#1F1B16]/10 pt-5">
              <p className="text-xs font-medium text-[#787065]">What we built for them</p>
              <ul className="space-y-2 text-sm text-[#1F1B16]">
                {project.verifiedFeatures.slice(0, 6).map((feature) => (
                  <li key={feature} className="flex items-baseline gap-2.5">
                    <span className="text-[#1D4ED8]" aria-hidden="true">
                      &mdash;
                    </span>
                    <span className="capitalize">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1F1B16]/10">
            {showCaseStudyButton ? (
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#1F1B16] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98]"
              >
                Read full story
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            ) : null}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#1F1B16]/15 bg-[#F7F4EE] px-4 text-xs font-medium text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35"
            >
              Visit live website
              <ExternalLink className="h-3.5 w-3.5 text-[#575046]" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
