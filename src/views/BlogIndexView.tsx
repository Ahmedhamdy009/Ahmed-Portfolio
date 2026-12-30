import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS, type Lang } from "@/data/portfolio-data";
import { cn, localeHref, pad2 } from "@/lib/utils";
import { Breadcrumbs, PageCta } from "@/views/shared";

const COPY = {
  ar: {
    home: "الرئيسية",
    current: "المدونة",
    eyebrow: "المدونة التقنية",
    title: "مقالات عن الأمان والهندسة والأداء",
    desc: "مقالان تقنيان متعمقان: طبقات حماية ووردبريس دفاعياً، ومعمارية Elementor Pro القابلة للصيانة — متاحان بالعربية والإنجليزية.",
    read: "اقرأ المقال",
  },
  en: {
    home: "Home",
    current: "Blog",
    eyebrow: "Technical Journal",
    title: "Notes on security, architecture & speed",
    desc: "Two long-form technical articles: defense-in-depth for WordPress, and maintainable Elementor Pro architecture — in Arabic and English.",
    read: "Read article",
  },
} as const;

export default function BlogIndexView({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const meta = `${pad2(BLOG_POSTS.length)} ARTICLES / AR · EN`;

  return (
    <>
      <div className="on-dark bg-arch-dark bg-fine-noise relative overflow-hidden border-b border-white/10 text-white">
        <div className="shell relative pb-12 pt-10 md:pb-16 md:pt-14">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.current },
            ]}
          />

          <header className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 rounded-full border border-cobalt-sky/30 bg-cobalt/15 px-3.5 py-1 text-xs font-bold text-cobalt-soft">
                <span className="size-1.5 rounded-full bg-cobalt-sky" aria-hidden="true" />
                {copy.eyebrow}
              </p>
              <span dir="ltr" className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                {meta}
              </span>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
              <h1
                className={cn(
                  "text-4xl font-black leading-[1.15] text-white sm:text-5xl lg:col-span-7 lg:text-6xl",
                  lang === "en" && "tracking-[-0.03em]"
                )}
              >
                {copy.title}
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-white/75 lg:col-span-5 lg:justify-self-end">
                {copy.desc}
              </p>
            </div>
          </header>
        </div>
      </div>

      <section aria-label={copy.current} className="bg-canvas py-16 md:py-24">
        <div className="shell grid gap-8 md:grid-cols-2">
          {BLOG_POSTS.map((post, index) => {
            const version = post.version?.[lang];
            return (
              <article
                key={post.slug}
                className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline-strong bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/55 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                  <Image
                    src={post.cover}
                    alt={post.coverAlt[lang]}
                    width={1200}
                    height={675}
                    unoptimized
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="rounded-md bg-cobalt-tint/70 px-2.5 py-0.5 font-bold text-cobalt-deep">
                      {post.category[lang]}
                    </span>
                    <span dir="ltr" className="font-mono text-[11px] font-semibold text-muted">
                      {pad2(index + 1)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {post.readingTime[lang]}
                    </span>
                    {version && (
                      <span
                        dir="ltr"
                        className="rounded border border-hairline-strong bg-canvas px-2 py-0.5 font-mono text-[11px] font-semibold text-ink"
                      >
                        {version}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-xl font-black leading-snug text-ink transition-colors group-hover:text-cobalt sm:text-2xl">
                    <Link
                      href={localeHref(lang, `/blog/${post.slug}`)}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {post.title[lang]}
                    </Link>
                  </h2>

                  <p className="mb-6 mt-3 text-sm leading-relaxed text-muted">{post.excerpt[lang]}</p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-hairline pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-cobalt">
                      {copy.read}
                      <ForwardArrow className="size-4" aria-hidden="true" />
                    </span>
                    <span dir="ltr" className="font-mono text-[11px] text-muted">
                      /blog/{post.slug}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <PageCta lang={lang} />
    </>
  );
}
