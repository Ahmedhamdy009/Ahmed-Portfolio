"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "المدونة",
    title: "مقالات تقنية",
    viewAll: "كل المقالات",
    readMore: "اقرأ المقال",
  },
  en: {
    eyebrow: "Journal",
    title: "Technical writing",
    viewAll: "All articles",
    readMore: "Read article",
  },
} as const;

export default function BlogStrip() {
  const lang = useLang();
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="border-t border-white/[0.07] bg-carbon py-24 lg:py-32">
      <div className="shell">
        <header className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]">
              {copy.title}
            </h2>
          </div>
          <Link
            href={localeHref(lang, "/blog")}
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-ink"
          >
            {copy.viewAll}
            <ForwardArrow className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {BLOG_POSTS.map((post) => {
            const version = post.version?.[lang];
            return (
              <Link
                key={post.slug}
                href={localeHref(lang, `/blog/${post.slug}`)}
                className="group flex flex-col"
              >
                <div className="bezel-outer transition-opacity duration-300 group-hover:opacity-95">
                  <div className="bezel-inner overflow-hidden">
                    <Image
                      src={post.cover}
                      alt={post.coverAlt[lang]}
                      width={1200}
                      height={675}
                      unoptimized
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 studio-ease group-hover:scale-[1.015]"
                    />
                  </div>
                </div>
                <div className="mt-5 flex flex-1 flex-col px-1">
                  <p className="flex flex-wrap items-center gap-2.5 text-xs text-muted">
                    <span>{post.category[lang]}</span>
                    <span>·</span>
                    <span>{post.readingTime[lang]}</span>
                    {version && (
                      <>
                        <span>·</span>
                        <span dir="ltr" className="font-mono">
                          {version}
                        </span>
                      </>
                    )}
                  </p>
                  <h3 className="mt-2.5 text-xl font-medium leading-snug text-ink transition-colors group-hover:text-cobalt-sky">
                    {post.title[lang]}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-secondary">
                    {post.excerpt[lang]}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-medium text-secondary transition-colors group-hover:text-ink">
                    {copy.readMore}
                    <ForwardArrow className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
