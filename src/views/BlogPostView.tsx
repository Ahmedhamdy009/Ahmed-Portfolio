import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Clock } from "lucide-react";
import { BRAND, type BlogPost, type Lang } from "@/data/portfolio-data";
import { absoluteUrl } from "@/lib/seo";
import { cn, localeHref, pad2 } from "@/lib/utils";
import CopyLinkButton from "@/components/CopyLinkButton";
import { Breadcrumbs, PageCta } from "@/views/shared";

const COPY = {
  ar: {
    home: "الرئيسية",
    blog: "المدونة",
    toc: "محتويات المقال",
    tocMeta: "INDEX",
    backToAll: "كل المقالات",
    next: "اقرأ أيضًا",
    authorRole: "WordPress & Frontend Developer",
    meta: "ARTICLE",
  },
  en: {
    home: "Home",
    blog: "Blog",
    toc: "In this article",
    tocMeta: "INDEX",
    backToAll: "All articles",
    next: "Read next",
    authorRole: "WordPress & Frontend Developer",
    meta: "ARTICLE",
  },
} as const;

/** Render backtick-wrapped tokens as LTR inline `<code>` elements without HTML injection. */
function renderInlineCode(text: string): ReactNode[] {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code key={index} dir="ltr" className="prose-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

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
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;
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
        keywords: post.keywords.join(", "),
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

        <div className="shell relative pb-10 pt-8 md:pb-12 md:pt-12">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.blog, href: localeHref(lang, "/blog") },
              { label: post.title[lang] },
            ]}
          />

          <div className="mt-8 max-w-4xl md:mt-10">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
              <span className="inline-flex items-center gap-2 font-semibold text-cobalt">
                <span className="size-1.5 shrink-0 bg-cobalt" aria-hidden="true" />
                {post.category[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-muted">
                <Clock className="size-3.5" aria-hidden="true" />
                {post.readingTime[lang]}
              </span>
              {version && (
                <span
                  className="border border-hairline-strong px-2 py-0.5 font-mono text-[11px] font-medium leading-5 text-cobalt"
                  dir="ltr"
                >
                  {version}
                </span>
              )}
              <span
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                dir="ltr"
              >
                {copy.meta}
              </span>
              <CopyLinkButton lang={lang} url={absoluteUrl(pagePath)} />
            </div>

            <h1
              className={cn(
                "mt-5 text-3xl font-bold leading-[1.3] text-ink sm:text-4xl lg:text-[3.1rem] lg:leading-[1.18]",
                lang === "en" && "tracking-[-0.035em]"
              )}
            >
              {post.title[lang]}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-8 text-muted md:text-lg md:leading-9">
              {post.excerpt[lang]}
            </p>

            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
              <span className="font-semibold text-ink">{BRAND.name[lang]}</span>
              <span aria-hidden="true" className="text-muted/40">
                /
              </span>
              <span dir={lang === "ar" ? "rtl" : "ltr"}>
                {lang === "ar" ? BRAND.role.ar : copy.authorRole}
              </span>
            </p>
          </div>
        </div>
      </header>

      {/* Cover — sharp, full-bleed inside the shell */}
      <div className="shell mt-8 md:mt-10">
        <figure>
          <Image
            src={post.cover}
            alt={post.coverAlt[lang]}
            width={1200}
            height={675}
            priority
            unoptimized
            sizes="(min-width: 1280px) 1200px, 92vw"
            className="aspect-[16/9] h-auto w-full object-cover"
          />
        </figure>
      </div>

      {/* Body */}
      <div className="shell py-14 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="border-s-2 border-cobalt ps-5 text-lg font-medium leading-9 text-ink md:text-xl md:leading-10">
            {renderInlineCode(post.intro[lang])}
          </p>

          {/* Table of contents */}
          <nav
            aria-label={copy.toc}
            className="mt-10 border-y-2 border-ink bg-paper/70 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-ink">{copy.toc}</p>
              <span
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                dir="ltr"
              >
                {copy.tocMeta}
              </span>
            </div>
            <ol className="mt-4 grid gap-x-6 gap-y-2 border-t border-hairline-strong pt-4 sm:grid-cols-2">
              {post.sections.map((section, sectionIndex) => (
                <li key={section.heading.en}>
                  <a
                    href={`#section-${pad2(sectionIndex + 1)}`}
                    className="group flex items-baseline gap-2.5 py-1 text-sm text-ink/80 transition-colors hover:text-cobalt"
                  >
                    <span
                      className="shrink-0 font-mono text-[11px] font-medium text-cobalt"
                      dir="ltr"
                    >
                      {pad2(sectionIndex + 1)}
                    </span>
                    <span className="leading-6 group-hover:underline group-hover:underline-offset-4">
                      {section.heading[lang]}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#article-checklist"
                  className="group flex items-baseline gap-2.5 py-1 text-sm text-ink/80 transition-colors hover:text-cobalt"
                >
                  <span
                    className="shrink-0 font-mono text-[11px] font-medium text-cobalt"
                    dir="ltr"
                  >
                    {pad2(post.sections.length + 1)}
                  </span>
                  <span className="leading-6 group-hover:underline group-hover:underline-offset-4">
                    {post.checklistTitle[lang]}
                  </span>
                </a>
              </li>
            </ol>
          </nav>

          {post.sections.map((section, sectionIndex) => (
            <section
              key={section.heading.en}
              id={`section-${pad2(sectionIndex + 1)}`}
              className="mt-11 scroll-mt-24 border-t border-hairline pt-7 md:mt-14"
            >
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-cobalt" dir="ltr">
                {pad2(sectionIndex + 1)}
              </p>
              <h2
                className={cn(
                  "mt-2 text-2xl font-bold leading-snug text-ink md:text-[1.75rem]",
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
                    {renderInlineCode(paragraph[lang])}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {/* Checklist */}
          <section
            aria-labelledby="article-checklist"
            className="on-dark mt-12 scroll-mt-24 bg-obsidian p-6 text-white sm:p-8 md:mt-16 md:p-10"
          >
            <div className="flex items-center gap-2.5">
              <span className="size-2.5 shrink-0 bg-cobalt-tint" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50" dir="ltr">
                CHECKLIST
              </span>
            </div>
            <h2 id="article-checklist" className="mt-3 scroll-mt-24 text-xl font-bold text-white md:text-2xl">
              {post.checklistTitle[lang]}
            </h2>
            <ul className="mt-6 border-t border-white/15">
              {post.checklist.map((item) => (
                <li
                  key={item.en}
                  className="flex items-start gap-3 border-b border-white/10 py-3.5 text-sm leading-7 text-white/85 md:text-[15px]"
                >
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center bg-cobalt text-white">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{renderInlineCode(item[lang])}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Related article & back link */}
          <div className="mt-12 border-t-2 border-ink pt-6 md:mt-16">
            {related && (
              <>
                <p className="text-xs font-medium text-muted">{copy.next}</p>
                <Link
                  href={localeHref(lang, `/blog/${related.slug}`)}
                  className="group mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-6"
                >
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-cobalt">{related.category[lang]}</span>
                    <span
                      className={cn(
                        "mt-1.5 block text-xl font-bold leading-snug text-ink transition-colors group-hover:text-cobalt md:text-2xl",
                        lang === "en" && "tracking-[-0.015em]"
                      )}
                    >
                      {related.title[lang]}
                    </span>
                  </span>
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors duration-300 group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                    <Arrow
                      className={cn("size-4 transition-transform duration-300", arrowNudge)}
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </>
            )}

            <Link
              href={localeHref(lang, "/blog")}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cobalt underline-offset-4 transition-colors hover:text-cobalt-hover hover:underline"
            >
              <BackArrow className="size-4 shrink-0" aria-hidden="true" />
              {copy.backToAll}
            </Link>
          </div>
        </div>
      </div>

      <PageCta lang={lang} />
    </article>
  );
}
