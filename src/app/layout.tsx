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
    default: "AIVA Labs | AI-Powered Digital Innovation Studio",
    template: "%s | AIVA Labs",
  },
  description:
    "AIVA Labs transforms ambitious ideas into intelligent digital experiences through AI solutions, web development, custom software, and business automation.",
  authors: [{ name: SITE_CONFIG.founder, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.legalName,
  publisher: SITE_CONFIG.legalName,
  keywords: [
    "AIVA Labs",
    "AI digital innovation studio",
    "AI automation agency",
    "Web development studio",
    "Custom software development",
    "Business automation",
    "UI/UX design",
    "Jeel Talsaniya",
    "Rajkot Gujarat",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: "AIVA Labs | We Build The Future Of Digital",
    description:
      "Intelligence. Innovation. Impact. AI-powered web engineering, automation, and immersive digital experiences.",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "AIVA Labs — We Build The Future Of Digital",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AIVA Labs | We Build The Future Of Digital",
    description:
      "Intelligence. Innovation. Impact. AI-powered web engineering, automation, and immersive digital experiences.",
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
    ...(SITE_CONFIG.optionalEmail ? { email: SITE_CONFIG.optionalEmail } : {}),
    areaServed: ["IN", "US", "GB"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rajkot",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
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
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </body>
    </html>
  );
}
