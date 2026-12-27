import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { PORTFOLIO_PROJECTS, getProjectBySlug } from "@/data/work";
import { SITE_CONFIG } from "@/data/site";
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

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: `${project.name} — ${project.category} Case Study`,
        creator: {
          "@type": "Organization",
          name: project.developedBy,
        },
        about: project.industry,
        ...(project.liveUrl ? { url: project.liveUrl } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Our Work",
            item: `${baseUrl}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: `${baseUrl}/work/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />

      <section className="border-b border-[#F5F8FF]/12 bg-[#05070B] pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8] transition-colors hover:text-[#00D9FF]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            Back to our work
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center bg-[#F5F8FF] px-4 py-2">
                <Image
                  src={project.logoPath}
                  alt={`${project.name} logo`}
                  width={160}
                  height={40}
                  unoptimized
                  className="h-7 w-auto object-contain"
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                  <p className="text-[#00D9FF]">
                    Case Study &middot; {project.location}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-[#F5F8FF]">
                    <span
                      className={`h-1.5 w-1.5 ${
                        project.isPrototype ? "bg-[#73829A]" : "bg-[#00D9FF]"
                      }`}
                      aria-hidden="true"
                    />
                    {project.status}
                  </span>
                </div>
                <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F8FF] sm:text-6xl">
                  {project.name}
                </h1>
                <p className="max-w-3xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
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
                  className="inline-flex h-11 items-center gap-2 rounded-[2px] bg-[#00D9FF] px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#05070B] transition-colors hover:bg-[#F5F8FF]"
                >
                  Visit live site
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              ) : null}
              <Link
                href="/contact"
                className={`inline-flex h-11 items-center gap-2 rounded-[2px] px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                  project.liveUrl
                    ? "border border-[#F5F8FF]/25 text-[#F5F8FF] hover:bg-[#F5F8FF] hover:text-[#05070B]"
                    : "bg-[#00D9FF] text-[#05070B] hover:bg-[#F5F8FF]"
                }`}
              >
                Start your project
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-6 border-t border-[#F5F8FF]/12 pt-8 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Project ID
              </dt>
              <dd className="mt-1 font-mono text-sm text-[#F5F8FF] tabular-nums">
                {project.id}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Industry
              </dt>
              <dd className="mt-1 text-sm text-[#F5F8FF]">{project.industry}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Category
              </dt>
              <dd className="mt-1 text-sm text-[#F5F8FF]">{project.category}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Location
              </dt>
              <dd className="mt-1 text-sm text-[#F5F8FF]">{project.location}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#73829A]">
                Status
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#00D9FF]">
                {project.status}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-b border-[#F5F8FF]/12 bg-[#05070B] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
              Interface Previews
            </p>
            <h2 className="font-display text-2xl font-bold text-[#F5F8FF] sm:text-3xl">
              {mobileViews.length > 0
                ? "Desktop, interactive tools, and mobile views"
                : "Product interface & live workspace view"}
            </h2>
          </div>

          <div
            className={
              mobileViews.length > 0
                ? "grid gap-8 lg:grid-cols-12 lg:items-start"
                : "space-y-8"
            }
          >
            <div className={mobileViews.length > 0 ? "lg:col-span-8 space-y-8" : "space-y-8"}>
              {desktopViews.map((view, idx) => (
                <div key={view.id} className="overflow-hidden border border-[#F5F8FF]/14 bg-[#0B0F17]">
                  <div className="flex items-center justify-between border-b border-[#F5F8FF]/12 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">
                    <span>{view.label}</span>
                    {view.badge ? (
                      <span className="text-[#00D9FF] tabular-nums">{view.badge}</span>
                    ) : null}
                  </div>
                  <Image
                    src={view.image}
                    alt={view.alt}
                    width={view.width}
                    height={view.height}
                    sizes={
                      mobileViews.length > 0
                        ? "(max-width: 1024px) 100vw, 65vw"
                        : "(max-width: 1024px) 100vw, 1280px"
                    }
                    priority={idx === 0}
                    className="block h-auto w-full"
                  />
                </div>
              ))}
            </div>

            {mobileViews.length > 0 ? (
              <div className="lg:col-span-4 space-y-6">
                {mobileViews.map((view) => (
                  <div key={view.id} className="mx-auto max-w-[300px] overflow-hidden border border-[#F5F8FF]/14 bg-[#0B0F17] p-3">
                    <div className="mb-3 flex items-center justify-between border-b border-[#F5F8FF]/12 pb-2.5 px-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#94A3B8]">
                      <span>{view.label}</span>
                      {view.badge ? (
                        <span className="text-[#00D9FF] tabular-nums">{view.badge}</span>
                      ) : null}
                    </div>
                    <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#05070B]">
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

      <section className="bg-[#05070B] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#F5F8FF]">
              About the project
            </h2>
            <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {project.overview}
            </p>
            {project.liveUrl ? (
              <div className="pt-2">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#00D9FF] hover:text-[#F5F8FF]"
                >
                  Open live hosted website
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-8 space-y-12 lg:border-l lg:border-[#F5F8FF]/12 lg:pl-12">
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#F5F8FF]">
                What was needed
              </h2>
              <ul className="divide-y divide-[#F5F8FF]/12 border-y border-[#F5F8FF]/12">
                {project.businessRequirements.map((req) => (
                  <li
                    key={req}
                    className="py-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base"
                  >
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#F5F8FF]">
                What AIVA Labs built
              </h2>
              <ul className="divide-y divide-[#F5F8FF]/12 border-y border-[#F5F8FF]/12">
                {project.digitalSolution.map((sol) => (
                  <li
                    key={sol}
                    className="flex items-baseline gap-3 py-4 text-sm leading-relaxed text-[#F5F8FF] sm:text-base"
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

      <section className="border-t border-[#F5F8FF]/12 bg-[#05070B] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#F5F8FF]">
              Included features
            </h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-[#F5F8FF]/12 pt-5 text-sm text-[#F5F8FF] sm:grid-cols-2">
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
            <h2 className="font-display text-2xl font-bold text-[#F5F8FF]">
              Built with
            </h2>
            <div className="flex flex-wrap gap-2 border-t border-[#F5F8FF]/12 pt-5">
              {project.technologyStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[2px] border border-[#F5F8FF]/16 px-3 py-1.5 font-mono text-xs text-[#94A3B8]"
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
