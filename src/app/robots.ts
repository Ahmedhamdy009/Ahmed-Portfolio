import type { MetadataRoute } from "next";
import { BRAND } from "@/data/portfolio-data";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // Preview deployments (Vercel preview env or SITE_PREVIEW=1) stay out of search.
  const isPreview = process.env.VERCEL_ENV === "preview" || process.env.SITE_PREVIEW === "1";

  if (isPreview) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: BRAND.siteUrl,
  };
}
