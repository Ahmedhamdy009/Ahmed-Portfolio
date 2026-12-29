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
  next,
  lang,
}: {
  project: Project;
  next: Project;
  lang: Lang;
}) {
  const copy = COPY[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";
  const isPlaceholder = projectImageUnoptimized(project.image);
  const pagePath = localeHref(lang, `/project/${project.slug}`);
  const hasBothMetrics = Boolean(project.metrics.score && project.metrics.load);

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
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.categories.map((category) => (
                  <span
                    key={category}
                    className="rounded bg-cobalt-tint px-2.5 py-1 text-xs font-medium leading-5 text-cobalt"
                  >
                    {FILTER_LABEL[category][lang]}
                  </span>
                ))}
                {project.featured && (
                  <span className="rounded border border-hairline-strong px-2.5 py-1 text-xs font-medium leading-5 text-ink">
                    {copy.featured}
                  </span>
                )}
              </div>

              <p className="mt-5 font-mono text-xs font-medium tracking-[0.14em] text-cobalt" dir="ltr">
                PROJECT {project.index} / {pad2(PROJECTS.length)}
              </p>

              <h1
                className={cn(
                  "mt-2 text-4xl font-bold text-ink sm:text-5xl lg:text-6xl",
                  lang === "en" ? "leading-[1.02] tracking-[-0.035em]" : "leading-[1.2]"
                )}
              >
                <span dir="ltr">{project.name}</span>
              </h1>
              <p className="mt-3 text-lg font-semibold text-ink md:text-2xl">{project.tagline[lang]}</p>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted md:text-lg md:leading-9">
                {project.summary[lang]}
              </p>

              {project.award && (
                <p className="mt-5 inline-flex items-center gap-2 rounded-md bg-cobalt-tint px-3 py-2 text-sm font-semibold leading-6 text-cobalt">
                  <Award className="size-4 shrink-0" aria-hidden="true" />
                  <span>{project.award[lang]}</span>
                </p>
              )}
            </div>

            {/* Summary spec card */}
            <div className="lg:col-span-4 lg:justify-self-end lg:w-full">
              <div className="rounded-lg border border-hairline bg-surface p-5">
                <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-muted" dir="ltr">
                  {copy.specMeta}
                </p>

                {(project.metrics.score || project.metrics.load) && (
                  <div
                    className={cn(
                      "mt-4 grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline",
                      hasBothMetrics ? "grid-cols-2" : "grid-cols-1"
                    )}
                  >
                    {project.metrics.score && (
                      <div className="bg-surface p-4">
                        <span className="flex items-center gap-1.5 text-xs text-muted">
                          <Gauge className="size-3.5" aria-hidden="true" />
                          {copy.scoreLabel}
                        </span>
                        <p className="mt-2 font-mono text-2xl font-semibold leading-none text-emerald" dir="ltr">
                          {project.metrics.score}
                        </p>
                      </div>
                    )}
                    {project.metrics.load && (
                      <div className="bg-surface p-4">
                        <span className="flex items-center gap-1.5 text-xs text-muted">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {copy.loadLabel}
                        </span>
                        <p className="mt-2 font-mono text-2xl font-semibold leading-none text-ink" dir="ltr">
                          {project.metrics.load}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="mt-5 flex flex-col gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-cobalt px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
                    >
                      {copy.liveCta}
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={localeHref(lang, "/#brief")}
                    className="group inline-flex h-11 items-center justify-center gap-2 rounded-md border border-hairline-strong bg-canvas px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {copy.briefCta}
                    <Arrow
                      className={cn("size-4 shrink-0 transition-transform duration-300", arrowNudge)}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Hero image */}
          <figure className="mt-10 lg:mt-12">
            <div className="overflow-hidden rounded-lg border border-hairline bg-surface p-3">
              <div className="flex h-9 items-center gap-2 px-1" dir="ltr">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-ink/15" />
                  <span className="size-2.5 rounded-full bg-ink/10" />
                  <span className="size-2.5 rounded-full bg-ink/10" />
                </span>
                <span className="mx-auto truncate rounded bg-canvas px-3 py-1 font-mono text-[11px] text-muted">
                  /project/{project.slug}
                </span>
                <span className="w-8" aria-hidden="true" />
              </div>
              <div className="relative mt-2 overflow-hidden rounded-md border border-hairline bg-canvas">
                <Image
                  src={project.image}
                  alt={project.imageAlt[lang]}
                  width={1200}
                  height={750}
                  priority
                  unoptimized={isPlaceholder}
                  sizes="(min-width: 1280px) 1160px, 92vw"
                  className="aspect-[16/10] h-auto w-full object-cover"
                />
              </div>
            </div>
            {isPlaceholder && (
              <figcaption className="mt-3 text-xs leading-6 text-muted">{copy.placeholderNote}</figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* Body */}
      <div className="shell py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-10 lg:col-span-8">
            <section className="border-t border-hairline-strong pt-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-cobalt" dir="ltr">
                {copy.challengeMeta}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink md:text-[1.9rem]">{copy.challengeTitle}</h2>
              <p className="mt-4 max-w-2xl text-base leading-9 text-muted md:text-[17px] md:leading-10">
                {project.challenge[lang]}
              </p>
            </section>

            <section className="border-t border-hairline-strong pt-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-cobalt" dir="ltr">
                {copy.solutionMeta}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink md:text-[1.9rem]">{copy.solutionTitle}</h2>
              <p className="mt-4 max-w-2xl text-base leading-9 text-muted md:text-[17px] md:leading-10">
                {project.solution[lang]}
              </p>
            </section>

            <section className="border-t border-hairline-strong pt-6">
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-cobalt" dir="ltr">
                {copy.strengthsMeta}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-ink md:text-[1.9rem]">{copy.strengthsTitle}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.strengths.map((strength) => (
                  <li
                    key={strength.en}
                    className="flex items-start gap-3 rounded-md border border-hairline bg-surface p-4 text-sm leading-7 text-ink"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded bg-cobalt-tint text-cobalt">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{strength[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar spec sheet */}
          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="rounded-lg border border-hairline bg-surface p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base font-bold text-ink">{copy.specTitle}</h2>
                  <span className="font-mono text-[11px] text-muted" dir="ltr">
                    {copy.specMeta}
                  </span>
                </div>

                <dl className="mt-5 border-t border-hairline text-sm">
                  <div className="border-b border-hairline py-4">
                    <dt className="text-xs font-medium text-muted">{copy.specCategories}</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.categories.map((category) => (
                        <span
                          key={category}
                          className="rounded bg-cobalt-tint px-2 py-0.5 text-xs font-medium leading-5 text-cobalt"
                        >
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
                          className="rounded border border-hairline bg-canvas px-2 py-0.5 font-mono text-[11px] leading-5 text-ink"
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
                            <span className="font-mono text-sm font-semibold text-emerald" dir="ltr">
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
              </div>

              <Link
                href={localeHref(lang, "/projects")}
                className="inline-flex items-center gap-2 px-1 text-sm font-medium text-cobalt underline-offset-4 transition-colors hover:text-cobalt-hover hover:underline"
              >
                <Arrow className="size-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                {copy.backToAll}
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Next project */}
      <Link
        href={localeHref(lang, `/project/${next.slug}`)}
        aria-label={`${copy.nextLabel}: ${next.name}`}
        className="group block border-t border-hairline bg-canvas transition-colors hover:bg-surface"
      >
        <div className="shell flex flex-wrap items-center justify-between gap-6 py-10 md:py-14">
          <div>
            <p className="flex items-center gap-3 text-xs font-medium text-muted">
              <span className="font-mono font-semibold text-cobalt" dir="ltr">
                {next.index}
              </span>
              {copy.nextLabel}
            </p>
            <p
              className={cn(
                "mt-2 text-2xl font-bold text-ink md:text-4xl",
                lang === "en" && "tracking-[-0.025em]"
              )}
            >
              <span dir="ltr">{next.name}</span>
            </p>
            <p className="mt-2 text-sm text-muted md:text-base">{next.tagline[lang]}</p>
          </div>
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-hairline-strong bg-surface text-cobalt transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
            <Arrow
              className={cn("size-5 transition-transform duration-300", arrowNudge)}
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>

      <PageCta lang={lang} />
    </article>
  );
}
