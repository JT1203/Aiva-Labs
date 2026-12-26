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

      <section className="border-b border-[#8998AE]/15 bg-[#05070B] pt-32 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-mono text-xs text-[#8998AE] uppercase tracking-[0.12em] hover:text-[#00D9FF] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All services
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <span className="font-mono text-xs tracking-[0.18em] text-[#00D9FF] uppercase tabular-nums">
                Service {service.code}
              </span>
              <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#F5F8FF] sm:text-5xl">
                {service.title}
              </h1>
              <p className="text-lg text-[#DCE6F5]">{service.tagline}</p>
              <p className="max-w-3xl text-base leading-relaxed text-[#8998AE]">
                {service.overview}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/contact?service=${encodeURIComponent(service.shortTitle)}`}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#087FFF] px-6 text-xs font-semibold tracking-[0.08em] text-[#F5F8FF] uppercase shadow-[0_0_24px_rgba(8,127,255,0.34)] transition-colors hover:bg-[#1A8BFF]"
              >
                Discuss {service.shortTitle}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#8998AE]/15 bg-[#060912] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]/70 p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#F5F8FF]">
              What&apos;s included
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-[#8998AE]/15 pt-5 text-sm text-[#DCE6F5]">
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

          <div className="lg:col-span-6 rounded-3xl border border-[#8998AE]/18 bg-[#0B1220]/70 p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-semibold text-[#F5F8FF]">
              What you receive
            </h2>
            <ul className="divide-y divide-[#8998AE]/15 border-t border-[#8998AE]/15">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="py-4 text-sm sm:text-base leading-relaxed text-[#8998AE]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#05070B] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 space-y-12">
          <div className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#00D9FF] uppercase">
                Real-world examples
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F8FF]">
                How businesses use {service.shortTitle}
              </h2>
            </div>

            <div className="grid gap-6 border-t border-[#8998AE]/15 pt-8 md:grid-cols-3">
              {service.useCases.map((useCase) => (
                <div
                  key={useCase.title}
                  className="rounded-2xl border border-[#8998AE]/15 bg-[#0B1220]/60 p-6 space-y-2"
                >
                  <h3 className="font-display text-lg font-medium text-[#F5F8FF]">
                    {useCase.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#8998AE]">
                    {useCase.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#8998AE]/15 pt-12 space-y-6">
            <h2 className="font-display text-xl font-medium text-[#F5F8FF]">
              Other services from AIVA Labs
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {otherServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="rounded-2xl border border-[#8998AE]/15 bg-[#0B1220]/60 p-4 transition-colors hover:border-[#00D9FF]/45"
                >
                  <span className="font-mono text-xs text-[#00D9FF] tabular-nums">
                    {item.code}
                  </span>
                  <p className="mt-1 font-display text-sm font-medium text-[#F5F8FF]">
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
