"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import type { PortfolioProject } from "@/data/work";
import {
  ClipReveal,
  CountUp,
  EDITORIAL_EASE,
  MagneticButton,
  Scroll3DStage,
} from "@/components/MotionPrimitives";
import { Button } from "@/components/ui/Button";

interface ProjectGalleryProps {
  projects: PortfolioProject[];
  onInspect: (project: PortfolioProject) => void;
}

export function ProjectGallery({ projects, onInspect }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewOverrides, setViewOverrides] = useState<Record<string, string>>({});
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const count = projects.length;

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select")) return;
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + count) % count);
      } else if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % count);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  const handleImageMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const imgWrap = imgWrapRef.current;
    if (!imgWrap) return;
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    imgWrap.style.transition = "transform 160ms cubic-bezier(0.16, 1, 0.3, 1)";
    imgWrap.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 10).toFixed(1)}px, 0) scale(1.05)`;
  };

  const handleImageLeave = () => {
    const imgWrap = imgWrapRef.current;
    if (!imgWrap) return;
    imgWrap.style.transition = "transform 520ms cubic-bezier(0.16, 1, 0.3, 1)";
    imgWrap.style.transform = "translate3d(0px, 0px, 0) scale(1)";
  };

  const activeProject = projects[activeIndex];
  const activeViewId =
    viewOverrides[activeProject.id] ?? activeProject.views[0]?.id;
  const activeView =
    activeProject.views.find((v) => v.id === activeViewId) ??
    activeProject.views[0];

  return (
    <div className="space-y-10">
      {/* Selector index strip */}
      <div className="grid grid-cols-2 border-y border-[#F5F8FF]/16 sm:grid-cols-4 sm:divide-x sm:divide-[#F5F8FF]/12">
        {projects.map((project, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group flex flex-col justify-between gap-2 p-5 text-left transition-[background-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                active
                  ? "bg-[#00D9FF] text-[#05070B]"
                  : "bg-transparent text-[#94A3B8] hover:bg-[#0B0F17] hover:text-[#F5F8FF]"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                <CountUp value={idx + 1} pad={2} duration={600} />
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 ${
                      active
                        ? "bg-[#05070B]"
                        : project.isPrototype
                          ? "bg-[#73829A]"
                          : "bg-[#00D9FF]"
                    }`}
                    aria-hidden="true"
                  />
                  {project.isPrototype ? "Proto" : "Live"}
                </span>
              </div>
              <div>
                <p
                  className={`font-display text-base font-bold tracking-[-0.01em] ${
                    active ? "text-[#05070B]" : "text-[#F5F8FF]"
                  }`}
                >
                  {project.name}
                </p>
                <p
                  className={`mt-0.5 truncate text-xs ${
                    active ? "text-[#05070B]/75" : "text-[#73829A]"
                  }`}
                >
                  {project.category}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main editorial preview stage with 3D scroll depth & clip reveal */}
      <Scroll3DStage tilt={6} depthY={28}>
      <ClipReveal>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            className="grid gap-10 lg:grid-cols-12 lg:items-start"
          >
            {/* Real screenshot frame: scale 1.05 + parallax inside frame + VIEW cursor */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F5F8FF]/12 pb-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                <span className="text-[#94A3B8] truncate max-w-[320px]">
                  {activeProject.liveUrl
                    ? activeProject.liveUrl.replace(/^https?:\/\//, "")
                    : `${activeProject.id} · ${activeProject.location}`}
                </span>

                {activeProject.views.length > 1 ? (
                  <div className="flex items-center gap-4">
                    {activeProject.views.map((view) => {
                      const selected = view.id === activeView?.id;
                      return (
                        <button
                          key={view.id}
                          type="button"
                          onClick={() =>
                            setViewOverrides((prev) => ({
                              ...prev,
                              [activeProject.id]: view.id,
                            }))
                          }
                          className={`pb-0.5 transition-colors duration-200 ${
                            selected
                              ? "border-b border-[#00D9FF] text-[#00D9FF]"
                              : "text-[#73829A] hover:text-[#F5F8FF]"
                          }`}
                        >
                          {view.label}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <span className="text-[#73829A]">{activeView?.label}</span>
                )}
              </div>

              <button
                type="button"
                onClick={() => onInspect(activeProject)}
                onMouseMove={handleImageMove}
                onMouseLeave={handleImageLeave}
                aria-label={`Inspect ${activeProject.name} case study`}
                data-cursor="view"
                className="relative block aspect-[16/10] w-full overflow-hidden border border-[#F5F8FF]/14 bg-[#0B0F17] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF]"
              >
                <div
                  ref={imgWrapRef}
                  className="relative h-full w-full will-change-transform"
                >
                  {activeView ? (
                    activeView.isMobile ? (
                      <div className="flex h-full w-full items-center justify-center bg-[#0B0F17] p-6">
                        <div className="relative h-full aspect-[9/19] overflow-hidden border border-[#F5F8FF]/20">
                          <Image
                            src={activeView.image}
                            alt={activeView.alt}
                            fill
                            sizes="260px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={activeView.image}
                        alt={activeView.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-cover object-top"
                      />
                    )
                  ) : null}
                </div>
              </button>
            </div>

            {/* Right editorial project dossier */}
            <div className="lg:col-span-4 space-y-6 lg:border-l lg:border-[#F5F8FF]/12 lg:pl-8">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-[#00D9FF] tabular-nums">
                    {activeProject.id}
                  </span>
                  <span className="text-[#73829A]">&middot;</span>
                  <span className="text-[#94A3B8]">{activeProject.location}</span>
                </div>
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F8FF] sm:text-4xl">
                  {activeProject.name}
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#94A3B8]">
                  {activeProject.industry}
                </p>
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F8FF]">
                <span
                  className={`h-1.5 w-1.5 ${
                    activeProject.isPrototype ? "bg-[#73829A]" : "bg-[#00D9FF]"
                  }`}
                  aria-hidden="true"
                />
                <span>{activeProject.status}</span>
              </div>

              <p className="text-sm leading-relaxed text-[#94A3B8]">
                {activeProject.shortDescription}
              </p>

              <div className="space-y-2 border-t border-[#F5F8FF]/12 pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                  Technology Stack
                </p>
                <p className="font-mono text-xs leading-relaxed text-[#F5F8FF]">
                  {activeProject.technologyStack.slice(0, 6).join(" · ")}
                </p>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row lg:flex-col">
                <MagneticButton radius={40} className="w-full sm:w-auto lg:w-full">
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    onClick={() => onInspect(activeProject)}
                    className="w-full"
                  >
                    <span>Case Study Details</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </Button>
                </MagneticButton>

                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[2px] border border-[#F5F8FF]/25 px-5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#F5F8FF] transition-colors duration-300 hover:bg-[#F5F8FF] hover:text-[#05070B]"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              <div className="flex items-center justify-between border-t border-[#F5F8FF]/12 pt-5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#F5F8FF]/20 text-[#F5F8FF] transition-[background-color,color,border-color] duration-300 hover:border-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#05070B]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
                <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next project"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#F5F8FF]/20 text-[#F5F8FF] transition-[background-color,color,border-color] duration-300 hover:border-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#05070B]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </ClipReveal>
      </Scroll3DStage>
    </div>
  );
}
