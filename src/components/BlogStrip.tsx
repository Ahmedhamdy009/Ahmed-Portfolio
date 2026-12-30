"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "المدونة التقنية",
    title: "أحدث المقالات الهندسية",
    viewAll: "تصفح المدونة",
    read: "اقرأ المقال",
  },
  en: {
    eyebrow: "Technical writing",
    title: "Latest engineering articles",
    viewAll: "View all articles",
    read: "Read article",
  },
} as const;

export default function BlogStrip() {
  const lang = useLang();
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const CornerArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="border-t border-hairline bg-white py-16 sm:py-20">
      <div className="shell space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-2 text-xs font-extrabold text-cobalt">
              <span className="h-[2px] w-7 bg-cobalt" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h2 className="text-2xl font-black text-ink sm:text-4xl">{copy.title}</h2>
          </div>
          <Link
            href={localeHref(lang, "/blog")}
            className="inline-flex items-center gap-2 text-sm font-extrabold text-ink transition-colors hover:text-cobalt"
          >
            {copy.viewAll}
            <ForwardArrow className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {BLOG_POSTS.map((post) => {
            const version = post.version?.[lang];
            return (
              <Link
                key={post.slug}
                href={localeHref(lang, `/blog/${post.slug}`)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-hairline-strong bg-canvas transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/55 hover:shadow-xl"
              >
                <div className="aspect-[16/9] overflow-hidden bg-paper">
                  <Image
                    src={post.cover}
                    alt={post.coverAlt[lang]}
                    width={1200}
                    height={675}
                    unoptimized
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <div className="mb-2.5 flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="rounded-md bg-cobalt-tint/70 px-2.5 py-0.5 font-bold text-cobalt-deep">
                        {post.category[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-muted">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {post.readingTime[lang]}
                      </span>
                      {version && (
                        <span
                          dir="ltr"
                          className="rounded border border-hairline-strong bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-ink"
                        >
                          {version}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-black leading-snug text-ink transition-colors group-hover:text-cobalt sm:text-xl">
                      {post.title[lang]}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                      {post.excerpt[lang]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-cobalt group-hover:text-ink">
                    {copy.read}
                    <CornerArrow className="size-3.5" aria-hidden="true" />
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
