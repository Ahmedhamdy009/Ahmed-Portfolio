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
    next: "اقرأ أيضاً",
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
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dark Architectural Article Header */}
      <header className="on-dark bg-arch-dark bg-fine-noise relative overflow-hidden border-b border-white/10 text-white">
        <div className="shell relative pb-12 pt-28 md:pb-14 md:pt-32">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.blog, href: localeHref(lang, "/blog") },
              { label: post.title[lang] },
            ]}
          />

          <div className="mt-8 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full border border-cobalt-sky/30 bg-cobalt/20 px-3 py-1 font-bold text-cobalt-soft">
                {post.category[lang]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-white/75">
                <Clock className="size-3.5 text-cobalt-sky" aria-hidden="true" />
                {post.readingTime[lang]}
              </span>
              {version && (
                <span
                  dir="ltr"
                  className="rounded-full border border-white/20 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white"
                >
                  {version}
                </span>
              )}
              <CopyLinkButton
                lang={lang}
                url={absoluteUrl(pagePath)}
                className="border-white/20 bg-white/[0.06] text-white/90 hover:border-cobalt-sky hover:text-white"
              />
            </div>

            <h1
              className={cn(
                "mt-5 text-3xl font-black leading-[1.3] text-white sm:text-4xl lg:text-5xl lg:leading-[1.2]",
                lang === "en" && "tracking-[-0.03em]"
              )}
            >
              {post.title[lang]}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/75 md:text-lg">
              {post.excerpt[lang]}
            </p>

            <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/70">
              <span className="font-bold text-white">{BRAND.name[lang]}</span>
              <span aria-hidden="true" className="text-white/35">/</span>
              <span dir={lang === "ar" ? "rtl" : "ltr"}>
                {lang === "ar" ? BRAND.role.ar : copy.authorRole}
              </span>
            </p>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="bg-canvas py-12 md:py-16">
        <div className="shell">
          <figure className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-hairline-strong bg-white shadow-lg">
            <Image
              src={post.cover}
              alt={post.coverAlt[lang]}
              width={1200}
              height={675}
              priority
              unoptimized
              sizes="(min-width: 1280px) 1024px, 95vw"
              className="aspect-[16/9] h-auto w-full object-cover"
            />
          </figure>

          <div className="mx-auto mt-10 max-w-3xl space-y-10">
            <div className="rounded-2xl border-s-4 border-cobalt bg-white p-6 text-lg font-medium leading-9 text-ink shadow-sm md:p-8 md:text-xl md:leading-10">
              {renderInlineCode(post.intro[lang])}
            </div>

            {/* Table of Contents */}
            <nav
              aria-label={copy.toc}
              className="rounded-2xl border border-hairline-strong bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 border-b border-hairline pb-3">
                <p className="text-sm font-black text-ink">{copy.toc}</p>
                <span dir="ltr" className="font-mono text-[10px] font-bold tracking-[0.16em] text-muted">
                  {copy.tocMeta}
                </span>
              </div>
              <ol className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {post.sections.map((section, sectionIndex) => (
                  <li key={section.heading.en}>
                    <a
                      href={`#section-${pad2(sectionIndex + 1)}`}
                      className="group flex items-baseline gap-2.5 py-1 text-sm text-ink/85 transition-colors hover:text-cobalt"
                    >
                      <span dir="ltr" className="shrink-0 font-mono text-[11px] font-bold text-cobalt">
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
                    className="group flex items-baseline gap-2.5 py-1 text-sm text-ink/85 transition-colors hover:text-cobalt"
                  >
                    <span dir="ltr" className="shrink-0 font-mono text-[11px] font-bold text-cobalt">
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
                className="scroll-mt-28 rounded-2xl border border-hairline-strong bg-white p-6 sm:p-8"
              >
                <p dir="ltr" className="font-mono text-xs font-bold text-cobalt">
                  {pad2(sectionIndex + 1)}
                </p>
                <h2 className="mt-2 text-2xl font-black leading-snug text-ink sm:text-[1.75rem]">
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
              className="on-dark scroll-mt-28 rounded-2xl border border-white/10 bg-obsidian p-6 text-white shadow-xl sm:p-8 md:p-10"
            >
              <div className="flex items-center gap-2.5">
                <span className="size-2.5 shrink-0 rounded-full bg-cobalt-sky" aria-hidden="true" />
                <span dir="ltr" className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cobalt-soft">
                  CHECKLIST
                </span>
              </div>
              <h2 id="article-checklist" className="mt-3 scroll-mt-28 text-xl font-black text-white md:text-2xl">
                {post.checklistTitle[lang]}
              </h2>
              <ul className="mt-6 space-y-3">
                {post.checklist.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-sm leading-7 text-white/90"
                  >
                    <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-md bg-cobalt text-white">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{renderInlineCode(item[lang])}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Related article & back link */}
            <div className="rounded-2xl border border-hairline-strong bg-white p-6 sm:p-8">
              {related && (
                <>
                  <p className="text-xs font-bold text-muted">{copy.next}</p>
                  <Link
                    href={localeHref(lang, `/blog/${related.slug}`)}
                    className="group mt-3 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5"
                  >
                    <span className="min-w-0">
                      <span className="block text-xs font-bold text-cobalt">{related.category[lang]}</span>
                      <span className="mt-1 block text-xl font-black leading-snug text-ink transition-colors group-hover:text-cobalt sm:text-2xl">
                        {related.title[lang]}
                      </span>
                    </span>
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-canvas text-ink transition-colors group-hover:bg-cobalt group-hover:text-white">
                      <ForwardArrow className="size-4" aria-hidden="true" />
                    </span>
                  </Link>
                </>
              )}

              <Link
                href={localeHref(lang, "/blog")}
                className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-cobalt hover:text-ink"
              >
                <BackArrow className="size-4 shrink-0" aria-hidden="true" />
                {copy.backToAll}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <PageCta lang={lang} />
    </article>
  );
}
