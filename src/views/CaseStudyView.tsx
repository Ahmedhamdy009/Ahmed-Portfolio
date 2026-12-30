import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  Gauge,
  Lock,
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
    featured: "مميز",
    liveCta: "زيارة الموقع الحي",
    briefCta: "أريد مشروعاً مشابهاً",
    verdictLabel: "الأداء المعروض",
    scoreLabel: "النتيجة",
    loadLabel: "زمن التحميل",
    challengeTitle: "التحدي",
    challengeMeta: "01 / CHALLENGE",
    solutionTitle: "الحل التقني",
    solutionMeta: "02 / SOLUTION",
    strengthsTitle: "أبرز ما يميز المشروع",
    strengthsMeta: "03 / HIGHLIGHTS",
    specTitle: "بطاقة المشروع",
    specMeta: "SPEC SHEET",
    specCategories: "التصنيفات",
    specStack: "التقنيات المستخدمة",
    specMetrics: "أرقام الأداء المعروضة",
    specScore: "النتيجة",
    specLoad: "التحميل",
    placeholderNote: "صورة تخطيطية مؤقتة — تُستبدل بلقطة الشاشة الأصلية عند توفرها.",
    prevLabel: "المشروع السابق",
    nextLabel: "المشروع التالي",
    backToAll: "كل المشاريع",
    metricsNote: "الأرقام كما وردت في بيانات المشروع.",
  },
  en: {
    home: "Home",
    projects: "Projects",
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
    placeholderNote: "Temporary schematic preview — to be replaced with the real screenshot when available.",
    prevLabel: "Previous project",
    nextLabel: "Next project",
    backToAll: "All projects",
    metricsNote: "Figures as recorded in the project data.",
  },
} as const;

const FILTER_LABEL = Object.fromEntries(
  PROJECT_FILTERS.map((filter) => [filter.id, filter.label])
) as Record<ProjectFilterId, Localized>;

function getDomain(liveUrl?: string, slug?: string) {
  if (!liveUrl) return `${slug ?? "project"}.preview`;
  try {
    return new URL(liveUrl).hostname.replace(/^www\./, "");
  } catch {
    return `${slug ?? "project"}.preview`;
  }
}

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
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dark Architectural Hero */}
      <header className="on-dark bg-arch-dark bg-fine-noise relative overflow-hidden border-b border-white/10 text-white">
        <div className="shell relative pb-12 pt-10 md:pb-16 md:pt-14">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.projects, href: localeHref(lang, "/projects") },
              { label: project.name },
            ]}
          />

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                {project.categories.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-cobalt-sky/30 bg-cobalt/20 px-3 py-1 text-xs font-bold text-cobalt-soft"
                  >
                    {FILTER_LABEL[category][lang]}
                  </span>
                ))}
                {project.featured && (
                  <span className="rounded-full border border-white/20 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white">
                    {copy.featured}
                  </span>
                )}
                <span dir="ltr" className="font-mono text-xs text-white/60">
                  {project.index} / {pad2(PROJECTS.length)}
                </span>
                <CopyLinkButton
                  lang={lang}
                  url={absoluteUrl(pagePath)}
                  className="border-white/20 bg-white/[0.06] text-white/90 hover:border-cobalt-sky hover:text-white"
                />
              </div>

              <h1 dir="ltr" className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
                {project.name}
              </h1>
              <p className="text-lg font-bold text-cobalt-soft sm:text-2xl">
                {project.tagline[lang]}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
                {project.summary[lang]}
              </p>

              {project.award && (
                <p className="inline-flex items-center gap-2 rounded-xl border border-cobalt/40 bg-cobalt/15 px-3.5 py-2 text-sm font-bold text-cobalt-soft">
                  <Award className="size-4 shrink-0" aria-hidden="true" />
                  <span>{project.award[lang]}</span>
                </p>
              )}
            </div>

            {/* Performance & Action Card */}
            <div className="rounded-2xl border border-white/12 bg-carbon/90 p-6 shadow-2xl backdrop-blur-md lg:col-span-4">
              <p className="text-xs font-bold text-white/60">{copy.verdictLabel}</p>
              {(project.metrics.score || project.metrics.load) && (
                <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                  {project.metrics.score && (
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs text-white/60">
                        <Gauge className="size-3.5 text-emerald-400" aria-hidden="true" />
                        {copy.scoreLabel}
                      </dt>
                      <dd dir="ltr" className="mt-1 font-mono text-3xl font-black text-emerald-400">
                        {project.metrics.score}
                      </dd>
                    </div>
                  )}
                  {project.metrics.load && (
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs text-white/60">
                        <Clock className="size-3.5 text-cobalt-sky" aria-hidden="true" />
                        {copy.loadLabel}
                      </dt>
                      <dd dir="ltr" className="mt-1 font-mono text-3xl font-black text-white">
                        {project.metrics.load}
                      </dd>
                    </div>
                  )}
                </dl>
              )}
              <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-cobalt px-5 text-sm font-extrabold text-white transition-colors hover:bg-cobalt-deep"
                  >
                    {copy.liveCta}
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                )}
                <Link
                  href={briefHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.05] px-5 text-sm font-bold text-white transition-colors hover:border-white"
                >
                  {copy.briefCta}
                  <ForwardArrow className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Browser-Framed Hero Screenshot */}
          <figure className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-carbon shadow-[0_32px_90px_-25px_rgba(0,0,0,0.95)]">
            <div className="flex h-10 items-center justify-between gap-3 border-b border-white/10 bg-[#121826] px-4">
              <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-cobalt-sky" />
                <span className="size-2.5 rounded-full bg-white/25" />
                <span className="size-2.5 rounded-full bg-white/15" />
              </div>
              <div
                dir="ltr"
                className="flex max-w-[300px] flex-1 items-center justify-center gap-1.5 truncate rounded-lg bg-black/50 px-3 py-1 font-mono text-[11px] text-white/85"
              >
                <Lock className="size-3 shrink-0 text-emerald-400" aria-hidden="true" />
                <span className="truncate">{getDomain(project.liveUrl, project.slug)}</span>
              </div>
              <span dir="ltr" className="font-mono text-[11px] text-white/55">
                {project.index}
              </span>
            </div>
            <Image
              src={project.image}
              alt={project.imageAlt[lang]}
              width={1200}
              height={750}
              priority
              unoptimized={isPlaceholder}
              sizes="(min-width: 1280px) 1200px, 95vw"
              className="aspect-[16/10] w-full bg-[#0a0f1c] object-cover object-top"
            />
            {isPlaceholder && (
              <figcaption className="border-t border-white/10 bg-carbon px-4 py-2.5 text-xs text-white/70">
                {copy.placeholderNote}
              </figcaption>
            )}
          </figure>
        </div>
      </header>

      {/* Body */}
      <div className="bg-canvas py-14 md:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl border border-hairline-strong bg-white p-6 sm:p-8">
              <p dir="ltr" className="font-mono text-xs font-bold text-cobalt">
                {copy.challengeMeta}
              </p>
              <h2 className="mt-2 text-2xl font-black text-ink sm:text-3xl">{copy.challengeTitle}</h2>
              <p className="mt-4 text-base leading-9 text-muted">{project.challenge[lang]}</p>
            </section>

            <section className="rounded-2xl border border-hairline-strong bg-white p-6 sm:p-8">
              <p dir="ltr" className="font-mono text-xs font-bold text-cobalt">
                {copy.solutionMeta}
              </p>
              <h2 className="mt-2 text-2xl font-black text-ink sm:text-3xl">{copy.solutionTitle}</h2>
              <p className="mt-4 text-base leading-9 text-muted">{project.solution[lang]}</p>
            </section>

            <section className="rounded-2xl border border-hairline-strong bg-white p-6 sm:p-8">
              <p dir="ltr" className="font-mono text-xs font-bold text-cobalt">
                {copy.strengthsMeta}
              </p>
              <h2 className="mt-2 text-2xl font-black text-ink sm:text-3xl">{copy.strengthsTitle}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.strengths.map((strength) => (
                  <li
                    key={strength.en}
                    className="flex items-start gap-2.5 rounded-xl border border-hairline bg-canvas p-4 text-sm font-semibold text-ink"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cobalt" aria-hidden="true" />
                    <span>{strength[lang]}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Spec Sheet */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-hairline-strong bg-white p-6 shadow-sm lg:sticky lg:top-32">
              <div className="flex items-center justify-between gap-3 border-b border-hairline pb-4">
                <h2 className="text-base font-black text-ink">{copy.specTitle}</h2>
                <span dir="ltr" className="font-mono text-[10px] font-bold text-muted">
                  {copy.specMeta}
                </span>
              </div>

              <dl className="divide-y divide-hairline text-sm">
                <div className="py-4">
                  <dt className="text-xs font-bold text-muted">{copy.specCategories}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-md bg-cobalt-tint/70 px-2.5 py-0.5 text-xs font-bold text-cobalt-deep"
                      >
                        {FILTER_LABEL[cat][lang]}
                      </span>
                    ))}
                  </dd>
                </div>

                <div className="py-4">
                  <dt className="text-xs font-bold text-muted">{copy.specStack}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        dir="ltr"
                        className="rounded-md border border-hairline-strong bg-canvas px-2.5 py-1 font-mono text-[11px] font-semibold text-ink"
                      >
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>

                {(project.metrics.score || project.metrics.load) && (
                  <div className="py-4">
                    <dt className="text-xs font-bold text-muted">{copy.specMetrics}</dt>
                    <dd className="mt-2.5 space-y-2">
                      {project.metrics.score && (
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted">{copy.specScore}</span>
                          <span dir="ltr" className="font-mono text-sm font-black text-emerald-ink">
                            {project.metrics.score}
                          </span>
                        </div>
                      )}
                      {project.metrics.load && (
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted">{copy.specLoad}</span>
                          <span dir="ltr" className="font-mono text-sm font-black text-ink">
                            {project.metrics.load}
                          </span>
                        </div>
                      )}
                    </dd>
                  </div>
                )}
              </dl>

              <p className="mt-3 text-[11px] leading-5 text-muted">{copy.metricsNote}</p>

              <Link
                href={localeHref(lang, "/projects")}
                className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-cobalt hover:text-ink"
              >
                <BackArrow className="size-4 shrink-0" aria-hidden="true" />
                {copy.backToAll}
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Previous / Next Project Bar */}
      <nav
        aria-label={`${copy.prevLabel} / ${copy.nextLabel}`}
        className="on-dark grid border-t border-white/10 bg-obsidian text-white md:grid-cols-2"
      >
        <Link
          href={localeHref(lang, `/project/${prev.slug}`)}
          aria-label={`${copy.prevLabel}: ${prev.name}`}
          className="group flex items-center justify-between gap-4 border-b border-white/10 px-5 py-10 transition-colors hover:bg-cobalt sm:px-8 md:border-b-0 md:border-e md:py-14 lg:px-12"
        >
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-cobalt">
            <BackArrow className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1 text-end">
            <p className="flex items-center justify-end gap-2 text-xs font-semibold text-white/70">
              <span>{copy.prevLabel}</span>
              <span dir="ltr" className="font-mono font-bold text-white">
                {prev.index}
              </span>
            </p>
            <p dir="ltr" className="mt-1.5 text-2xl font-black text-white lg:text-3xl">
              {prev.name}
            </p>
            <p className="mt-1 text-sm text-white/70">{prev.tagline[lang]}</p>
          </div>
        </Link>

        <Link
          href={localeHref(lang, `/project/${next.slug}`)}
          aria-label={`${copy.nextLabel}: ${next.name}`}
          className="group flex items-center justify-between gap-4 px-5 py-10 transition-colors hover:bg-cobalt sm:px-8 md:py-14 lg:px-12"
        >
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-xs font-semibold text-white/70">
              <span dir="ltr" className="font-mono font-bold text-white">
                {next.index}
              </span>
              <span>{copy.nextLabel}</span>
            </p>
            <p dir="ltr" className="mt-1.5 text-2xl font-black text-white lg:text-3xl">
              {next.name}
            </p>
            <p className="mt-1 text-sm text-white/70">{next.tagline[lang]}</p>
          </div>
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-cobalt">
            <ForwardArrow className="size-5" aria-hidden="true" />
          </span>
        </Link>
      </nav>

      <PageCta lang={lang} />
    </article>
  );
}
