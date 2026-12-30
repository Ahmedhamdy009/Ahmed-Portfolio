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
    eyebrow: "المدونة",
    title: "مقالات عن الأمان والهندسة والأداء",
    desc: "مقالان تقنيان طويلان: طبقات حماية ووردبريس دفاعيًا، ومعمارية Elementor Pro القابلة للصيانة — متاحان بالعربية والإنجليزية.",
    read: "اقرأ المقال",
    version: "الإصدار",
  },
  en: {
    home: "Home",
    current: "Blog",
    eyebrow: "Blog",
    title: "Notes on security, architecture, and performance",
    desc: "Two long-form technical articles: defense-in-depth for WordPress, and maintainable Elementor Pro architecture — available in Arabic and English.",
    read: "Read article",
    version: "Version",
  },
} as const;

export default function BlogIndexView({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";
  const meta = `${pad2(BLOG_POSTS.length)} ARTICLES / AR · EN`;

  return (
    <>
      <div className="relative overflow-hidden border-b border-hairline">
        <div aria-hidden="true" className="paper-dots pointer-events-none absolute inset-0 opacity-40" />

        <div className="shell relative pb-10 pt-8 md:pb-14 md:pt-12">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.current },
            ]}
          />

          <header className="mt-8 md:mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="size-2.5 shrink-0 bg-cobalt" aria-hidden="true" />
                {copy.eyebrow}
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted" dir="ltr">
                  / Journal
                </span>
              </p>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted" dir="ltr">
                {meta}
              </span>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
              <h1
                className={cn(
                  "text-4xl font-bold leading-[1.18] text-ink sm:text-5xl lg:col-span-7 lg:text-[3.6rem] lg:leading-[1.1]",
                  lang === "en" && "tracking-[-0.04em]"
                )}
              >
                {copy.title}
              </h1>
              <p className="max-w-lg text-base leading-8 text-muted lg:col-span-5 lg:justify-self-end lg:text-lg lg:leading-9">
                {copy.desc}
              </p>
            </div>
          </header>
        </div>
      </div>

      <section aria-label={copy.current} className="shell pb-24 pt-12 md:pb-32 md:pt-16 lg:pt-20">
        <div className="grid gap-14 md:grid-cols-2 md:gap-8 lg:gap-10">
          {BLOG_POSTS.map((post, index) => {
            const version = post.version?.[lang];
            return (
              <article
                key={post.slug}
                className={cn(
                  "group relative flex min-w-0 flex-col",
                  index === 1 && "md:mt-24",
                  "has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-cobalt"
                )}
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

                <div className="flex flex-1 flex-col pt-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-cobalt">
                      <span className="size-1.5 shrink-0 bg-cobalt" aria-hidden="true" />
                      {post.category[lang]}
                    </span>
                    <span className="font-mono text-[11px] text-muted" dir="ltr" aria-hidden="true">
                      {pad2(index + 1)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-muted">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {post.readingTime[lang]}
                    </span>
                    {version && (
                      <span
                        className="border border-hairline-strong px-2 py-0.5 font-mono text-[11px] font-medium leading-5 text-ink"
                        dir="ltr"
                      >
                        {version}
                      </span>
                    )}
                  </div>

                  <h2
                    className={cn(
                      "mt-3 text-2xl font-bold leading-[1.3] text-ink transition-colors duration-300 group-hover:text-cobalt md:text-[1.85rem] md:leading-[1.28]",
                      lang === "en" && "tracking-[-0.02em]"
                    )}
                  >
                    <Link
                      href={localeHref(lang, `/blog/${post.slug}`)}
                      className="rounded-sm after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {post.title[lang]}
                    </Link>
                  </h2>

                  <p className="mb-7 mt-3 text-sm leading-7 text-muted md:text-[15px] md:leading-8">
                    {post.excerpt[lang]}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-hairline pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt">
                      {copy.read}
                      <Arrow
                        className={cn("size-4 shrink-0 transition-transform duration-300", arrowNudge)}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-mono text-[11px] text-muted" dir="ltr">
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
