import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  experimental: {
    // Arabic and English each have their own root layout (`(ar)` / `(en)` route
    // groups) so `<html lang dir>` is right in the prerendered HTML.
    globalNotFound: true,
  },
  images: {
    // Every image is served as-is: small WebP project shots, local SVG
    // placeholders, and a single pre-sized OG image.
    unoptimized: true,
  },
  async redirects() {
    // The Velvet Aurelia case study lived at /project/al-mathaq/ on the old site.
    return [
      {
        source: "/project/al-mathaq",
        destination: "/project/velvet-aurelia/",
        permanent: true,
      },
      {
        source: "/project/al-mathaq/",
        destination: "/project/velvet-aurelia/",
        permanent: true,
      },
      {
        source: "/en/project/al-mathaq",
        destination: "/en/project/velvet-aurelia/",
        permanent: true,
      },
      {
        source: "/en/project/al-mathaq/",
        destination: "/en/project/velvet-aurelia/",
        permanent: true,
      },
    ];
  },
  async headers() {
    // Keep Vercel preview deployments out of search results; production domain is indexable.
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
