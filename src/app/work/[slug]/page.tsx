import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { PORTFOLIO_PROJECTS, getProjectBySlug } from "@/data/work";
import { FinalCtaSection } from "@/components/FinalCtaSection";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found | Our Work",
    };
  }

  return {
    title: `${project.name} Case Study | Our Work`,
    description: `${project.name} — ${project.category} by ${project.developedBy}. ${project.shortDescription}`,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} — AIVA Labs Case Study`,
      description: project.shortDescription,
      url: `/work/${project.slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const desktopViews = project.views.filter((view) => !view.isMobile);
  const mobileViews = project.views.filter((view) => view.isMobile);

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} — ${project.category} Case Study`,
    creator: {
      "@type": "Organization",
      name: project.developedBy,
    },
    about: project.industry,
    ...(project.liveUrl ? { url: project.liveUrl } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />

      <section className="border-b border-[#8998AE]/15 bg-[#05070B] pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#8998AE] uppercase tracking-[0.12em] hover:text-[#00D9FF] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to our work
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center rounded-xl border border-[#8998AE]/20 bg-[#F5F8FF] px-4 py-2">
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
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-mono text-xs tracking-[0.14em] text-[#00D9FF] uppercase">
                    Case Study &middot; {project.location}
                  </p>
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
                <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
                  {project.name}
                </h1>
                <p className="max-w-3xl text-base leading-relaxed text-[#8998AE] sm:text-lg">
                  {project.shortDescription}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#087FFF] px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase shadow-[0_0_24px_rgba(8,127,255,0.34)] transition-colors hover:bg-[#1A8BFF]"
                >
                  Visit live site
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              <Link
                href="/contact"
                className={`inline-flex h-11 items-center gap-2 rounded-full px-6 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                  project.liveUrl
                    ? "border border-[#8998AE]/25 bg-[#0B1220] text-[#F5F8FF] hover:border-[#00D9FF]/55"
                    : "bg-[#087FFF] text-[#F5F8FF] shadow-[0_0_24px_rgba(8,127,255,0.34)] hover:bg-[#1A8BFF]"
                }`}
              >
                Start your project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-6 border-t border-[#8998AE]/15 pt-8 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                Project ID
              </dt>
              <dd className="mt-1 font-mono text-sm text-[#F5F8FF] tabular-nums">
                {project.id}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                Industry
              </dt>
              <dd className="mt-1 text-sm text-[#F5F8FF]">{project.industry}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                Category
              </dt>
              <dd className="mt-1 text-sm text-[#F5F8FF]">{project.category}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                Location
              </dt>
              <dd className="mt-1 text-sm text-[#F5F8FF]">{project.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.14em] text-[#8998AE] uppercase">
                Status
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#00D9FF]">
                {project.status}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-b border-[#8998AE]/15 bg-[#060912] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
              Interface Previews
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F8FF]">
              {mobileViews.length > 0
                ? "Desktop, interactive tools, and mobile views"
                : "Product interface & live workspace view"}
            </h2>
          </div>

          <div
            className={
              mobileViews.length > 0
                ? "grid gap-8 lg:grid-cols-12 lg:items-start"
                : "space-y-6"
            }
          >
            <div className={mobileViews.length > 0 ? "lg:col-span-8 space-y-6" : "space-y-6"}>
              {desktopViews.map((view, idx) => (
                <div
                  key={view.id}
                  className="overflow-hidden rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]"
                >
                  <div className="flex items-center justify-between border-b border-[#8998AE]/15 px-5 py-3 font-mono text-xs text-[#8998AE]">
                    <span>{view.label}</span>
                    {view.badge ? (
                      <span className="text-[#00D9FF] tabular-nums">{view.badge}</span>
                    ) : null}
                  </div>
                  <div className="bg-[#05070B]">
                    <Image
                      src={view.image}
                      alt={view.alt}
                      width={view.width}
                      height={view.height}
                      sizes={
                        mobileViews.length > 0
                          ? "(max-width: 1024px) 100vw, 65vw"
                          : "(max-width: 1024px) 100vw, 1152px"
                      }
                      priority={idx === 0}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            {mobileViews.length > 0 ? (
              <div className="lg:col-span-4 space-y-6">
                {mobileViews.map((view) => (
                  <div
                    key={view.id}
                    className="mx-auto max-w-[300px] overflow-hidden rounded-3xl border border-[#00D9FF]/25 bg-[#0B1220] p-3"
                  >
                    <div className="flex items-center justify-between border-b border-[#8998AE]/15 pb-2.5 mb-3 px-1 font-mono text-xs text-[#8998AE]">
                      <span>{view.label}</span>
                      {view.badge ? (
                        <span className="text-[#00D9FF] tabular-nums">{view.badge}</span>
                      ) : null}
                    </div>
                    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#05070B]">
                      <Image
                        src={view.image}
                        alt={view.alt}
                        fill
                        sizes="300px"
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-[#05070B] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]/70 p-6 sm:p-8 space-y-4 self-start">
            <h2 className="font-display text-2xl font-semibold text-[#F5F8FF]">
              About the project
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#8998AE]">
              {project.overview}
            </p>
            {project.liveUrl ? (
              <div className="pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.1em] text-[#00D9FF] uppercase hover:text-[#F5F8FF]"
                >
                  Open live hosted website
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]/70 p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#F5F8FF]">
                What was needed
              </h2>
              <ul className="divide-y divide-[#8998AE]/15 border-t border-[#8998AE]/15">
                {project.businessRequirements.map((req) => (
                  <li
                    key={req}
                    className="py-4 text-sm sm:text-base leading-relaxed text-[#8998AE]"
                  >
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]/70 p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#F5F8FF]">
                What AIVA Labs built
              </h2>
              <ul className="divide-y divide-[#8998AE]/15 border-t border-[#8998AE]/15">
                {project.digitalSolution.map((sol) => (
                  <li
                    key={sol}
                    className="flex items-baseline gap-3 py-4 text-sm sm:text-base leading-relaxed text-[#DCE6F5]"
                  >
                    <span className="text-[#00D9FF]" aria-hidden="true">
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

      <section className="border-t border-[#8998AE]/15 bg-[#060912] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#F5F8FF]">
              Included features
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[#8998AE]/15 pt-5 text-sm text-[#DCE6F5]">
              {project.verifiedFeatures.map((feat) => (
                <li key={feat} className="flex items-baseline gap-2.5">
                  <span className="text-[#00D9FF]" aria-hidden="true">
                    &mdash;
                  </span>
                  <span className="capitalize">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-semibold text-[#F5F8FF]">
              Built with
            </h2>
            <div className="flex flex-wrap gap-2 border-t border-[#8998AE]/15 pt-5">
              {project.technologyStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-[#8998AE]/18 bg-[#05070B] px-3 py-1.5 font-mono text-xs text-[#B8C6DC]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline="Want a similar website or tool for your business?"
        description="Whether you need a custom business website, a QR ordering or gym portal, or an AI automation platform, we build it around your workflow."
        primaryLabel="Start your project"
        primaryHref="/contact"
      />
    </>
  );
}
