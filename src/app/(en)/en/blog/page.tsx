import type { Metadata } from "next";
import BlogIndexView from "@/views/BlogIndexView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Blog — WordPress Security & Elementor Architecture",
  description:
    "Two technical articles on defense-in-depth for WordPress and building fast, maintainable Elementor Pro sites — available in Arabic and English.",
  arPath: "/blog",
  enPath: "/en/blog",
});

export default function EnglishBlogPage() {
  return <BlogIndexView lang="en" />;
}
