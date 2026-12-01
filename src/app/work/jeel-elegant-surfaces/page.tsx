import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { getProjectBySlug } from "@/data/work";
import { FinalCtaSection } from "@/components/FinalCtaSection";

const project = getProjectBySlug("jeel-elegant-surfaces")!;

export const metadata: Metadata = {
  title: `${project.name} Case Study | Our Work`,
  description:
    "Case study of Jeel Elegant Surfaces — business website development, interactive surface visualizer, flooring cost estimator, and WhatsApp enquiry integration by AIVA Labs.",
  alternates: {
    canonical: "/work/jeel-elegant-surfaces",
  },
  openGraph: {
    title: `${project.name} — AIVA Labs Case Study`,
    description: project.shortDescription,
    url: "/work/jeel-elegant-surfaces",
  },
};

export default function JeelElegantSurfacesCaseStudyPage() {
  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} — Business Website Case Study`,
    creator: {
      "@type": "Organization",
      name: project.developedBy,
    },
    about: project.industry,
    url: project.liveUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />

      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#575046] hover:text-[#1F1B16] transition-colors duration-150"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Back to our work
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center rounded-lg border border-[#1F1B16]/10 bg-white px-4 py-2">
                <Image
                  src={project.logoPath}
                  alt={`${project.name} logo`}
                  width={160}
                  height={40}
                  unoptimized
                  className="h-8 w-auto object-contain"
                />
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-[#1D4ED8] tabular-nums">
                  Client story &middot; {project.location}
                </p>
                <h1 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#1F1B16] sm:text-5xl">
                  {project.name}
                </h1>
                <p className="max-w-3xl text-base leading-relaxed text-[#575046] sm:text-lg">
                  {project.shortDescription}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1F1B16] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98]"
              >
                Visit live website
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#1F1B16]/15 bg-white px-6 text-sm font-medium text-[#1F1B16] transition-colors duration-150 hover:border-[#1F1B16]/35"
              >
                Start your project
                <ArrowUpRight className="h-4 w-4 text-[#575046]" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-6 border-t border-[#1F1B16]/10 pt-8 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <dt className="text-xs text-[#787065]">Project ID</dt>
              <dd className="mt-1 font-mono text-sm text-[#1F1B16] tabular-nums">
                {project.id}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#787065]">Industry</dt>
              <dd className="mt-1 text-sm text-[#1F1B16]">{project.industry}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#787065]">Category</dt>
              <dd className="mt-1 text-sm text-[#1F1B16]">{project.category}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#787065]">Location</dt>
              <dd className="mt-1 text-sm text-[#1F1B16]">{project.location}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#787065]">Status</dt>
              <dd className="mt-1 text-sm font-medium text-[#1F1B16]">
                {project.status}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-b border-[#1F1B16]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#1D4ED8]">
              Website previews
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1B16]">
              Desktop, cost estimator, and mobile views
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="overflow-hidden rounded-2xl border border-[#1F1B16]/10 bg-[#F7F4EE]">
                <div className="flex items-center justify-between border-b border-[#1F1B16]/10 px-4 py-2.5 text-xs text-[#787065]">
                  <span>Desktop homepage</span>
                  <span className="font-mono tabular-nums">1440px</span>
                </div>
                <div className="relative aspect-[16/10] w-full bg-white">
                  <Image
                    src={project.screenshots.desktop}
                    alt={`${project.name} desktop homepage screenshot`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#1F1B16]/10 bg-[#F7F4EE]">
                <div className="flex items-center justify-between border-b border-[#1F1B16]/10 px-4 py-2.5 text-xs text-[#787065]">
                  <span>Installation cost estimator</span>
                  <span className="font-mono">contact.html</span>
                </div>
                <div className="relative aspect-[16/10] w-full bg-white">
                  <Image
                    src={project.screenshots.estimator}
                    alt={`${project.name} flooring cost estimator screenshot`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="mx-auto max-w-[300px] overflow-hidden rounded-2xl border border-[#1F1B16]/10 bg-[#F7F4EE] p-3">
                <div className="flex items-center justify-between border-b border-[#1F1B16]/10 pb-2.5 mb-3 px-1 text-xs text-[#787065]">
                  <span>Mobile view</span>
                  <span className="font-mono tabular-nums">390px</span>
                </div>
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-white">
                  <Image
                    src={project.screenshots.mobile}
                    alt={`${project.name} mobile responsive screenshot`}
                    fill
                    sizes="300px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F4EE] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-2xl border border-[#1F1B16]/10 bg-white p-6 sm:p-8 space-y-4 self-start">
            <h2 className="font-display text-2xl font-medium text-[#1F1B16]">
              About the business
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#575046]">
              {project.overview}
            </p>
            <div className="pt-2">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#1D4ED8] underline underline-offset-4 hover:text-[#1F1B16]"
              >
                Open live hosted website
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-2xl border border-[#1F1B16]/10 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-[#1F1B16]">
                What the client needed
              </h2>
              <ul className="divide-y divide-[#1F1B16]/10 border-t border-[#1F1B16]/10">
                {project.businessRequirements.map((req) => (
                  <li
                    key={req}
                    className="py-4 text-sm sm:text-base leading-relaxed text-[#575046]"
                  >
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1F1B16]/10 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-medium text-[#1F1B16]">
                What AIVA Labs built
              </h2>
              <ul className="divide-y divide-[#1F1B16]/10 border-t border-[#1F1B16]/10">
                {project.digitalSolution.map((sol) => (
                  <li
                    key={sol}
                    className="flex items-baseline gap-3 py-4 text-sm sm:text-base leading-relaxed text-[#575046]"
                  >
                    <span className="text-[#1D4ED8]" aria-hidden="true">
                      &rarr;
                    </span>
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1F1B16]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-medium text-[#1F1B16]">
              Included features
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[#1F1B16]/10 pt-5 text-sm text-[#1F1B16]">
              {project.verifiedFeatures.map((feat) => (
                <li key={feat} className="flex items-baseline gap-2.5">
                  <span className="text-[#1D4ED8]" aria-hidden="true">
                    &mdash;
                  </span>
                  <span className="capitalize">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-medium text-[#1F1B16]">
              Built with
            </h2>
            <p className="border-t border-[#1F1B16]/10 pt-5 font-mono text-sm leading-loose text-[#575046]">
              {project.technologyStack.join(" · ")}
            </p>
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Want a similar website or tool for your business?"
        description="Whether you need a custom business website, an interactive product previewer, or an instant cost estimator, we build it around your products."
        primaryLabel="Start your project"
        primaryHref="/contact"
      />
    </>
  );
}
