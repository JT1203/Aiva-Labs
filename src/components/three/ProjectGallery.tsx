"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import type { PortfolioProject } from "@/data/work";

interface ProjectGalleryProps {
  projects: PortfolioProject[];
  onInspect: (project: PortfolioProject) => void;
}

export function ProjectGallery({ projects, onInspect }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewOverrides, setViewOverrides] = useState<Record<string, string>>({});
  const [pointerTilt, setPointerTilt] = useState({ x: 0, y: 0 });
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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({ x: nx * 10, y: -ny * 7 });
  };

  const resetTilt = () => setPointerTilt({ x: 0, y: 0 });

  const activeProject = projects[activeIndex];
  const activeViewId =
    viewOverrides[activeProject.id] ?? activeProject.views[0]?.id;
  const activeView =
    activeProject.views.find((v) => v.id === activeViewId) ??
    activeProject.views[0];

  return (
    <div className="space-y-10">
      {/* 3D Perspective Stage */}
      <div
        className="relative overflow-hidden py-8 sm:py-12"
        style={{ perspective: "1800px" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
      >
        <div className="relative mx-auto flex h-[380px] sm:h-[470px] lg:h-[520px] max-w-6xl items-center justify-center">
          {projects.map((project, idx) => {
            let delta = idx - activeIndex;
            if (delta > count / 2) delta -= count;
            if (delta < -count / 2) delta += count;

            const isCenter = delta === 0;
            const isSide = Math.abs(delta) === 1;
            const hidden = Math.abs(delta) > 1;

            const viewId = viewOverrides[project.id] ?? project.views[0]?.id;
            const view =
              project.views.find((v) => v.id === viewId) ?? project.views[0];

            return (
              <motion.div
                key={project.id}
                initial={false}
                animate={{
                  x: isCenter ? 0 : delta * 340,
                  z: isCenter ? 80 : isSide ? -180 : -340,
                  rotateY: isCenter
                    ? pointerTilt.x
                    : delta < 0
                      ? 26
                      : -26,
                  rotateX: isCenter ? pointerTilt.y : 0,
                  scale: isCenter ? 1 : isSide ? 0.78 : 0.62,
                  opacity: isCenter ? 1 : isSide ? 0.42 : 0,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 26,
                }}
                style={{
                  transformStyle: "preserve-3d",
                  zIndex: isCenter ? 30 : isSide ? 15 : 1,
                  pointerEvents: hidden ? "none" : "auto",
                }}
                onClick={() => {
                  if (isCenter) {
                    onInspect(project);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                role="button"
                tabIndex={hidden ? -1 : 0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isCenter) onInspect(project);
                    else setActiveIndex(idx);
                  }
                }}
                aria-label={
                  isCenter
                    ? `Inspect ${project.name} case study`
                    : `Select ${project.name}`
                }
                data-cursor="interactive"
                className={`absolute w-[92%] sm:w-[78%] lg:w-[72%] max-w-[780px] overflow-hidden rounded-2xl border bg-[#0B1220] transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9FF] ${
                  isCenter
                    ? "border-[#00D9FF]/45 shadow-[0_32px_90px_rgba(0,0,0,0.75),0_0_50px_rgba(8,127,255,0.2)] cursor-pointer"
                    : "border-[#8998AE]/20 shadow-[0_24px_60px_rgba(0,0,0,0.65)] cursor-pointer"
                }`}
              >
                {/* Floating 3D Browser Chrome */}
                <div className="flex items-center justify-between border-b border-[#8998AE]/15 bg-[#070C17]/95 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/75" />
                  </div>
                  <div className="hidden sm:flex items-center gap-2 rounded-full border border-[#8998AE]/15 bg-[#05070B]/80 px-3.5 py-1 font-mono text-[10px] text-[#8998AE]">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        project.isPrototype ? "bg-amber-400" : "bg-[#00D9FF]"
                      }`}
                    />
                    <span className="truncate max-w-[260px]">
                      {project.liveUrl
                        ? project.liveUrl.replace(/^https?:\/\//, "")
                        : `prototype://${project.slug}.aivalabs`}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#00D9FF] uppercase">
                    {project.isPrototype ? "Prototype" : "Live"}
                  </span>
                </div>

                {/* Screenshot Viewport */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#05070B]">
                  {view ? (
                    view.isMobile ? (
                      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(8,127,255,0.16)_0%,#05070B_75%)] p-4">
                        <div className="relative h-full aspect-[9/19] overflow-hidden rounded-xl border border-[#00D9FF]/35 shadow-2xl">
                          <Image
                            src={view.image}
                            alt={view.alt}
                            fill
                            sizes="240px"
                            className="object-cover object-top"
                          />
                        </div>
                      </div>
                    ) : (
                      <Image
                        src={view.image}
                        alt={view.alt}
                        fill
                        sizes="(max-width: 1024px) 92vw, 760px"
                        loading="lazy"
                        className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                      />
                    )
                  ) : null}

                  {/* Bottom gradient veil for subtle depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#05070B]/85 via-[#05070B]/25 to-transparent"
                  />
                  <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#F5F8FF]/90 uppercase">
                      {project.id}
                    </span>
                    <span className="font-mono text-[10px] text-[#00D9FF]">
                      Click to inspect details
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Active Project Metadata & Controls */}
      <div className="mx-auto max-w-6xl rounded-3xl border border-[#8998AE]/15 bg-[#0B1220]/70 p-6 sm:p-8 backdrop-blur-md">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#00D9FF]/25 bg-[#087FFF]/12 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[#00D9FF] uppercase">
                {activeProject.industry}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.12em] uppercase ${
                  activeProject.isPrototype
                    ? "border-amber-400/35 bg-amber-400/10 text-amber-300"
                    : "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                }`}
              >
                {activeProject.status}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#F5F8FF]">
                {activeProject.name}
              </h3>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#8998AE]">
              {activeProject.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {activeProject.technologyStack.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#8998AE]/15 bg-[#05070B]/70 px-2.5 py-1 font-mono text-[11px] text-[#B8C6DC]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5 lg:items-end">
            {/* Multi-view switcher if project has multiple screenshots */}
            {activeProject.views.length > 1 ? (
              <div className="flex flex-wrap gap-1.5 rounded-full border border-[#8998AE]/15 bg-[#05070B]/75 p-1">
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
                      data-cursor="interactive"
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
            ) : null}

            {/* Primary actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onInspect(activeProject)}
                data-cursor="interactive"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#087FFF] px-5 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase shadow-[0_0_24px_rgba(8,127,255,0.3)] transition-all hover:bg-[#1A8BFF]"
              >
                <span>Case Study Details</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {activeProject.liveUrl ? (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="interactive"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#8998AE]/25 bg-[#05070B]/70 px-5 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase transition-colors hover:border-[#00D9FF]/60"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#00D9FF]" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            {/* Carousel pagination */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous project"
                data-cursor="interactive"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8998AE]/25 bg-[#05070B]/70 text-[#F5F8FF] transition-colors hover:border-[#00D9FF]/60 hover:text-[#00D9FF]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-mono text-xs text-[#8998AE] tabular-nums">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Next project"
                data-cursor="interactive"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8998AE]/25 bg-[#05070B]/70 text-[#F5F8FF] transition-colors hover:border-[#00D9FF]/60 hover:text-[#00D9FF]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Quick selector strip */}
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {projects.map((project, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              data-cursor="interactive"
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                active
                  ? "border-[#00D9FF]/50 bg-[#087FFF]/12"
                  : "border-[#8998AE]/12 bg-[#0B1220]/45 hover:border-[#8998AE]/30"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] text-[#00D9FF] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                {project.isPrototype ? (
                  <span className="font-mono text-[9px] text-amber-300/90 uppercase">
                    Proto
                  </span>
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                )}
              </div>
              <p className="mt-1.5 truncate font-display text-sm font-medium text-[#F5F8FF]">
                {project.name}
              </p>
              <p className="mt-0.5 truncate text-[11px] text-[#8998AE]">
                {project.category}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
