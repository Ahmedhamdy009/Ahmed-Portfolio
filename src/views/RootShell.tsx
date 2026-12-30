import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import { BRAND, BLOG_POSTS, SERVICES, SKILL_GROUPS, type Lang } from "@/data/portfolio-data";
import { LangProvider, ScrollProgressBar } from "@/components/MotionPrimitives";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";
import CommandPalette from "@/components/CommandPalette";
import { absoluteUrl, OG_IMAGE, SITE_NAME } from "@/lib/seo";

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const FONT_VARIABLES = `${plexArabic.variable} ${plexSans.variable} ${jetbrainsMono.variable}`;

const DEFAULTS: Record<Lang, { title: string; description: string; template: string }> = {
  ar: {
    title: "أحمد حمدي — مطور ووردبريس وواجهات أمامية",
    description:
      "أحمد حمدي (AH.) — مطور ووردبريس وواجهات أمامية. أبني مواقع ومتاجر سريعة ومتجاوبة ومهيأة لمحركات البحث باستخدام WordPress وWooCommerce وElementor Pro.",
    template: "%s | أحمد حمدي",
  },
  en: {
    title: "Ahmed Hamdy — WordPress & Frontend Developer",
    description:
      "Ahmed Hamdy (AH.) — WordPress & Frontend Developer building fast, responsive, SEO-ready websites and stores with WooCommerce and Elementor Pro.",
    template: "%s | Ahmed Hamdy",
  },
};

/** Shared root metadata — each language root layout re-exports this with its own lang. */
export function rootMetadata(lang: Lang): Metadata {
  const defaults = DEFAULTS[lang];

  return {
    metadataBase: new URL(BRAND.siteUrl),
    title: {
      default: defaults.title,
      template: defaults.template,
    },
    description: defaults.description,
    applicationName: SITE_NAME,
    authors: [{ name: "Ahmed Hamdy", url: BRAND.siteUrl }],
    creator: "Ahmed Hamdy",
    publisher: "Ahmed Hamdy",
    keywords: [
      "أحمد حمدي",
      "Ahmed Hamdy",
      "مطور ووردبريس",
      "WordPress Developer",
      "WooCommerce",
      "Elementor Pro",
      "ACF Pro",
      "تطوير مواقع",
      "تحسين Core Web Vitals",
      "Technical SEO",
      "Frontend Developer",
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
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: defaults.title,
      description: defaults.description,
      locale: lang === "ar" ? "ar_EG" : "en_US",
      alternateLocale: lang === "ar" ? ["en_US"] : ["ar_EG"],
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: defaults.title,
      description: defaults.description,
      images: [OG_IMAGE.url],
      creator: "@AhmedHa16224863",
    },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090B",
  colorScheme: "dark",
};

const personId = absoluteUrl("/#person");
const websiteId = absoluteUrl("/#website");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Ahmed Hamdy",
      alternateName: "أحمد حمدي",
      url: absoluteUrl("/"),
      image: absoluteUrl("/images/about-portrait-1-1.webp"),
      jobTitle: "WordPress & Frontend Developer",
      email: `mailto:${BRAND.email}`,
      knowsLanguage: ["ar", "en"],
      knowsAbout: [
        ...SERVICES.map((service) => service.title.en),
        ...SKILL_GROUPS.flatMap((group) => group.skills),
      ],
      sameAs: [...BRAND.socials.map((social) => social.url), BRAND.whatsapp.url],
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      alternateName: ["Ahmed Hamdy Portfolio", "أحمد حمدي"],
      url: absoluteUrl("/"),
      inLanguage: ["ar", "en"],
      publisher: { "@id": personId },
      hasPart: [
        ...BLOG_POSTS.map((post) => ({
          "@type": "Article",
          headline: post.title.en,
          url: absoluteUrl(`/blog/${post.slug}/`),
          inLanguage: ["ar", "en"],
        })),
      ],
    },
  ],
};

/**
 * Document shell shared by the Arabic and English root layouts. Having one root
 * layout per locale lets `<html lang dir>` be correct in the prerendered HTML
 * (not only after hydration).
 */
export function RootShell({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={FONT_VARIABLES}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-obsidian font-arabic text-ink antialiased">
        <script
          type="application/ld+json"
          // Static, locally-built structured data — no user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div aria-hidden="true" className="studio-grain" />
        <LangProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-obsidian"
          >
            {lang === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
          </a>
          <ScrollProgressBar />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingDock />
          <CommandPalette />
        </LangProvider>
      </body>
    </html>
  );
}
