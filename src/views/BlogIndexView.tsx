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

          <header className="mt-8 border-t border-hairline-strong pt-6 md:mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-cobalt" dir="ltr">
                  JOURNAL
                </span>
                <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
                <span className="text-xs font-medium text-muted">{copy.eyebrow}</span>
              </div>
              <span className="font-mono text-[11px] text-muted" dir="ltr">
                {meta}
              </span>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
              <h1
                className={cn(
                  "text-4xl font-bold leading-[1.2] text-ink sm:text-5xl lg:col-span-7 lg:text-[3.4rem] lg:leading-[1.12]",
                  lang === "en" && "tracking-[-0.035em]"
                )}
              >
                {copy.title}
              </h1>
              <p className="max-w-xl text-base leading-8 text-muted lg:col-span-5 lg:justify-self-end lg:text-lg lg:leading-9">
                {copy.desc}
              </p>
            </div>
          </header>
        </div>
      </div>

      <section aria-label={copy.current} className="shell py-12 md:py-16 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {BLOG_POSTS.map((post) => {
            const version = post.version?.[lang];
            return (
              <article
                key={post.slug}
                className="group relative flex h-full flex-col rounded-lg border border-hairline bg-surface p-3 transition-colors duration-300 hover:border-hairline-strong"
              >
                <div className="overflow-hidden rounded-md border border-hairline bg-canvas">
                  <Image
                    src={post.cover}
                    alt={post.coverAlt[lang]}
                    width={1200}
                    height={675}
                    unoptimized
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 768px) 560px, 92vw"
                    className="aspect-[16/9] h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col px-2 pb-3 pt-5 sm:px-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-cobalt-tint px-2.5 py-1 text-xs font-medium leading-5 text-cobalt">
                      {post.category[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {post.readingTime[lang]}
                    </span>
                    {version && (
                      <span
                        className="rounded border border-hairline-strong bg-canvas px-2 py-0.5 font-mono text-[11px] font-medium leading-5 text-ink"
                        dir="ltr"
                      >
                        {version}
                      </span>
                    )}
                  </div>

                  <h2
                    className={cn(
                      "mt-4 text-xl font-bold leading-[1.35] text-ink transition-colors group-hover:text-cobalt md:text-2xl md:leading-[1.35]",
                      lang === "en" && "tracking-[-0.015em]"
                    )}
                  >
                    <Link href={localeHref(lang, `/blog/${post.slug}`)} className="after:absolute after:inset-0">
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
