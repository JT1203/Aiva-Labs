import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { SITE_CONFIG } from "@/data/site";
import { FinalCtaSection } from "@/components/FinalCtaSection";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.seoTitle.replace(" | AIVA Labs", ""),
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.seoDescription,
        provider: {
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: baseUrl,
          telephone: SITE_CONFIG.phoneDisplay,
        },
        areaServed: ["IN", "US", "GB"],
        serviceType: service.capabilities,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${baseUrl}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: `${baseUrl}/services/${service.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="border-b border-[#F5F8FF]/12 bg-[#05070B] pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#94A3B8] transition-colors hover:text-[#00D9FF]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            All services
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#00D9FF] tabular-nums">
                Service {service.code}
              </span>
              <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F8FF] sm:text-6xl">
                {service.title}
              </h1>
              <p className="text-lg text-[#F5F8FF]">{service.tagline}</p>
              <p className="max-w-3xl text-base leading-relaxed text-[#94A3B8]">
                {service.overview}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                className="inline-flex h-12 items-center gap-2 rounded-[2px] bg-[#00D9FF] px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#05070B] transition-colors hover:bg-[#F5F8FF]"
              >
                Discuss {service.shortTitle}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#F5F8FF]/12 bg-[#05070B] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#F5F8FF] sm:text-3xl">
              What&apos;s included
            </h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[#F5F8FF]/12 pt-6 text-sm text-[#F5F8FF] sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-baseline gap-2.5">
                  <span className="text-[#00D9FF]" aria-hidden="true">
                    &mdash;
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6 lg:border-l lg:border-[#F5F8FF]/12 lg:pl-12">
            <h2 className="font-display text-2xl font-bold text-[#F5F8FF] sm:text-3xl">
              What you receive
            </h2>
            <ul className="divide-y divide-[#F5F8FF]/12 border-t border-[#F5F8FF]/12">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#05070B] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#00D9FF]">
                Real-world examples
              </p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F8FF]">
                How businesses use {service.shortTitle}
              </h2>
            </div>

            <div className="grid border-y border-[#F5F8FF]/12 md:grid-cols-3 md:divide-x md:divide-[#F5F8FF]/12">
              {service.useCases.map((useCase) => (
                <div key={useCase.title} className="py-8 md:px-6 md:first:pl-0 md:last:pr-0 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-[#F5F8FF]">
                    {useCase.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94A3B8]">
                    {useCase.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-xl font-semibold text-[#F5F8FF]">
              Other services from AIVA Labs
            </h2>
            <div className="grid border-y border-[#F5F8FF]/12 sm:grid-cols-2 lg:grid-cols-5 sm:divide-x sm:divide-[#F5F8FF]/12">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group p-5 transition-colors hover:bg-[#00D9FF] hover:text-[#05070B]"
                >
                  <span className="font-mono text-xs text-[#00D9FF] tabular-nums group-hover:text-[#05070B]">
                    {item.code}
                  </span>
                  <p className="mt-2 font-display text-sm font-semibold text-[#F5F8FF] group-hover:text-[#05070B]">
                    {item.shortTitle}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection
        headline={`Ready to plan your ${service.shortTitle} project?`}
      />
    </>
  );
}
