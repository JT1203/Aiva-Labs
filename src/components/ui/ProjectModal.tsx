"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import type { PortfolioProject } from "@/data/work";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [viewOverrides, setViewOverrides] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const activeViewId = project
    ? (viewOverrides[project.id] ?? project.views[0]?.id ?? "")
    : "";
  const currentView =
    project?.views.find((v) => v.id === activeViewId) ?? project?.views[0];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0E0E11]/88 p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2px] border border-[#F3F3EE]/20 bg-[#141418] p-6 sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#F3F3EE]/18 text-[#9E9EA6] transition-colors hover:border-[#F3F3EE] hover:text-[#F3F3EE]"
            >
              <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </button>

            <div className="space-y-6">
              <div className="space-y-2 pr-10">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-[#C6F135] tabular-nums">{project.id}</span>
                  <span className="text-[#7F7F87]">&middot;</span>
                  <span className="text-[#9E9EA6]">{project.industry}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#F3F3EE]">
                    <span
                      className={`h-1.5 w-1.5 ${
                        project.isPrototype ? "bg-[#9E9EA6]" : "bg-[#C6F135]"
                      }`}
                      aria-hidden="true"
                    />
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F3F3EE] sm:text-4xl"
                >
                  {project.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#9E9EA6]">
                  {project.overview}
                </p>
              </div>

              {currentView ? (
                <div className="overflow-hidden border border-[#F3F3EE]/14 bg-[#0E0E11]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F3F3EE]/12 px-4 py-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#9E9EA6]">
                      {currentView.label}
                    </span>
                    {project.views.length > 1 ? (
                      <div className="flex gap-1">
                        {project.views.map((view) => (
                          <button
                            key={view.id}
                            type="button"
                            onClick={() =>
                              setViewOverrides((prev) => ({
                                ...prev,
                                [project.id]: view.id,
                              }))
                            }
                            className={`rounded-[2px] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                              view.id === currentView.id
                                ? "bg-[#C6F135] text-[#0E0E11]"
                                : "text-[#9E9EA6] hover:text-[#F3F3EE]"
                            }`}
                          >
                            {view.label}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  {currentView.isMobile ? (
                    <div className="flex justify-center p-6">
                      <div className="relative aspect-[9/16] w-[240px] overflow-hidden border border-[#F3F3EE]/18">
                        <Image
                          src={currentView.image}
                          alt={currentView.alt}
                          fill
                          sizes="240px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={currentView.image}
                      alt={currentView.alt}
                      width={currentView.width}
                      height={currentView.height}
                      sizes="(max-width: 1024px) 92vw, 840px"
                      className="block h-auto w-full"
                    />
                  )}
                </div>
              ) : null}

              <div className="grid gap-8 border-t border-[#F3F3EE]/12 pt-6 sm:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6F135]">
                    Verified Features
                  </h4>
                  <ul className="space-y-2 text-sm text-[#F3F3EE]">
                    {project.verifiedFeatures.map((feat) => (
                      <li key={feat} className="flex items-baseline gap-2.5">
                        <span className="text-[#C6F135]" aria-hidden="true">
                          &mdash;
                        </span>
                        <span className="capitalize">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6F135]">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologyStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[2px] border border-[#F3F3EE]/15 px-2.5 py-1 font-mono text-[11px] text-[#9E9EA6]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#F3F3EE]/12 pt-6">
                <Link
                  href={`/work/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#C6F135] px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#0E0E11] transition-colors hover:bg-[#F3F3EE]"
                >
                  <span>Full Case Study Page</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </Link>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-[2px] border border-[#F3F3EE]/25 px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F3F3EE] transition-colors hover:bg-[#F3F3EE] hover:text-[#0E0E11]"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
