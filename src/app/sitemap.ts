import type { MetadataRoute } from "next";
import { BLOG_POSTS, PROJECTS } from "@/data/portfolio-data";
import { absoluteUrl, pairPaths } from "@/lib/seo";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
type SitemapEntry = MetadataRoute.Sitemap[number];

const LAST_MODIFIED = new Date();

/** Emit the Arabic + English URLs of one logical page with hreflang alternates. */
function localizedPair(
  arPath: string,
  enPath: string,
  options: { priority: number; changeFrequency: ChangeFrequency }
): SitemapEntry[] {
  const paths = pairPaths(arPath, enPath);
  const languages = { ar: absoluteUrl(paths.ar), en: absoluteUrl(paths.en) };

  return (["ar", "en"] as const).map((lang) => ({
    url: absoluteUrl(paths[lang]),
    lastModified: LAST_MODIFIED,
    changeFrequency: options.changeFrequency,
    priority: lang === "ar" ? options.priority : Math.max(0.1, options.priority - 0.1),
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...localizedPair("/", "/en/", { priority: 1, changeFrequency: "weekly" }),
    ...localizedPair("/projects", "/en/projects", { priority: 0.9, changeFrequency: "monthly" }),
    ...PROJECTS.flatMap((project) =>
      localizedPair(`/project/${project.slug}`, `/en/project/${project.slug}`, {
        priority: 0.8,
        changeFrequency: "monthly",
      })
    ),
    ...localizedPair("/blog", "/en/blog", { priority: 0.7, changeFrequency: "monthly" }),
    ...BLOG_POSTS.flatMap((post) =>
      localizedPair(`/blog/${post.slug}`, `/en/blog/${post.slug}`, {
        priority: 0.6,
        changeFrequency: "monthly",
      })
    ),
  ];
}
