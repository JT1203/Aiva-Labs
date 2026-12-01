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

      <section className="border-b border-[#1F1B16]/10 bg-[#F7F4EE] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#575046] hover:text-[#1F1B16] transition-colors duration-150"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            All services
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-xs font-medium text-[#1D4ED8] tabular-nums">
                Service {service.code}
              </span>
              <h1 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#1F1B16] sm:text-5xl">
                {service.title}
              </h1>
              <p className="text-lg text-[#1F1B16]">{service.tagline}</p>
              <p className="max-w-3xl text-base leading-relaxed text-[#575046]">
                {service.overview}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#1F1B16] px-6 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#332D25] active:scale-[0.98]"
              >
                Discuss {service.shortTitle}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 border-b border-[#1F1B16]/10">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-2xl border border-[#1F1B16]/10 bg-[#F7F4EE]/60 p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-medium text-[#1F1B16]">
              What&apos;s included
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[#1F1B16]/10 pt-5 text-sm text-[#1F1B16]">
              {service.capabilities.map((cap) => (
                <li key={cap} className="flex items-baseline gap-2.5">
                  <span className="text-[#1D4ED8]" aria-hidden="true">
                    &mdash;
                  </span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-[#1F1B16]/10 bg-[#F7F4EE]/60 p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-medium text-[#1F1B16]">
              What you receive
            </h2>
            <ul className="divide-y divide-[#1F1B16]/10 border-t border-[#1F1B16]/10">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-4 text-sm sm:text-base leading-relaxed text-[#575046]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F4EE] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-12">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-[#1D4ED8]">Real-world examples</p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#1F1B16]">
                How businesses use {service.shortTitle}
              </h2>
            </div>

            <div className="grid gap-8 border-t border-[#1F1B16]/10 pt-8 md:grid-cols-3">
              {service.useCases.map((useCase) => (
                <div key={useCase.title} className="space-y-2">
                  <h3 className="font-display text-lg font-medium text-[#1F1B16]">
                    {useCase.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#575046]">
                    {useCase.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#1F1B16]/10 pt-12 space-y-6">
            <h2 className="font-display text-xl font-medium text-[#1F1B16]">
              Other services from AIVA Labs
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="rounded-xl border border-[#1F1B16]/10 bg-white p-4 transition-colors duration-150 hover:border-[#1F1B16]/30"
                >
                  <span className="font-mono text-xs text-[#787065] tabular-nums">
                    {item.code}
                  </span>
                  <p className="mt-1 font-display text-sm font-medium text-[#1F1B16]">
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
