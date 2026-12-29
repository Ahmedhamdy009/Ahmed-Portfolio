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

  // Covers are SVG, so social cards fall back to the default raster OG image.
  return pageMetadata({
    lang: "en",
    title: post.title.en,
    description: post.excerpt.en,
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
