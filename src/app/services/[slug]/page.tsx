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

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.siteUrl,
      telephone: SITE_CONFIG.phoneDisplay,
    },
    areaServed: ["IN", "US", "GB"],
    serviceType: service.capabilities,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <section className="border-b border-[#F3F3EE]/12 bg-[#0E0E11] pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6] transition-colors hover:text-[#C6F135]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            All services
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6F135] tabular-nums">
                Service {service.code}
              </span>
              <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-[-0.035em] text-[#F3F3EE] sm:text-6xl">
                {service.title}
              </h1>
              <p className="text-lg text-[#F3F3EE]">{service.tagline}</p>
              <p className="max-w-3xl text-base leading-relaxed text-[#9E9EA6]">
                {service.overview}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                className="inline-flex h-12 items-center gap-2 rounded-[2px] bg-[#C6F135] px-6 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#0E0E11] transition-colors hover:bg-[#F3F3EE]"
              >
                Discuss {service.shortTitle}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#F3F3EE]/12 bg-[#0E0E11] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#F3F3EE] sm:text-3xl">
              What&apos;s included
            </h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-[#F3F3EE]/12 pt-6 text-sm text-[#F3F3EE] sm:grid-cols-2">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-baseline gap-2.5">
                  <span className="text-[#C6F135]" aria-hidden="true">
                    &mdash;
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6 lg:border-l lg:border-[#F3F3EE]/12 lg:pl-12">
            <h2 className="font-display text-2xl font-bold text-[#F3F3EE] sm:text-3xl">
              What you receive
            </h2>
            <ul className="divide-y divide-[#F3F3EE]/12 border-t border-[#F3F3EE]/12">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-4 text-sm leading-relaxed text-[#9E9EA6] sm:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#0E0E11] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C6F135]">
                Real-world examples
              </p>
              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F3F3EE]">
                How businesses use {service.shortTitle}
              </h2>
            </div>

            <div className="grid border-y border-[#F3F3EE]/12 md:grid-cols-3 md:divide-x md:divide-[#F3F3EE]/12">
              {service.useCases.map((useCase) => (
                <div key={useCase.title} className="py-8 md:px-6 md:first:pl-0 md:last:pr-0 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-[#F3F3EE]">
                    {useCase.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#9E9EA6]">
                    {useCase.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-xl font-semibold text-[#F3F3EE]">
              Other services from AIVA Labs
            </h2>
            <div className="grid border-y border-[#F3F3EE]/12 sm:grid-cols-2 lg:grid-cols-5 sm:divide-x sm:divide-[#F3F3EE]/12">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group p-5 transition-colors hover:bg-[#C6F135] hover:text-[#0E0E11]"
                >
                  <span className="font-mono text-xs text-[#C6F135] tabular-nums group-hover:text-[#0E0E11]">
                    {item.code}
                  </span>
                  <p className="mt-2 font-display text-sm font-semibold text-[#F3F3EE] group-hover:text-[#0E0E11]">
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
