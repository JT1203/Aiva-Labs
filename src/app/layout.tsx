import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Preloader } from "@/components/layout/Preloader";
import { SectionWipe } from "@/components/layout/SectionWipe";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { CommandPalette } from "@/components/CommandPalette";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-jetbrains",
  display: "swap",
});

const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();

export const viewport: Viewport = {
  themeColor: "#05070B",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default:
      "AIVA Labs — Website Development, AI Automation & Custom Web Applications",
    template: "%s | AIVA Labs",
  },
  description:
    "AIVA Labs builds custom business websites, web applications, AI & business automation workflows, and tailored software from Rajkot, Gujarat for clients across India, USA, and UK.",
  applicationName: SITE_CONFIG.name,
  category: "Technology & Software Development",
  authors: [{ name: SITE_CONFIG.founder, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.legalName,
  publisher: SITE_CONFIG.legalName,
  keywords: [
    "AIVA Labs",
    "website development",
    "web application development",
    "business automation",
    "AI automation agency",
    "custom software development",
    "AI solutions",
    "website development company in Rajkot",
    "web developer Ahmedabad",
    "web developer Gujarat",
    "automation developer India",
    "Next.js development studio",
    "UI/UX design",
    "Jeel Talsaniya",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["en_US", "en_GB"],
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title:
      "AIVA Labs — Website Development, AI Automation & Custom Web Applications",
    description:
      "Custom websites, web applications, AI & business automation, and tailored software engineered by AIVA Labs for India, USA & UK.",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "AIVA Labs — Website Development, AI Automation & Custom Web Applications",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "AIVA Labs — Website Development, AI Automation & Custom Web Applications",
    description:
      "Custom websites, web applications, AI & business automation, and tailored software engineered by AIVA Labs.",
    images: ["/images/og-preview.jpg"],
  },
  verification: gscVerification
    ? {
        google: gscVerification,
      }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${baseUrl}/#organization`,
        name: SITE_CONFIG.name,
        legalName: SITE_CONFIG.legalName,
        url: baseUrl,
        logo: `${baseUrl}/brand/logo.png`,
        image: `${baseUrl}/images/og-preview.jpg`,
        description:
          "AIVA Labs provides website development, web application development, AI solutions, business automation, custom software development, and data analytics dashboards.",
        slogan: SITE_CONFIG.tagline,
        founder: {
          "@type": "Person",
          name: SITE_CONFIG.founder,
        },
        telephone: SITE_CONFIG.phoneDisplay,
        ...(SITE_CONFIG.optionalEmail ? { email: SITE_CONFIG.optionalEmail } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rajkot",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 22.3039,
          longitude: 70.8022,
        },
        areaServed: [
          { "@type": "City", name: "Rajkot" },
          { "@type": "City", name: "Ahmedabad" },
          { "@type": "State", name: "Gujarat" },
          { "@type": "Country", name: "India" },
          { "@type": "Country", name: "United States" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AIVA Labs Digital Services",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Development",
                url: `${baseUrl}/services/web-development`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "AI & Workflow Automation",
                url: `${baseUrl}/services/ai-automation`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Custom Software & Web Application Development",
                url: `${baseUrl}/services/custom-software`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Business Management Solutions",
                url: `${baseUrl}/services/business-solutions`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Data Analytics & Dashboards",
                url: `${baseUrl}/services/data-analytics`,
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Website Maintenance & Technical Support",
                url: `${baseUrl}/services/maintenance`,
              },
            },
          ],
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_CONFIG.phoneDisplay,
            ...(SITE_CONFIG.optionalEmail
              ? { email: SITE_CONFIG.optionalEmail }
              : {}),
            contactType: "customer service",
            availableLanguage: ["English", "Hindi", "Gujarati"],
          },
        ],
        ...(SITE_CONFIG.socialLinks.length > 0
          ? { sameAs: SITE_CONFIG.socialLinks.map((s) => s.href) }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: SITE_CONFIG.name,
        description:
          "Website development, AI automation, and custom web application development studio.",
        publisher: { "@id": `${baseUrl}/#organization` },
        inLanguage: "en",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#05070B] text-[#F5F8FF] antialiased selection:bg-[#00D9FF] selection:text-[#05070B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#00D9FF] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#05070B]"
        >
          Skip to main content
        </a>
        <Preloader />
        <SectionWipe />
        <SmoothScroll />
        <ScrollProgressBar />
        <CustomCursor />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppFloatingButton />
        <CommandPalette />
        <AnalyticsScripts />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </body>
    </html>
  );
}
