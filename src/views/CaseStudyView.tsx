import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Clock,
  ExternalLink,
  Gauge,
} from "lucide-react";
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
import { cn, localeHref, pad2 } from "@/lib/utils";
import CopyLinkButton from "@/components/CopyLinkButton";
import { Breadcrumbs, PageCta } from "@/views/shared";

const COPY = {
  ar: {
    home: "الرئيسية",
    projects: "المشاريع",
    projectLabel: "مشروع",
    featured: "مميز",
    liveCta: "زيارة الموقع الحي",
    briefCta: "أريد مشروعًا مشابهًا",
    verdictLabel: "الأداء المعروض",
    scoreLabel: "النتيجة",
    loadLabel: "زمن التحميل",
    challengeTitle: "التحدي",
    challengeMeta: "01 / CHALLENGE",
    solutionTitle: "الحل",
    solutionMeta: "02 / SOLUTION",
    strengthsTitle: "أبرز ما يميز المشروع",
    strengthsMeta: "03 / HIGHLIGHTS",
    specTitle: "بطاقة المشروع",
    specMeta: "SPEC SHEET",
    specCategories: "التصنيفات",
    specStack: "التقنيات",
    specMetrics: "أرقام الأداء المعروضة",
    specScore: "النتيجة",
    specLoad: "التحميل",
    placeholderNote: "صورة تخطيطية مؤقتة — تُستبدل بلقطة الشاشة الأصلية قبل الإطلاق.",
    prevLabel: "المشروع السابق",
    nextLabel: "المشروع التالي",
    backToAll: "كل المشاريع",
    metricsNote: "الأرقام كما وردت في بيانات المشروع.",
  },
  en: {
    home: "Home",
    projects: "Projects",
    projectLabel: "Project",
    featured: "Featured",
    liveCta: "Visit live site",
    briefCta: "Start a similar project",
    verdictLabel: "Displayed performance",
    scoreLabel: "Score",
    loadLabel: "Load time",
    challengeTitle: "The challenge",
    challengeMeta: "01 / CHALLENGE",
    solutionTitle: "The solution",
    solutionMeta: "02 / SOLUTION",
    strengthsTitle: "What sets the build apart",
    strengthsMeta: "03 / HIGHLIGHTS",
    specTitle: "Project spec sheet",
    specMeta: "SPEC SHEET",
    specCategories: "Categories",
    specStack: "Stack",
    specMetrics: "Displayed performance figures",
    specScore: "Score",
    specLoad: "Load",
    placeholderNote: "Temporary schematic preview — to be replaced with the real screenshot before launch.",
    prevLabel: "Previous project",
    nextLabel: "Next project",
    backToAll: "All projects",
    metricsNote: "Figures as recorded in the project data.",
  },
} as const;

const FILTER_LABEL = Object.fromEntries(
  PROJECT_FILTERS.map((filter) => [filter.id, filter.label])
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
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";
  const isPlaceholder = projectImageUnoptimized(project.image);
  const pagePath = localeHref(lang, `/project/${project.slug}`);
  const hasBothMetrics = Boolean(project.metrics.score && project.metrics.load);
  const preset = PROJECT_BRIEF_PRESETS[project.slug];
  const briefHref = preset
    ? `${localeHref(lang, "/")}?${new URLSearchParams({
        type: preset.type,
        scopes: preset.scopes.join(","),
        ref: project.slug,
      }).toString()}#brief`
    : localeHref(lang, "/#brief");

  const chapters = [
    { meta: copy.challengeMeta, title: copy.challengeTitle, body: project.challenge[lang] },
    { meta: copy.solutionMeta, title: copy.solutionTitle, body: project.solution[lang] },
  ];
  const strengthsCode = copy.strengthsMeta.split("/")[1]?.trim() ?? "HIGHLIGHTS";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: copy.home,
            item: absoluteUrl(localeHref(lang, "/")),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: copy.projects,
            item: absoluteUrl(localeHref(lang, "/projects")),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.name,
            item: absoluteUrl(pagePath),
          },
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
    <article>
      <script
        type="application/ld+json"
        // Static structured data built from local project records only.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="relative overflow-hidden border-b border-hairline">
        <div aria-hidden="true" className="paper-dots pointer-events-none absolute inset-0 opacity-40" />

        <div className="shell relative pb-10 pt-8 md:pb-14 md:pt-12">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.projects, href: localeHref(lang, "/projects") },
              { label: project.name },
            ]}
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="min-w-0 lg:col-span-9">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-cobalt">
                  {project.categories.map((category, index) => (
                    <span key={category} className="inline-flex items-center gap-2.5">
                      {index > 0 && (
                        <span className="size-1 rounded-full bg-cobalt/40" aria-hidden="true" />
                      )}
                      {FILTER_LABEL[category][lang]}
                    </span>
                  ))}
                </p>
                {project.featured && (
                  <span className="border border-hairline-strong px-2.5 py-1 text-xs font-medium leading-none text-ink">
                    {copy.featured}
                  </span>
                )}
                <span
                  className="font-mono text-[11px] font-medium tracking-[0.14em] text-muted"
                  dir="ltr"
                >
                  PROJECT {project.index} / {pad2(PROJECTS.length)}
                </span>
                <CopyLinkButton lang={lang} url={absoluteUrl(pagePath)} />
              </div>

              <h1
                className={cn(
                  "mt-4 text-5xl font-bold text-ink sm:text-6xl lg:text-7xl",
                  lang === "en" ? "leading-[0.98] tracking-[-0.045em]" : "leading-[1.15]"
                )}
              >
                <span dir="ltr">{project.name}</span>
              </h1>
              <p className="mt-4 text-lg font-semibold text-ink md:text-2xl">
                {project.tagline[lang]}
              </p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted md:text-lg md:leading-9">
                {project.summary[lang]}
              </p>

              {project.award && (
                <p className="mt-5 inline-flex items-start gap-2 border-s-2 border-cobalt ps-3 text-sm font-semibold leading-6 text-cobalt">
                  <Award className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{project.award[lang]}</span>
                </p>
              )}
            </div>

            <div className="hidden justify-self-end lg:col-span-3 lg:block" aria-hidden="true">
              <span
                dir="ltr"
                className="stroke-ink block select-none font-mono text-[7rem] font-semibold leading-none tracking-[-0.06em] xl:text-[8.5rem]"
              >
                {project.index}
              </span>
            </div>
          </div>

          {/* Sharp hero image + overlapping obsidian data plate */}
          <figure className="relative mt-10 lg:mt-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper">
              <Image
                src={project.image}
                alt={project.imageAlt[lang]}
                width={1200}
                height={750}
                priority
                unoptimized={isPlaceholder}
                sizes="(min-width: 1280px) 1200px, 92vw"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="on-dark relative z-10 bg-obsidian p-5 text-white sm:p-6 lg:absolute lg:bottom-8 lg:end-8 lg:w-[21.5rem] lg:shadow-[0_30px_70px_-30px_rgba(11,14,20,0.9)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-white/60">{copy.verdictLabel}</p>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55"
                  dir="ltr"
                >
                  {copy.projectLabel} {project.index}
                </span>
              </div>

              {(project.metrics.score || project.metrics.load) && (
                <dl
                  className={cn(
                    "mt-4 grid gap-5 border-t border-white/15 pt-4",
                    hasBothMetrics ? "grid-cols-2" : "grid-cols-1"
                  )}
                >
                  {project.metrics.score && (
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs text-white/50">
                        <Gauge className="size-3.5" aria-hidden="true" />
                        {copy.scoreLabel}
                      </dt>
                      <dd
                        className="mt-1.5 font-mono text-3xl font-semibold leading-none text-emerald sm:text-4xl"
                        dir="ltr"
                      >
                        {project.metrics.score}
                      </dd>
                    </div>
                  )}
                  {project.metrics.load && (
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs text-white/50">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {copy.loadLabel}
                      </dt>
                      <dd
                        className="mt-1.5 font-mono text-3xl font-semibold leading-none text-white sm:text-4xl"
                        dir="ltr"
                      >
                        {project.metrics.load}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              <div className="mt-5 flex flex-col gap-2.5 border-t border-white/15 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cobalt px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
                  >
                    {copy.liveCta}
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                )}
                <Link
                  href={briefHref}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:border-white"
                >
                  {copy.briefCta}
                  <Arrow
                    className={cn("size-4 shrink-0 transition-transform duration-300", arrowNudge)}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {isPlaceholder && (
              <figcaption className="mt-3 px-1 text-xs leading-6 text-muted">
                {copy.placeholderNote}
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* Body */}
      <div className="shell py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="min-w-0 space-y-12 lg:col-span-8 md:space-y-16">
            {chapters.map((chapter) => {
              const [num, ...rest] = chapter.meta.split("/");
              return (
                <section key={chapter.meta} className="border-t-2 border-ink pt-6 md:pt-8">
                  <div className="flex items-start gap-4 md:gap-6">
                    <span
                      aria-hidden="true"
                      dir="ltr"
                      className="font-mono text-4xl font-semibold leading-none tracking-[-0.04em] text-cobalt md:text-5xl"
                    >
                      {num.trim()}
                    </span>
                    <div className="min-w-0">
                      <p
                        className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted"
                        dir="ltr"
                      >
                        {rest.join("/").trim()}
                      </p>
                      <h2 className="mt-1.5 text-2xl font-bold text-ink md:text-[2rem]">
                        {chapter.title}
                      </h2>
                      <p className="mt-4 max-w-2xl text-base leading-9 text-muted md:text-[17px] md:leading-10">
                        {chapter.body}
                      </p>
                    </div>
                  </div>
                </section>
              );
            })}

            <section className="border-t-2 border-ink pt-6 md:pt-8">
              <div className="flex items-start gap-4 md:gap-6">
                <span
                  aria-hidden="true"
                  dir="ltr"
                  className="font-mono text-4xl font-semibold leading-none tracking-[-0.04em] text-cobalt md:text-5xl"
                >
                  03
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted"
                    dir="ltr"
                  >
                    {strengthsCode}
                  </p>
                  <h2 className="mt-1.5 text-2xl font-bold text-ink md:text-[2rem]">
                    {copy.strengthsTitle}
                  </h2>
                  <ul className="mt-5 border-t border-hairline-strong">
                    {project.strengths.map((strength) => (
                      <li
                        key={strength.en}
                        className="flex items-start gap-3 border-b border-hairline py-4 text-sm leading-7 text-ink md:text-[15px]"
                      >
                        <Check
                          className="mt-1 size-4 shrink-0 text-cobalt"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span>{strength[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          {/* Spec sheet */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="border-t-2 border-ink pt-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-bold text-ink">{copy.specTitle}</h2>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
                    dir="ltr"
                  >
                    {copy.specMeta}
                  </span>
                </div>

                <dl className="mt-4 border-t border-hairline text-sm">
                  <div className="border-b border-hairline py-4">
                    <dt className="text-xs font-medium text-muted">{copy.specCategories}</dt>
                    <dd className="mt-2 flex flex-wrap gap-x-2.5 gap-y-1 text-xs font-semibold text-cobalt">
                      {project.categories.map((category, index) => (
                        <span key={category} className="inline-flex items-center gap-2.5">
                          {index > 0 && (
                            <span className="size-1 rounded-full bg-cobalt/40" aria-hidden="true" />
                          )}
                          {FILTER_LABEL[category][lang]}
                        </span>
                      ))}
                    </dd>
                  </div>

                  <div className="border-b border-hairline py-4">
                    <dt className="text-xs font-medium text-muted">{copy.specStack}</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          dir="ltr"
                          className="border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] leading-5 text-ink"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>

                  {(project.metrics.score || project.metrics.load) && (
                    <div className="border-b border-hairline py-4">
                      <dt className="text-xs font-medium text-muted">{copy.specMetrics}</dt>
                      <dd className="mt-2.5 space-y-2">
                        {project.metrics.score && (
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs text-muted">{copy.specScore}</span>
                            <span
                              className="font-mono text-sm font-semibold text-emerald-ink"
                              dir="ltr"
                            >
                              {project.metrics.score}
                            </span>
                          </div>
                        )}
                        {project.metrics.load && (
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs text-muted">{copy.specLoad}</span>
                            <span className="font-mono text-sm font-semibold text-ink" dir="ltr">
                              {project.metrics.load}
                            </span>
                          </div>
                        )}
                      </dd>
                    </div>
                  )}
                </dl>

                <p className="mt-4 text-[11px] leading-5 text-muted">{copy.metricsNote}</p>

                <Link
                  href={localeHref(lang, "/projects")}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-cobalt underline-offset-4 transition-colors hover:text-cobalt-hover hover:underline"
                >
                  <BackArrow className="size-4 shrink-0" aria-hidden="true" />
                  {copy.backToAll}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Previous / Next project */}
      <nav
        aria-label={`${copy.prevLabel} / ${copy.nextLabel}`}
        className="on-dark grid border-t border-white/10 bg-obsidian text-white md:grid-cols-2"
      >
        <Link
          href={localeHref(lang, `/project/${prev.slug}`)}
          aria-label={`${copy.prevLabel}: ${prev.name}`}
          className="group flex items-center justify-between gap-4 border-b border-white/10 px-5 py-10 transition-colors duration-300 hover:bg-cobalt sm:px-8 md:border-b-0 md:border-e md:py-14 lg:px-12"
        >
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-cobalt">
            <BackArrow className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1 text-end">
            <p className="flex items-center justify-end gap-2.5 text-xs font-medium text-white/70">
              <span>{copy.prevLabel}</span>
              <span className="font-mono font-semibold text-white" dir="ltr">
                {prev.index}
              </span>
            </p>
            <p
              className={cn(
                "mt-2 text-2xl font-bold text-white md:text-3xl lg:text-4xl",
                lang === "en" && "tracking-[-0.03em]"
              )}
            >
              <span dir="ltr">{prev.name}</span>
            </p>
            <p className="mt-1.5 text-sm text-white/65">{prev.tagline[lang]}</p>
          </div>
        </Link>

        <Link
          href={localeHref(lang, `/project/${next.slug}`)}
          aria-label={`${copy.nextLabel}: ${next.name}`}
          className="group flex items-center justify-between gap-4 px-5 py-10 transition-colors duration-300 hover:bg-cobalt sm:px-8 md:py-14 lg:px-12"
        >
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2.5 text-xs font-medium text-white/70">
              <span className="font-mono font-semibold text-white" dir="ltr">
                {next.index}
              </span>
              <span>{copy.nextLabel}</span>
            </p>
            <p
              className={cn(
                "mt-2 text-2xl font-bold text-white md:text-3xl lg:text-4xl",
                lang === "en" && "tracking-[-0.03em]"
              )}
            >
              <span dir="ltr">{next.name}</span>
            </p>
            <p className="mt-1.5 text-sm text-white/65">{next.tagline[lang]}</p>
          </div>
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-cobalt">
            <Arrow
              className={cn("size-5 transition-transform duration-300", arrowNudge)}
              aria-hidden="true"
            />
          </span>
        </Link>
      </nav>

      <PageCta lang={lang} />
    </article>
  );
}
