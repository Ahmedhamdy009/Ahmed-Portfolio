import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BRAND, type BlogPost, type Lang } from "@/data/portfolio-data";
import { absoluteUrl } from "@/lib/seo";
import { localeHref, pad2 } from "@/lib/utils";
import CopyLinkButton from "@/components/CopyLinkButton";
import { Breadcrumbs, PageCta } from "@/views/shared";

const COPY = {
  ar: {
    home: "الرئيسية",
    blog: "المدونة",
    toc: "محتويات المقال",
    backToAll: "كل المقالات",
    next: "اقرأ أيضاً",
    authorRole: "WordPress & Frontend Developer",
  },
  en: {
    home: "Home",
    blog: "Blog",
    toc: "Contents",
    backToAll: "All articles",
    next: "Read next",
    authorRole: "WordPress & Frontend Developer",
  },
} as const;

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
    <article className="bg-obsidian text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="pb-12 pt-28 md:pt-36">
        <div className="shell max-w-4xl">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.blog, href: localeHref(lang, "/blog") },
              { label: post.title[lang] },
            ]}
          />

          <div className="mt-7 flex flex-wrap items-center gap-3 text-xs text-muted">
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
            <CopyLinkButton lang={lang} url={absoluteUrl(pagePath)} />
          </div>

          <h1 className="mt-5 text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
            {post.title[lang]}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
            {post.excerpt[lang]}
          </p>
          <p className="mt-5 text-xs text-muted">
            {BRAND.name[lang]} · {lang === "ar" ? BRAND.role.ar : copy.authorRole}
          </p>
        </div>
      </header>

      <div className="border-t border-white/[0.07] bg-carbon py-14 md:py-20">
        <div className="shell max-w-3xl">
          <figure className="bezel-outer mb-12">
            <div className="bezel-inner overflow-hidden">
              <Image
                src={post.cover}
                alt={post.coverAlt[lang]}
                width={1200}
                height={675}
                priority
                unoptimized
                sizes="(min-width: 1024px) 840px, 95vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </figure>

          <p className="border-s-2 border-cobalt-sky ps-5 text-lg leading-9 text-ink sm:text-xl sm:leading-10">
            {renderInlineCode(post.intro[lang])}
          </p>

          {/* Table of Contents */}
          <nav aria-label={copy.toc} className="mt-12 border-y border-white/[0.08] py-6">
            <p className="text-xs font-medium text-muted">{copy.toc}</p>
            <ol className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {post.sections.map((section, idx) => (
                <li key={section.heading.en}>
                  <a
                    href={`#section-${pad2(idx + 1)}`}
                    className="flex items-baseline gap-2.5 py-1 text-sm text-secondary transition-colors hover:text-ink"
                  >
                    <span dir="ltr" className="tnum shrink-0 font-mono text-xs text-muted">
                      {pad2(idx + 1)}
                    </span>
                    <span>{section.heading[lang]}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#article-checklist"
                  className="flex items-baseline gap-2.5 py-1 text-sm text-secondary transition-colors hover:text-ink"
                >
                  <span dir="ltr" className="tnum shrink-0 font-mono text-xs text-muted">
                    {pad2(post.sections.length + 1)}
                  </span>
                  <span>{post.checklistTitle[lang]}</span>
                </a>
              </li>
            </ol>
          </nav>

          {post.sections.map((section, idx) => (
            <section
              key={section.heading.en}
              id={`section-${pad2(idx + 1)}`}
              className="mt-12 scroll-mt-28 border-b border-white/[0.07] pb-10"
            >
              <p dir="ltr" className="tnum font-mono text-xs text-muted">
                {pad2(idx + 1)}
              </p>
              <h2 className="mt-2 text-2xl font-medium text-ink sm:text-[1.75rem]">
                {section.heading[lang]}
              </h2>
              <div className="mt-4 space-y-5">
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p key={pIdx} className="text-base leading-9 text-secondary" dir={lang === "ar" ? "rtl" : "ltr"}>
                    {renderInlineCode(paragraph[lang])}
                  </p>
                ))}
              </div>
            </section>
          ))}

          {/* Checklist */}
          <section aria-labelledby="article-checklist" className="mt-12 scroll-mt-28">
            <h2 id="article-checklist" className="scroll-mt-28 text-xl font-medium text-ink sm:text-2xl">
              {post.checklistTitle[lang]}
            </h2>
            <ul className="mt-5 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              {post.checklist.map((item) => (
                <li key={item.en} className="flex items-start gap-3 py-3.5 text-sm leading-7 text-ink/90">
                  <Check className="mt-1.5 size-4 shrink-0 text-cobalt-sky" strokeWidth={1.5} aria-hidden="true" />
                  <span>{renderInlineCode(item[lang])}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Related & Back */}
          <div className="mt-14 border-t border-white/[0.08] pt-8">
            {related && (
              <Link
                href={localeHref(lang, `/blog/${related.slug}`)}
                className="group flex items-center justify-between gap-4 pb-6"
              >
                <div>
                  <p className="text-xs text-muted">{copy.next}</p>
                  <p className="mt-1 text-xl font-medium text-ink transition-colors group-hover:text-cobalt-sky">
                    {related.title[lang]}
                  </p>
                </div>
                <ForwardArrow className="size-5 shrink-0 text-muted group-hover:text-ink" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            )}
            <Link
              href={localeHref(lang, "/blog")}
              className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-ink"
            >
              <BackArrow className="size-4" strokeWidth={1.5} aria-hidden="true" />
              {copy.backToAll}
            </Link>
          </div>
        </div>
      </div>

      <PageCta lang={lang} />
    </article>
  );
}
