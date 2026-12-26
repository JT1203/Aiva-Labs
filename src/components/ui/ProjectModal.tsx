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
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#05070B]/82 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#00D9FF]/30 bg-[#0B1220] p-6 sm:p-9 shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#8998AE]/25 bg-[#05070B]/80 text-[#8998AE] transition-colors hover:border-[#00D9FF]/60 hover:text-[#F5F8FF]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="space-y-6">
              <div className="space-y-2 pr-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-[#00D9FF] tabular-nums">
                    {project.id}
                  </span>
                  <span className="text-[#8998AE]/40">·</span>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                    {project.industry}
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
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F8FF]"
                >
                  {project.name}
                </h3>
                <p className="text-sm leading-relaxed text-[#8998AE]">
                  {project.overview}
                </p>
              </div>

              {/* Screenshot viewer */}
              {currentView ? (
                <div className="overflow-hidden rounded-2xl border border-[#8998AE]/15 bg-[#05070B]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#8998AE]/15 px-4 py-2.5">
                    <span className="font-mono text-[11px] text-[#8998AE]">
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
                            className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                              view.id === currentView.id
                                ? "bg-[#087FFF] text-[#F5F8FF]"
                                : "text-[#8998AE] hover:text-[#F5F8FF]"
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
                      <div className="relative aspect-[9/16] w-[240px] overflow-hidden rounded-2xl border border-[#00D9FF]/30">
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

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <h4 className="font-mono text-[11px] tracking-[0.16em] text-[#00D9FF] uppercase">
                    Verified Features
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#DCE6F5]">
                    {project.verifiedFeatures.map((feat) => (
                      <li key={feat} className="flex items-baseline gap-2">
                        <span className="text-[#00D9FF]">—</span>
                        <span className="capitalize">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h4 className="font-mono text-[11px] tracking-[0.16em] text-[#00D9FF] uppercase">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologyStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#8998AE]/15 bg-[#05070B]/70 px-2.5 py-1 font-mono text-[11px] text-[#B8C6DC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[#8998AE]/15 pt-5">
                <Link
                  href={`/work/${project.slug}`}
                  onClick={onClose}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#087FFF] px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase hover:bg-[#1A8BFF]"
                >
                  <span>Full Case Study Page</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-full border border-[#8998AE]/25 bg-[#05070B]/70 px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase hover:border-[#00D9FF]/60"
                  >
                    <span>Visit Live Website</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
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
