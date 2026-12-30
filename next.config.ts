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
    // Baseline security headers on every response, plus noindex on Vercel previews.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
