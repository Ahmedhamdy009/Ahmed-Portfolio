import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import {
  PROJECT_BRIEF_PRESETS,
  PROJECTS,
  PROJECT_FILTERS,
  projectImageUnoptimized,
  type Lang,
  type Localized,
  type Project,
  type ProjectFilterId,
} from "@/data/portfolio-data";
import { absoluteUrl } from "@/lib/seo";
import { localeHref, pad2 } from "@/lib/utils";
import CopyLinkButton from "@/components/CopyLinkButton";
import { Breadcrumbs, PageCta } from "@/views/shared";

const COPY = {
  ar: {
    home: "الرئيسية",
    projects: "المشاريع",
    liveCta: "الموقع الحي",
    briefCta: "أريد مشروعاً مشابهاً",
    scoreLabel: "النتيجة",
    loadLabel: "التحميل",
    challengeTitle: "التحدي",
    solutionTitle: "الحل التقني",
    strengthsTitle: "أبرز النقاط",
    specTitle: "المواصفات",
    specCategories: "التصنيفات",
    specStack: "التقنيات",
    placeholderNote: "صورة تخطيطية مؤقتة — تُستبدل بلقطة الشاشة الأصلية عند توفرها.",
    prevLabel: "المشروع السابق",
    nextLabel: "المشروع التالي",
    backToAll: "كل المشاريع",
  },
  en: {
    home: "Home",
    projects: "Projects",
    liveCta: "Live site",
    briefCta: "Start a similar project",
    scoreLabel: "Score",
    loadLabel: "Load",
    challengeTitle: "The challenge",
    solutionTitle: "The solution",
    strengthsTitle: "Highlights",
    specTitle: "Specifications",
    specCategories: "Categories",
    specStack: "Stack",
    placeholderNote: "Temporary schematic preview — to be replaced with the real screenshot when available.",
    prevLabel: "Previous project",
    nextLabel: "Next project",
    backToAll: "All projects",
  },
} as const;

const FILTER_LABEL = Object.fromEntries(
  PROJECT_FILTERS.map((f) => [f.id, f.label])
) as Record<ProjectFilterId, Localized>;

export default function CaseStudyView({
  project,
  prev,
  next,
  lang,
}: {
  project: Project;
  prev: Project;
  next: Project;
  lang: Lang;
}) {
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;
  const isPlaceholder = projectImageUnoptimized(project.image);
  const pagePath = localeHref(lang, `/project/${project.slug}`);
  const preset = PROJECT_BRIEF_PRESETS[project.slug];
  const briefHref = preset
    ? `${localeHref(lang, "/")}?${new URLSearchParams({
        type: preset.type,
        scopes: preset.scopes.join(","),
        ref: project.slug,
      }).toString()}#brief`
    : localeHref(lang, "/#brief");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: copy.home, item: absoluteUrl(localeHref(lang, "/")) },
          { "@type": "ListItem", position: 2, name: copy.projects, item: absoluteUrl(localeHref(lang, "/projects")) },
          { "@type": "ListItem", position: 3, name: project.name, item: absoluteUrl(pagePath) },
        ],
      },
      {
        "@type": "CreativeWork",
        name: project.name,
        headline: `${project.name} — ${project.tagline[lang]}`,
        description: project.summary[lang],
        url: absoluteUrl(pagePath),
        image: absoluteUrl(project.image),
        inLanguage: lang,
        creator: {
          "@type": "Person",
          name: lang === "ar" ? "أحمد حمدي" : "Ahmed Hamdy",
          url: absoluteUrl("/"),
        },
        keywords: project.stack.join(", "),
      },
    ],
  };

  return (
    <article className="bg-obsidian text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="pb-14 pt-28 md:pt-36">
        <div className="shell">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.projects, href: localeHref(lang, "/projects") },
              { label: project.name },
            ]}
          />

          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                <span dir="ltr" className="tnum font-mono">
                  {project.index} / {pad2(PROJECTS.length)}
                </span>
                {project.metrics.score && (
                  <>
                    <span>·</span>
                    <span dir="ltr" className="tnum font-mono text-emerald">
                      {project.metrics.score}
                    </span>
                  </>
                )}
                {project.metrics.load && (
                  <>
                    <span>·</span>
                    <span dir="ltr" className="tnum font-mono">
                      {project.metrics.load}
                    </span>
                  </>
                )}
                <CopyLinkButton lang={lang} url={absoluteUrl(pagePath)} />
              </div>

              <h1 dir="ltr" className="mt-4 text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>
              <p className="mt-3 text-lg text-secondary sm:text-xl">{project.tagline[lang]}</p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary">
                {project.summary[lang]}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-obsidian"
                >
                  {copy.liveCta}
                  <ExternalLink className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              <Link
                href={briefHref}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/[0.12] px-6 text-sm font-medium text-ink transition-colors hover:bg-white/[0.05]"
              >
                {copy.briefCta}
                <ForwardArrow className="size-4" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <figure className="mt-12">
            <div className="bezel-outer">
              <div className="bezel-inner overflow-hidden">
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[#14141b] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-white/[0.16]" />
                    <span className="size-2.5 rounded-full bg-white/[0.11]" />
                    <span className="size-2.5 rounded-full bg-white/[0.07]" />
                  </div>
                  <span dir="ltr" className="truncate font-mono text-[11px] text-secondary">
                    {project.liveUrl ? project.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : project.slug}
                  </span>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={copy.liveCta}
                      className="text-muted transition-colors hover:text-ink"
                    >
                      <ExternalLink className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="size-3.5" aria-hidden="true" />
                  )}
                </div>
                <Image
                  src={project.image}
                  alt={project.imageAlt[lang]}
                  width={1200}
                  height={750}
                  priority
                  unoptimized={isPlaceholder}
                  sizes="(min-width: 1280px) 1200px, 95vw"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
            {isPlaceholder && (
              <figcaption className="mt-3 px-2 text-xs text-muted">{copy.placeholderNote}</figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* Hairline Editorial Details */}
      <div className="border-t border-white/[0.07] bg-carbon py-20">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section className="border-b border-white/[0.08] pb-10">
              <p className="text-xs font-medium text-muted">01 · {copy.challengeTitle}</p>
              <p className="mt-4 text-base leading-9 text-ink/90 sm:text-lg">{project.challenge[lang]}</p>
            </section>

            <section className="border-b border-white/[0.08] pb-10">
              <p className="text-xs font-medium text-muted">02 · {copy.solutionTitle}</p>
              <p className="mt-4 text-base leading-9 text-ink/90 sm:text-lg">{project.solution[lang]}</p>
            </section>

            <section>
              <p className="text-xs font-medium text-muted">03 · {copy.strengthsTitle}</p>
              <ul className="mt-5 space-y-3">
                {project.strengths.map((strength) => (
                  <li key={strength.en} className="flex items-start gap-3 text-base text-ink">
                    <Check className="mt-1 size-4 shrink-0 text-cobalt-sky" strokeWidth={1.5} aria-hidden="true" />
                    <span>{strength[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:col-span-4">
            <div className="border-t border-white/[0.08] pt-6 lg:sticky lg:top-28 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
              <p className="text-xs font-medium text-muted">{copy.specTitle}</p>
              <dl className="mt-6 space-y-6 text-sm">
                <div>
                  <dt className="text-xs text-muted">{copy.specCategories}</dt>
                  <dd className="mt-2 text-ink">
                    {project.categories.map((c) => FILTER_LABEL[c][lang]).join(" · ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">{copy.specStack}</dt>
                  <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-secondary">
                    {project.stack.map((item) => (
                      <span key={item} dir="ltr">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
                {(project.metrics.score || project.metrics.load) && (
                  <div className="grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-5">
                    {project.metrics.score && (
                      <div>
                        <dt className="text-xs text-muted">{copy.scoreLabel}</dt>
                        <dd dir="ltr" className="tnum mt-1 font-mono text-2xl font-medium text-emerald">
                          {project.metrics.score}
                        </dd>
                      </div>
                    )}
                    {project.metrics.load && (
                      <div>
                        <dt className="text-xs text-muted">{copy.loadLabel}</dt>
                        <dd dir="ltr" className="tnum mt-1 font-mono text-2xl font-medium text-ink">
                          {project.metrics.load}
                        </dd>
                      </div>
                    )}
                  </div>
                )}
              </dl>

              <Link
                href={localeHref(lang, "/projects")}
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-ink"
              >
                <BackArrow className="size-4" strokeWidth={1.5} aria-hidden="true" />
                {copy.backToAll}
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Previous / Next */}
      <nav
        aria-label={`${copy.prevLabel} / ${copy.nextLabel}`}
        className="grid border-t border-white/[0.07] bg-obsidian md:grid-cols-2"
      >
        <Link
          href={localeHref(lang, `/project/${prev.slug}`)}
          className="group flex items-center justify-between gap-4 border-b border-white/[0.07] px-6 py-10 transition-colors hover:bg-white/[0.02] md:border-b-0 md:border-e md:py-14 lg:px-12"
        >
          <BackArrow className="size-5 text-muted transition-colors group-hover:text-ink" strokeWidth={1.5} aria-hidden="true" />
          <div className="text-end">
            <p className="text-xs text-muted">{copy.prevLabel}</p>
            <p dir="ltr" className="mt-1 text-2xl font-medium text-ink">
              {prev.name}
            </p>
          </div>
        </Link>
        <Link
          href={localeHref(lang, `/project/${next.slug}`)}
          className="group flex items-center justify-between gap-4 px-6 py-10 transition-colors hover:bg-white/[0.02] md:py-14 lg:px-12"
        >
          <div>
            <p className="text-xs text-muted">{copy.nextLabel}</p>
            <p dir="ltr" className="mt-1 text-2xl font-medium text-ink">
              {next.name}
            </p>
          </div>
          <ForwardArrow className="size-5 text-muted transition-colors group-hover:text-ink" strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </nav>

      <PageCta lang={lang} />
    </article>
  );
}
