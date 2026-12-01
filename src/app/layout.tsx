import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { CommandPalette } from "@/components/CommandPalette";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/data/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "AIVA Labs | Website Development, Custom Software & AI Automation",
    template: "%s | AIVA Labs",
  },
  description:
    "AIVA Labs builds modern websites, custom software, AI workflow automation, and business management solutions for companies across India, the USA, and the UK.",
  keywords: [
    "AIVA Labs",
    "Jeel Talsaniya",
    "Website development company in Rajkot",
    "AI automation agency in Gujarat",
    "Custom software development",
    "Business automation services",
    "Website development company in Ahmedabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: "AIVA Labs | Build. Automate. Scale.",
    description:
      "Founder-led engineering studio building custom websites, operational software, and workflow automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIVA Labs | Build. Automate. Scale.",
    description:
      "Founder-led engineering studio building custom websites, operational software, and workflow automation.",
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
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder,
    },
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/brand/logo.png`,
    description: SITE_CONFIG.description,
    slogan: SITE_CONFIG.tagline,
    telephone: SITE_CONFIG.phoneDisplay,
    areaServed: ["IN", "US", "GB"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.phoneDisplay,
        contactType: "customer service",
        availableLanguage: ["English", "Hindi", "Gujarati"],
      },
    ],
    ...(SITE_CONFIG.socialLinks.length > 0
      ? { sameAs: SITE_CONFIG.socialLinks.map((s) => s.href) }
      : {}),
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#1F1B16] antialiased selection:bg-[#1D4ED8]/15 selection:text-[#1F1B16]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#1F1B16] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollProgressBar />
        <Header />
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
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
