import type { Metadata } from "next";
import BlogIndexView from "@/views/BlogIndexView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "ar",
  title: "المدونة — أمان ووردبريس ومعمارية Elementor",
  description:
    "مقالان تقنيان عن حماية ووردبريس دفاعيًا وبناء مواقع Elementor Pro سريعة وقابلة للصيانة — بالعربية والإنجليزية.",
  arPath: "/blog",
  enPath: "/en/blog",
});

export default function BlogPage() {
  return <BlogIndexView lang="ar" />;
}
