import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getPost } from "@/data/portfolio-data";
import { pageMetadata } from "@/lib/seo";
import BlogPostView from "@/views/BlogPostView";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  // Keep SERP title/description concise while preserving the full H1 and excerpt on page.
  const metaOverrides: Record<string, { title: string; description: string }> = {
    "wp-security-architect": {
      title: "WordPress Security Architect: Defense in Depth",
      description:
        "A layered WordPress security blueprint covering access control, code hygiene, edge WAF rules, supply-chain updates, monitoring, and tested recovery.",
    },
    "wp-elementor-architect": {
      title: "Elementor Architect: Fast, Maintainable Sites",
      description:
        "Build fast, maintainable Elementor Pro sites with global design tokens, shallow containers, custom widgets, dynamic ACF content, and speed guardrails.",
    },
  };
  const meta = metaOverrides[post.slug];

  // Covers are SVG, so social cards fall back to the default raster OG image.
  return pageMetadata({
    lang: "en",
    title: meta?.title ?? post.title.en,
    description: meta?.description ?? post.excerpt.en,
    arPath: `/blog/${post.slug}`,
    enPath: `/en/blog/${post.slug}`,
    type: "article",
  });
}

export default async function EnglishBlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = post.related.length > 0 ? getPost(post.related[0]) : undefined;

  return <BlogPostView post={post} related={related} lang="en" />;
}
