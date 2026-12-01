"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import type { PortfolioProject } from "@/data/work";

interface ProjectShowcaseSliderProps {
  project: PortfolioProject;
}

const STUDIO_EASE = [0.22, 1, 0.36, 1] as const;

export function ProjectShowcaseSlider({ project }: ProjectShowcaseSliderProps) {
  const slides = [
    {
      id: "desktop",
      step: "01",
      title: "Full Business Website & Product Catalogue",
      description:
        "Clean multi-page website built for Jeel Elegant Surfaces in Rajkot—organizing wooden flooring, SPC flooring, gym tiles, and turf so customers find what they need fast.",
      image: project.screenshots.desktop,
      alt: `${project.name} desktop website screenshot`,
      isMobile: false,
    },
    {
      id: "estimator",
      step: "02",
      title: "Interactive Installation Cost Estimator",
      description:
        "Prospects choose their flooring type and room size to see a rough cost estimate before reaching out—filtering serious buyers and saving the sales team hours.",
      image: project.screenshots.estimator,
      alt: `${project.name} installation cost estimator screenshot`,
      isMobile: false,
    },
    {
      id: "mobile",
      step: "03",
      title: "Mobile-First Layout & Direct WhatsApp Enquiries",
      description:
        "Built for customers browsing on their phones, with instant WhatsApp enquiry buttons that pre-fill the product details they were viewing.",
      image: project.screenshots.mobile,
      alt: `${project.name} mobile website screenshot`,
      isMobile: true,
    },
  ] as const;

  const [index, setIndex] = useState(0);
  const current = slides[index];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1F1B16]/10 bg-white shadow-[0_4px_20px_rgba(31,27,22,0.05)]">
      <div className="grid lg:grid-cols-12">
        {/* Slider Visual Stage */}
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

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F1B16]/15 bg-white text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1F1B16]/15 bg-white text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="relative min-h-[260px] sm:min-h-[340px] flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3, ease: STUDIO_EASE }}
                className="w-full"
              >
                {current.isMobile ? (
                  <div className="flex justify-center py-2">
                    <div className="w-[210px] overflow-hidden rounded-xl border border-[#1F1B16]/15 bg-[#1F1B16] p-1.5 shadow-[0_8px_24px_rgba(31,27,22,0.12)]">
                      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-white">
                        <Image
                          src={current.image}
                          alt={current.alt}
                          fill
                          sizes="210px"
                          className="object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-xl border border-[#1F1B16]/10 bg-white shadow-[0_6px_20px_rgba(31,27,22,0.06)]">
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={current.image}
                        alt={current.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 56vw"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Dots */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2" role="tablist" aria-label="Showcase slides">
              {slides.map((s, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Slide ${idx + 1}: ${s.title}`}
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
              {current.step} / 03
            </span>
          </div>
        </div>

        {/* Slide Copy & Actions */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: STUDIO_EASE }}
              className="space-y-4"
            >
              <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                Feature {current.step} &middot; {project.name}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#1F1B16]">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#575046]">
                {current.description}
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
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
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
    </div>
  );
}
