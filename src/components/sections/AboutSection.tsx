"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { NEURAL_CAPABILITIES, SITE_CONFIG } from "@/data/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/MotionPrimitives";

export function AboutSection() {
  const [activeId, setActiveId] = useState<string>(NEURAL_CAPABILITIES[0].id);

  return (
    <section
      id="about"
      className="relative bg-[#0E0E11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start">
          {/* Left: Studio Introduction */}
          <div className="lg:col-span-5 space-y-8">
            <SectionHeading
              index="02"
              eyebrow="About AIVA · Connected Intelligence"
              title="One Studio. Four Intelligent Disciplines."
              highlight="Four Intelligent Disciplines."
              description="Founded by Jeel Talsaniya in Rajkot, India, AIVA Labs operates as a connected intelligence studio — uniting AI, engineering, automation and design to ship dependable digital systems for businesses across India, the USA and the UK."
            />

            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
              {SITE_CONFIG.tagline}
            </p>

            <div className="border-t border-[#F3F3EE]/12 pt-6">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#F3F3EE] transition-colors duration-150 hover:text-[#C6F135]"
              >
                <span>More About AIVA Labs</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right: Editorial Four-Discipline Index (flat dividers, no 3D neural box) */}
          <Reveal className="lg:col-span-7 border-t border-[#F3F3EE]/16">
            {NEURAL_CAPABILITIES.map((cap) => {
              const isSelected = activeId === cap.id;

              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  onMouseEnter={() => setActiveId(cap.id)}
                  className={`group flex w-full flex-col gap-4 border-b border-[#F3F3EE]/12 px-4 py-7 text-left transition-colors duration-150 sm:px-6 ${
                    isSelected
                      ? "bg-[#141418] text-[#F3F3EE]"
                      : "bg-transparent text-[#9E9EA6] hover:bg-[#141418]/60 hover:text-[#F3F3EE]"
                  }`}
                >
                  <div className="flex w-full items-baseline justify-between gap-6">
                    <div className="flex items-baseline gap-6 sm:gap-8">
                      <span
                        className={`font-display text-3xl font-bold leading-none tabular-nums sm:text-5xl transition-colors duration-150 ${
                          isSelected ? "text-[#C6F135]" : "text-[#F3F3EE]/25"
                        }`}
                      >
                        {cap.code}
                      </span>
                      <span className="font-display text-xl font-bold tracking-[-0.02em] text-[#F3F3EE] sm:text-2xl">
                        {cap.title}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 transition-colors duration-150 ${
                        isSelected ? "bg-[#C6F135]" : "bg-[#F3F3EE]/20"
                      }`}
                    />
                  </div>

                  <div className="pl-0 sm:pl-20 space-y-4">
                    <p className="max-w-xl text-sm leading-relaxed text-[#9E9EA6]">
                      {cap.description}
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em]">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className={
                            isSelected ? "text-[#C6F135]" : "text-[#7F7F87]"
                          }
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
