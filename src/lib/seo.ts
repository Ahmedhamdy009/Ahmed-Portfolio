import type { Metadata } from "next";
import { BRAND, type Lang } from "@/data/portfolio-data";

export const SITE_NAME = "Ahmed Hamdy — AH.";
export const OG_IMAGE = {
  url: "/og/ahmed-hamdy-og.png",
  width: 1200,
  height: 630,
  alt: "Ahmed Hamdy — WordPress & Frontend Developer",
};

export function absoluteUrl(path: string) {
  return new URL(path, BRAND.siteUrl).toString();
}

/** Normalise a path to the trailing-slash form used across the site. */
export function normalizePath(path: string) {
  if (path === "/" ) return "/";
  if (path === "/en") return "/en/";
  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export function pairPaths(arPath: string, enPath?: string) {
  const ar = normalizePath(arPath);
  const en = enPath ? normalizePath(enPath) : ar === "/" ? "/en/" : `/en${ar}`;
  return { ar, en };
}

/**
 * Builds complete metadata for a page: canonical + hreflang pair, Open Graph,
 * and Twitter card. The full title is emitted with an absolute template so
 * Arabic pages end with «أحمد حمدي» and English pages with «Ahmed Hamdy».
 */
export function pageMetadata({
  lang,
  title,
  description,
  arPath,
  enPath,
  type = "website",
  images,
  keywords,
  fullTitle,
}: {
  lang: Lang;
  title: string;
  description: string;
  arPath: string;
  enPath?: string;
  type?: "website" | "article";
  images?: string[];
  keywords?: string[];
  fullTitle?: string;
}): Metadata {
  const paths = pairPaths(arPath, enPath);
  const canonical = paths[lang];
  const imageList = images?.length ? images : [OG_IMAGE.url];
  const resolvedTitle = fullTitle ?? (lang === "ar" ? `${title} | أحمد حمدي` : `${title} | Ahmed Hamdy`);

  return {
    title: { absolute: resolvedTitle },
    description,
    keywords,
    alternates: {
      canonical,
      languages: { ar: paths.ar, en: paths.en, "x-default": paths.ar },
    },
    openGraph: {
      type,
      url: canonical,
      siteName: SITE_NAME,
      title: resolvedTitle,
      description,
      locale: lang === "ar" ? "ar_EG" : "en_US",
      alternateLocale: lang === "ar" ? ["en_US"] : ["ar_EG"],
      images: imageList.map((url) =>
        url === OG_IMAGE.url ? OG_IMAGE : { url, alt: resolvedTitle }
      ),
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: imageList,
    },
  };
}
