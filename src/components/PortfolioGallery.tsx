"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Award, Clock } from "lucide-react";
import {
  HOME_PROJECTS,
  PROJECTS,
  PROJECT_FILTERS,
  projectImageUnoptimized,
  type Lang,
  type Localized,
  type Project,
  type ProjectCategory,
  type ProjectFilterId,
} from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, pad2 } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const COPY = {
  ar: {
    index: "01",
    eyebrow: "معرض الأعمال",
    homeTitle: "أعمال مختارة",
    homeDesc:
      "أربعة مشاريع مميزة من أصل سبعة — من متجر متعدد الأقسام إلى بوابة عقارية فاخرة، بدراسات حالة كاملة لكل مشروع.",
    viewAll: "استعرض المشاريع السبعة",
    caseStudy: "دراسة الحالة",
    featured: "مميز",
    filterLabel: "تصفية المشاريع حسب الفئة",
    archiveLabel: "أرشيف المشاريع",
    results: (count: string) => `${count} مشاريع معروضة`,
    empty: "لا توجد مشاريع في هذه الفئة.",
    homeMeta: "04 / 07 — المعروضة في الرئيسية",
    homeMetaPrefix: "04 / 07",
    homeMetaSuffix: "المعروضة في الرئيسية",
  },
  en: {
    index: "01",
    eyebrow: "Portfolio",
    homeTitle: "Selected Work",
    homeDesc:
      "Four featured builds out of seven — from a multi-section store to a luxury property portal, each with a full case study.",
    viewAll: "Explore all seven projects",
    caseStudy: "View case study",
    featured: "Featured",
    filterLabel: "Filter projects by category",
    archiveLabel: "Projects archive",
    results: (count: string) => `${count} projects shown`,
    empty: "No projects in this category.",
    homeMeta: "04 / 07 — shown on the homepage",
    homeMetaPrefix: "04 / 07",
    homeMetaSuffix: "shown on the homepage",
  },
} as const;

const FILTER_LABEL = Object.fromEntries(
  PROJECT_FILTERS.map((filter) => [filter.id, filter.label])
) as Record<ProjectFilterId, Localized>;

function CategoryLine({
  project,
  lang,
  featuredLabel,
}: {
  project: Project;
  lang: Lang;
  featuredLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-cobalt">
      {project.categories.map((category, index) => (
        <span key={category} className="inline-flex items-center gap-2.5">
          {index > 0 && <span className="size-1 rounded-full bg-cobalt/40" aria-hidden="true" />}
          {FILTER_LABEL[category][lang]}
        </span>
      ))}
      {project.featured && (
        <span className="font-medium text-muted">— {featuredLabel}</span>
      )}
    </div>
  );
}

function ProjectCard({ project, lang }: { project: Project; lang: Lang }) {
  const copy = COPY[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowShift = lang === "ar" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1";

  return (
    <article
      className={cn(
        "group relative flex h-full min-w-0 flex-col",
        "has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-cobalt"
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper">
        <Image
          src={project.image}
          alt={project.imageAlt[lang]}
          width={1200}
          height={750}
          unoptimized={projectImageUnoptimized(project.image)}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 768px) 620px, 100vw"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-3">
          <CategoryLine project={project} lang={lang} featuredLabel={copy.featured} />
          <span
            className="shrink-0 font-mono text-xs font-medium text-muted"
            dir="ltr"
            aria-hidden="true"
          >
            {project.index}
          </span>
        </div>

        <h3
          className={cn(
            "mt-2.5 text-2xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-cobalt md:text-[1.75rem]",
            lang === "en" && "tracking-[-0.02em]"
          )}
        >
          <Link
            href={localeHref(lang, `/project/${project.slug}`)}
            className="rounded-sm after:absolute after:inset-0 focus-visible:outline-none"
            dir="ltr"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-sm font-medium text-ink/75">{project.tagline[lang]}</p>
        <p className="mt-3 text-sm leading-7 text-muted">{project.summary[lang]}</p>

        {project.award && (
          <p className="mt-4 inline-flex items-start gap-2 border-s-2 border-cobalt ps-3 text-sm font-semibold leading-6 text-cobalt">
            <Award className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{project.award[lang]}</span>
          </p>
        )}

        <div className="mt-auto pt-6">
          <div className="flex items-center justify-between gap-3 border-t border-hairline pt-4">
            <div className="flex items-center gap-3 font-mono text-xs text-muted" dir="ltr">
              {project.metrics.score && (
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                  <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
                  {project.metrics.score}
                </span>
              )}
              {project.metrics.load && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden="true" />
                  {project.metrics.load}
                </span>
              )}
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt">
              {copy.caseStudy}
              <Arrow
                className={cn("size-4 shrink-0 transition-transform duration-300", arrowShift)}
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

const VALID_FILTERS = new Set<string>(PROJECT_FILTERS.map((option) => option.id));

export default function PortfolioGallery({ variant }: { variant: "home" | "archive" }) {
  const lang = useLang();
  const [filter, setFilter] = useState<ProjectFilterId>("all");

  // Sync archive filter with ?category= so filtered archive links can be shared.
  useEffect(() => {
    if (variant !== "archive") return;
    const param = new URLSearchParams(window.location.search).get("category");
    if (param && VALID_FILTERS.has(param)) {
      setFilter(param as ProjectFilterId);
    }
  }, [variant]);

  function selectFilter(next: ProjectFilterId) {
    setFilter(next);
    if (variant !== "archive") return;
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", next);
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }

  const visible = useMemo(
    () =>
      filter === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.categories.includes(filter as ProjectCategory)),
    [filter]
  );

  const copy = COPY[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";

  if (variant === "home") {
    const [first, ...rest] = HOME_PROJECTS;

    return (
      <section id="work" className="section-pad border-b border-hairline">
        <div className="shell">
          <header>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="size-2.5 shrink-0 bg-cobalt" aria-hidden="true" />
                {copy.eyebrow}
              </p>
              <p className="text-xs text-muted">
                <bdi dir="ltr" className="font-mono">
                  {copy.homeMetaPrefix}
                </bdi>{" "}
                — {copy.homeMetaSuffix}
              </p>
            </div>
            <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
              <h2
                className={cn(
                  "text-4xl font-bold leading-[1.08] text-ink sm:text-5xl lg:col-span-7 lg:text-[4rem]",
                  lang === "en" && "tracking-[-0.04em]"
                )}
              >
                {copy.homeTitle}
              </h2>
              <p className="max-w-md text-base leading-8 text-muted lg:col-span-5 lg:justify-self-end">
                {copy.homeDesc}
              </p>
            </div>
          </header>

          {/* Featured cover with an overlapping paper info panel */}
          <article
            className={cn(
              "group relative mt-10 grid lg:mt-14 lg:grid-cols-12 lg:items-end",
              "has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-cobalt"
            )}
          >
            <figure className="relative aspect-[16/10] w-full overflow-hidden bg-paper lg:col-span-11 lg:col-start-1 lg:row-start-1 lg:aspect-[16/9]">
              <Image
                src={first.image}
                alt={first.imageAlt[lang]}
                width={1200}
                height={750}
                unoptimized={projectImageUnoptimized(first.image)}
                loading="lazy"
                decoding="async"
                sizes="(min-width: 1024px) 1060px, 100vw"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </figure>

            <div className="border-t-2 border-ink bg-canvas pt-5 lg:z-10 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mb-10 lg:border-s-2 lg:border-t-0 lg:border-cobalt lg:p-8 lg:ps-9">
              <CategoryLine project={first} lang={lang} featuredLabel={copy.featured} />

              <h3
                className={cn(
                  "mt-3 text-3xl font-bold leading-[1.05] text-ink transition-colors duration-300 group-hover:text-cobalt sm:text-4xl xl:text-5xl",
                  lang === "en" && "tracking-[-0.035em]"
                )}
              >
                <Link
                  href={localeHref(lang, `/project/${first.slug}`)}
                  className="rounded-sm after:absolute after:inset-0 focus-visible:outline-none"
                  dir="ltr"
                >
                  {first.name}
                </Link>
              </h3>
              <p className="mt-2 text-base font-semibold text-ink/80">{first.tagline[lang]}</p>
              <p className="mt-3 max-w-md text-sm leading-7 text-muted">{first.summary[lang]}</p>

              {first.award && (
                <p className="mt-4 inline-flex items-start gap-2 border-s-2 border-cobalt ps-3 text-sm font-semibold leading-6 text-cobalt">
                  <Award className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{first.award[lang]}</span>
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                <div className="flex items-center gap-3 font-mono text-xs text-muted" dir="ltr">
                  {first.metrics.score && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                      <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
                      {first.metrics.score}
                    </span>
                  )}
                  {first.metrics.load && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {first.metrics.load}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt">
                  {copy.caseStudy}
                  <Arrow
                    className={cn(
                      "size-4 shrink-0 transition-transform duration-300",
                      lang === "ar" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
                    )}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </article>

          {/* Editorial index rows */}
          <div className="mt-10 border-t border-hairline-strong md:mt-14">
            {rest.map((project) => (
              <article
                key={project.slug}
                className={cn(
                  "group relative grid grid-cols-12 items-center gap-4 border-b border-hairline py-5 md:gap-6 md:py-6",
                  "has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-cobalt"
                )}
              >
                <span
                  className="col-span-2 font-mono text-xs font-medium text-muted transition-colors group-hover:text-cobalt md:col-span-1"
                  dir="ltr"
                >
                  {project.index}
                </span>

                <div className="col-span-3 md:col-span-2">
                  <div className="relative aspect-[4/3] overflow-hidden bg-paper">
                    <Image
                      src={project.image}
                      alt={project.imageAlt[lang]}
                      width={1200}
                      height={750}
                      unoptimized={projectImageUnoptimized(project.image)}
                      loading="lazy"
                      decoding="async"
                      sizes="(min-width: 768px) 220px, 26vw"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="col-span-7 min-w-0 md:col-span-5">
                  <h3
                    className={cn(
                      "text-xl font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-cobalt md:text-[1.75rem]",
                      lang === "en" && "tracking-[-0.02em]"
                    )}
                  >
                    <Link
                      href={localeHref(lang, `/project/${project.slug}`)}
                      className="rounded-sm after:absolute after:inset-0 focus-visible:outline-none"
                      dir="ltr"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-muted">{project.tagline[lang]}</p>
                  <p className="mt-1.5 text-xs font-semibold text-cobalt">
                    {project.categories.map((category) => FILTER_LABEL[category][lang]).join(" · ")}
                  </p>
                  {(project.metrics.score || project.metrics.load) && (
                    <div
                      className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-muted md:hidden"
                      dir="ltr"
                    >
                      {project.metrics.score && (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                          <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
                          {project.metrics.score}
                        </span>
                      )}
                      {project.metrics.load && (
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="size-3" aria-hidden="true" />
                          {project.metrics.load}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div
                  className="col-span-2 hidden flex-col gap-1.5 font-mono text-xs text-muted md:flex"
                  dir="ltr"
                >
                  {project.metrics.score && (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
                      <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
                      {project.metrics.score}
                    </span>
                  )}
                  {project.metrics.load && (
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden="true" />
                      {project.metrics.load}
                    </span>
                  )}
                </div>

                <span className="col-span-2 hidden items-center justify-end gap-1.5 text-sm font-semibold text-cobalt md:inline-flex">
                  {copy.caseStudy}
                  <Arrow
                    className={cn("size-4 shrink-0 transition-transform duration-300", arrowNudge)}
                    aria-hidden="true"
                  />
                </span>
              </article>
            ))}
          </div>

          <Link
            href={localeHref(lang, "/projects")}
            className="group mt-10 flex items-center justify-between gap-4 border-y-2 border-ink py-5 md:mt-12 md:py-6"
          >
            <span
              className={cn(
                "text-2xl font-bold text-ink transition-colors group-hover:text-cobalt md:text-4xl",
                lang === "en" && "tracking-[-0.03em]"
              )}
            >
              {copy.viewAll}
            </span>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-white transition-colors group-hover:bg-cobalt md:size-12">
              <Arrow
                className={cn("size-5 transition-transform duration-300", arrowNudge)}
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section aria-label={copy.archiveLabel} className="pb-24 pt-4 md:pb-32 md:pt-6">
      <div className="shell">
        <div className="flex flex-col gap-5 border-b border-hairline-strong pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-1.5">
            {PROJECT_FILTERS.map((option) => {
              const active = filter === option.id;
              const count =
                option.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((project) =>
                      project.categories.includes(option.id as ProjectCategory)
                    ).length;

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectFilter(option.id)}
                  className={cn(
                    "relative inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors",
                    active
                      ? "border-ink text-white"
                      : "border-hairline-strong text-muted hover:border-ink hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{option.label[lang]}</span>
                  <span
                    className={cn(
                      "relative z-10 font-mono text-[11px]",
                      active ? "text-white/65" : "text-muted/70"
                    )}
                    dir="ltr"
                  >
                    {pad2(count)}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-muted" aria-live="polite">
            {copy.results(pad2(visible.length))}
          </p>
        </div>

        <motion.div
          layout
          className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-14 lg:gap-x-10 lg:gap-y-20"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="h-full min-w-0"
              >
                <ProjectCard project={project} lang={lang} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-10 border border-dashed border-hairline-strong bg-surface p-8 text-center text-sm text-muted">
            {copy.empty}
          </p>
        )}
      </div>
    </section>
  );
}
