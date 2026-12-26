"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/data/work";

interface ProjectShowcaseSliderProps {
  projects: PortfolioProject[];
}

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectShowcaseSlider({ projects }: ProjectShowcaseSliderProps) {
  const [index, setIndex] = useState(0);
  const [viewIdsByProject, setViewIdsByProject] = useState<Record<string, string>>(
    {}
  );

  const project = projects[index] ?? projects[0];
  if (!project) return null;

  const activeViewId =
    viewIdsByProject[project.id] ?? project.views[0]?.id ?? "";
  const currentView =
    project.views.find((v) => v.id === activeViewId) ?? project.views[0];
  const hasMultipleViews = project.views.length > 1;

  const prev = () =>
    setIndex((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setIndex((i) => (i + 1) % projects.length);

  const stepLabel = String(index + 1).padStart(2, "0");
  const totalLabel = String(projects.length).padStart(2, "0");

  return (
    <div className="space-y-4">
      {/* Quick Project Switcher */}
      <div
        role="tablist"
        aria-label="Portfolio projects"
        className="flex flex-wrap gap-2"
      >
        {projects.map((item, idx) => {
          const active = idx === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setIndex(idx)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                active
                  ? "border-[#1F1B16] bg-[#1F1B16] text-white"
                  : "border-[#1F1B16]/10 bg-white text-[#575046] hover:border-[#1F1B16]/30 hover:text-[#1F1B16]"
              }`}
            >
              <span
                className={`font-mono tabular-nums ${
                  active ? "text-white/75" : "text-[#787065]"
                }`}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#1F1B16]/10 bg-white shadow-[0_4px_20px_rgba(31,27,22,0.05)]">
        <div className="grid lg:grid-cols-12">
          {/* Slider Visual Stage */}
          <div className="lg:col-span-7 border-b border-[#1F1B16]/10 lg:border-b-0 lg:border-r bg-[#EFE9DF]/65 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center rounded-lg border border-[#1F1B16]/10 bg-white px-3 py-1.5">
                <Image
                  src={project.logoPath}
                  alt={`${project.name} logo`}
                  width={140}
                  height={32}
                  unoptimized
                  className="h-6 w-auto object-contain"
                />
              </div>

              <div className="flex items-center gap-2">
                {hasMultipleViews ? (
                  <div
                    role="tablist"
                    aria-label={`Preview views for ${project.name}`}
                    className="hidden sm:inline-flex rounded-lg border border-[#1F1B16]/10 bg-white p-1 mr-1"
                  >
                    {project.views.map((view) => {
                      const selected = view.id === currentView?.id;
                      return (
                        <button
                          key={view.id}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() =>
                            setViewIdsByProject((prevMap) => ({
                              ...prevMap,
                              [project.id]: view.id,
                            }))
                          }
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                            selected
                              ? "bg-[#1F1B16] text-white"
                              : "text-[#575046] hover:text-[#1F1B16]"
                          }`}
                        >
                          {view.label}
                        </button>
                      );
                    })}
                  </div>
                ) : null}

                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F1B16]/15 bg-white text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <ArrowLeft
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F1B16]/15 bg-white text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                >
                  <ArrowRight
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            <div className="relative min-h-[240px] sm:min-h-[340px] flex flex-col items-center justify-center gap-3 overflow-hidden">
              {hasMultipleViews ? (
                <div
                  role="tablist"
                  aria-label={`Mobile view switcher for ${project.name}`}
                  className="inline-flex sm:hidden rounded-lg border border-[#1F1B16]/10 bg-white p-1"
                >
                  {project.views.map((view) => {
                    const selected = view.id === currentView?.id;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() =>
                          setViewIdsByProject((prevMap) => ({
                            ...prevMap,
                            [project.id]: view.id,
                          }))
                        }
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                          selected
                            ? "bg-[#1F1B16] text-white"
                            : "text-[#575046] hover:text-[#1F1B16]"
                        }`}
                      >
                        {view.label}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <AnimatePresence mode="wait">
                {currentView ? (
                  <motion.div
                    key={`${project.id}-${currentView.id}`}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.28, ease: STUDIO_EASE }}
                    className="w-full"
                  >
                    {currentView.isMobile ? (
                      <div className="flex justify-center py-2">
                        <div className="w-[210px] overflow-hidden rounded-xl border border-[#1F1B16]/15 bg-[#1F1B16] p-1.5 shadow-[0_8px_24px_rgba(31,27,22,0.12)]">
                          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-white">
                            <Image
                              src={currentView.image}
                              alt={currentView.alt}
                              fill
                              sizes="210px"
                              className="object-cover object-top"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="overflow-hidden rounded-xl border border-[#1F1B16]/10 bg-white shadow-[0_6px_20px_rgba(31,27,22,0.06)]">
                        <Image
                          src={currentView.image}
                          alt={currentView.alt}
                          width={currentView.width}
                          height={currentView.height}
                          sizes="(max-width: 1024px) 100vw, 56vw"
                          className="block h-auto w-full"
                        />
                      </div>
                    )}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Slide Dots */}
            <div className="flex items-center justify-between pt-1">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Project slides"
              >
                {projects.map((p, idx) => {
                  const active = idx === index;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Project ${idx + 1}: ${p.name}`}
                      onClick={() => setIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        active
                          ? "w-7 bg-[#1D4ED8]"
                          : "w-2 bg-[#1F1B16]/20 hover:bg-[#1F1B16]/40"
                      }`}
                    />
                  );
                })}
              </div>
              <span className="font-mono text-xs text-[#787065] tabular-nums">
                {stepLabel} / {totalLabel}
              </span>
            </div>
          </div>

          {/* Slide Copy & Actions */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: STUDIO_EASE }}
                className="space-y-4"
              >
                <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                  {project.category} &middot; {project.location}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1F1B16]">
                  {project.name}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#575046]">
                  {project.shortDescription}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-5 border-t border-[#1F1B16]/10 pt-5">
              <div className="flex flex-wrap gap-2">
                {project.verifiedFeatures.slice(0, 4).map((feat) => (
                  <span
                    key={feat}
                    className="rounded-md border border-[#1F1B16]/10 bg-[#F7F4EE] px-2.5 py-1 text-xs text-[#1F1B16] capitalize"
                  >
                    {feat}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#1F1B16] px-4 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98]"
                >
                  Read full story
                  <ArrowUpRight
                    className="h-3.5 w-3.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </Link>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#1F1B16]/15 bg-[#F7F4EE] px-4 text-xs font-medium text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35"
                  >
                    Visit live website
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[#575046]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#1F1B16]/15 bg-[#F7F4EE] px-4 text-xs font-medium text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35"
                  >
                    Request similar system
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-[#575046]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
