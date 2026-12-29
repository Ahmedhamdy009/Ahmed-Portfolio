import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { BRAND, type BlogPost, type Lang } from "@/data/portfolio-data";
import { absoluteUrl } from "@/lib/seo";
import { cn, localeHref } from "@/lib/utils";
import { Breadcrumbs, PageCta } from "@/views/shared";

const COPY = {
  ar: {
    home: "الرئيسية",
    blog: "المدونة",
    next: "اقرأ أيضًا",
    authorRole: "WordPress & Frontend Developer",
    meta: "ARTICLE",
  },
  en: {
    home: "Home",
    blog: "Blog",
    next: "Read next",
    authorRole: "WordPress & Frontend Developer",
    meta: "ARTICLE",
  },
} as const;

export default function BlogPostView({
  post,
  related,
  lang,
}: {
  post: BlogPost;
  related: BlogPost | undefined;
  lang: Lang;
}) {
  const copy = COPY[lang];
  const version = post.version?.[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";
  const pagePath = localeHref(lang, `/blog/${post.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: copy.home, item: absoluteUrl(localeHref(lang, "/")) },
          { "@type": "ListItem", position: 2, name: copy.blog, item: absoluteUrl(localeHref(lang, "/blog")) },
          { "@type": "ListItem", position: 3, name: post.title[lang], item: absoluteUrl(pagePath) },
        ],
      },
      {
        "@type": "BlogPosting",
        headline: post.title[lang],
        description: post.excerpt[lang],
        image: absoluteUrl(post.cover),
        inLanguage: lang,
        url: absoluteUrl(pagePath),
        mainEntityOfPage: absoluteUrl(pagePath),
        articleSection: post.category[lang],
        keywords: [post.category.en, "WordPress", "WooCommerce", "Elementor Pro", "ACF Pro"].join(", "),
        version: version ?? undefined,
        author: {
          "@type": "Person",
          name: lang === "ar" ? "أحمد حمدي" : "Ahmed Hamdy",
          url: absoluteUrl("/"),
          jobTitle: "WordPress & Frontend Developer",
        },
        publisher: {
          "@type": "Person",
          name: lang === "ar" ? "أحمد حمدي" : "Ahmed Hamdy",
          url: absoluteUrl("/"),
        },
      },
    ],
  };

  return (
    <article>
      <script
        type="application/ld+json"
        // Static structured data built from local article records only.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Article header */}
      <header className="relative overflow-hidden border-b border-hairline">
        <div aria-hidden="true" className="paper-dots pointer-events-none absolute inset-0 opacity-40" />

        <div className="shell relative pb-10 pt-8 md:pb-14 md:pt-12">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.blog, href: localeHref(lang, "/blog") },
              { label: post.title[lang] },
            ]}
          />

          <div className="mx-auto mt-8 max-w-3xl md:mt-10">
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
                  className="rounded border border-hairline-strong bg-surface px-2 py-0.5 font-mono text-[11px] font-medium leading-5 text-cobalt"
                  dir="ltr"
                >
                  {version}
                </span>
              )}
            </div>

            <h1
              className={cn(
                "mt-5 text-3xl font-bold leading-[1.3] text-ink sm:text-4xl lg:text-[2.9rem] lg:leading-[1.22]",
                lang === "en" && "tracking-[-0.03em]"
              )}
            >
              {post.title[lang]}
            </h1>

            <p className="mt-5 text-base leading-8 text-muted md:text-lg md:leading-9">{post.excerpt[lang]}</p>

            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="font-semibold text-ink">{BRAND.name[lang]}</span>
              <span aria-hidden="true" className="text-muted/50">
                /
              </span>
              <span dir={lang === "ar" ? "rtl" : "ltr"}>
                {lang === "ar" ? BRAND.role.ar : copy.authorRole}
              </span>
            </p>
          </div>
        </div>
      </header>

      {/* Cover */}
      <div className="shell mt-8 md:mt-10">
        <figure className="overflow-hidden rounded-lg border border-hairline bg-surface p-2 sm:p-3">
          <Image
            src={post.cover}
            alt={post.coverAlt[lang]}
            width={1200}
            height={675}
            priority
            unoptimized
            sizes="(min-width: 1280px) 1160px, 92vw"
            className="aspect-[16/9] h-auto w-full rounded-md object-cover"
          />
        </figure>
      </div>

      {/* Body */}
      <div className="shell py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="border-s-2 border-cobalt ps-5 text-lg font-medium leading-9 text-ink md:text-xl md:leading-10">
            {post.intro[lang]}
          </p>

          {post.sections.map((section) => (
            <section key={section.heading.en} className="mt-11 md:mt-14">
              <h2
                className={cn(
                  "text-2xl font-bold leading-snug text-ink md:text-[1.75rem]",
                  lang === "en" && "tracking-[-0.02em]"
                )}
              >
                {section.heading[lang]}
              </h2>
              <div className="mt-4 space-y-5">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-9 text-muted md:text-[17px] md:leading-10"
                    dir={lang === "ar" ? "rtl" : "ltr"}
                  >
                    {paragraph[lang]}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {/* Checklist */}
          <section
            aria-labelledby="article-checklist"
            className="mt-12 rounded-lg border border-hairline bg-surface p-6 md:mt-16 md:p-8"
          >
            <h2 id="article-checklist" className="text-xl font-bold text-ink md:text-2xl">
              {post.checklistTitle[lang]}
            </h2>
            <ul className="mt-5 space-y-3.5">
              {post.checklist.map((item) => (
                <li key={item.en} className="flex items-start gap-3 text-sm leading-7 text-ink md:text-[15px]">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded bg-cobalt-tint text-cobalt">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item[lang]}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Related article */}
          {related && (
            <div className="mt-12 border-t border-hairline-strong pt-6 md:mt-16">
              <p className="text-xs font-medium text-muted">{copy.next}</p>
              <Link
                href={localeHref(lang, `/blog/${related.slug}`)}
                className="group mt-3 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-hairline bg-surface p-5 transition-colors hover:border-cobalt md:p-6"
              >
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-cobalt">{related.category[lang]}</span>
                  <span className="mt-1.5 block text-lg font-bold leading-snug text-ink transition-colors group-hover:text-cobalt md:text-xl">
                    {related.title[lang]}
                  </span>
                </span>
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-hairline-strong text-cobalt transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                  <Arrow
                    className={cn("size-4 transition-transform duration-300", arrowNudge)}
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          )}
        </div>
      </div>

      <PageCta lang={lang} />
    </article>
  );
}
