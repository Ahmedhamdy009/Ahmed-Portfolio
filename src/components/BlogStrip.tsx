"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/portfolio-data";
import SpotlightCard from "@/components/SpotlightCard";
import { useLang } from "@/components/MotionPrimitives";
import { localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "المدونة الهندسية",
    title: "أدلة تقنية متعمقة",
    viewAll: "كل المقالات",
    read: "اقرأ المقال",
    sectionsLabel: "محاور",
  },
  en: {
    eyebrow: "Engineering journal",
    title: "Deep-dive technical guides",
    viewAll: "All articles",
    read: "Read guide",
    sectionsLabel: "sections",
  },
} as const;

export default function BlogStrip() {
  const lang = useLang();
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const CornerArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="border-b border-hairline bg-white py-20 sm:py-24">
      <div className="shell space-y-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cobalt/20 bg-cobalt-tint/60 px-3 py-1 font-mono text-[11px] font-bold text-cobalt-deep">
              <span className="size-1.5 rounded-full bg-cobalt" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h2 className="text-3xl font-black text-ink sm:text-5xl">{copy.title}</h2>
          </div>
          <Link
            href={localeHref(lang, "/blog")}
            className="inline-flex items-center gap-2 text-sm font-extrabold text-ink transition-colors hover:text-cobalt"
          >
            {copy.viewAll}
            <ForwardArrow className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {BLOG_POSTS.map((post, idx) => {
            const version = post.version?.[lang];
            const isLead = idx === 0;
            return (
              <SpotlightCard
                key={post.slug}
                tone="light"
                className={
                  isLead
                    ? "group rounded-3xl border border-hairline-strong bg-canvas transition-all hover:border-cobalt/50 hover:shadow-xl lg:col-span-7"
                    : "group rounded-3xl border border-hairline-strong bg-canvas transition-all hover:border-cobalt/50 hover:shadow-xl lg:col-span-5"
                }
              >
                <Link
                  href={localeHref(lang, `/blog/${post.slug}`)}
                  className="flex h-full flex-col"
                >
                  <div className="aspect-[16/9] overflow-hidden rounded-t-3xl bg-paper">
                    <Image
                      src={post.cover}
                      alt={post.coverAlt[lang]}
                      width={1200}
                      height={675}
                      unoptimized
                      loading="lazy"
                      decoding="async"
                      sizes={isLead ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 1024px) 520px, 100vw"}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                        <span className="rounded-md bg-white px-2.5 py-0.5 font-bold text-cobalt-deep ring-1 ring-hairline">
                          {post.category[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1 text-muted">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {post.readingTime[lang]}
                        </span>
                        {version && (
                          <span dir="ltr" className="rounded bg-obsidian px-2 py-0.5 font-mono text-[10px] font-bold text-cobalt-sky">
                            {version}
                          </span>
                        )}
                      </div>
                      <h3 className={isLead ? "text-xl font-black text-ink group-hover:text-cobalt sm:text-2xl" : "text-lg font-black text-ink group-hover:text-cobalt sm:text-xl"}>
                        {post.title[lang]}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                        {post.excerpt[lang]}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-hairline pt-4 text-xs">
                      <span className="font-mono text-muted">
                        0{post.sections.length} {copy.sectionsLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 font-extrabold text-cobalt">
                        {copy.read}
                        <CornerArrow className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
