import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS, type Lang } from "@/data/portfolio-data";
import { localeHref } from "@/lib/utils";
import { Breadcrumbs, PageCta } from "@/views/shared";

const COPY = {
  ar: {
    home: "الرئيسية",
    current: "المدونة",
    title: "مقالات تقنية",
    desc: "دليلان متعمقان عن طبقات حماية ووردبريس ومعمارية Elementor Pro القابلة للصيانة.",
  },
  en: {
    home: "Home",
    current: "Blog",
    title: "Technical writing",
    desc: "Two in-depth guides on WordPress defense-in-depth and maintainable Elementor Pro architecture.",
  },
} as const;

export default function BlogIndexView({ lang }: { lang: Lang }) {
  const copy = COPY[lang];

  return (
    <>
      <div className="bg-obsidian pb-10 pt-28 md:pt-36">
        <div className="shell">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.current },
            ]}
          />
          <h1 className="mt-6 text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-secondary sm:text-lg">{copy.desc}</p>
        </div>
      </div>

      <section aria-label={copy.current} className="border-t border-white/[0.07] bg-carbon py-16 md:py-24">
        <div className="shell grid gap-10 md:grid-cols-2">
          {BLOG_POSTS.map((post) => {
            const version = post.version?.[lang];
            return (
              <Link
                key={post.slug}
                href={localeHref(lang, `/blog/${post.slug}`)}
                className="group flex flex-col"
              >
                <div className="bezel-outer transition-opacity group-hover:opacity-95">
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
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                </div>
                <div className="mt-5 px-1">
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
                  <h2 className="mt-2.5 text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-cobalt-sky">
                    {post.title[lang]}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-secondary">{post.excerpt[lang]}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <PageCta lang={lang} />
    </>
  );
}
