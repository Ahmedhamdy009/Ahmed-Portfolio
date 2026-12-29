"use client";

import { useMemo, useState } from "react";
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
  },
} as const;

const FILTER_LABEL = Object.fromEntries(
  PROJECT_FILTERS.map((filter) => [filter.id, filter.label])
) as Record<ProjectFilterId, Localized>;

function ProjectCard({
  project,
  lang,
  wide = false,
}: {
  project: Project;
  lang: Lang;
  wide?: boolean;
}) {
  const copy = COPY[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowShift = lang === "ar" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1";

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg border border-hairline bg-surface p-3 transition-colors duration-300 hover:border-hairline-strong",
        "has-[a:focus-visible]:outline has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-cobalt"
      )}
    >
      <div className={cn(wide && "lg:grid lg:flex-1 lg:grid-cols-12 lg:items-stretch")}>
        {/* Device / browser frame */}
        <div
          className={cn(
            "overflow-hidden rounded-md border border-hairline bg-canvas",
            wide && "lg:relative lg:col-span-7 lg:min-h-[400px]"
          )}
        >
          <div
            className="flex h-8 items-center gap-2 border-b border-hairline bg-surface px-3"
            dir="ltr"
          >
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-ink/15" />
              <span className="size-2 rounded-full bg-ink/10" />
              <span className="size-2 rounded-full bg-ink/10" />
            </span>
            <span className="mx-auto truncate font-mono text-[10px] tracking-wide text-muted">
              /{project.slug}
            </span>
            <span className="w-6" aria-hidden="true" />
          </div>

          <div
            className={cn(
              "relative aspect-[16/10] overflow-hidden",
              wide && "lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-8 lg:aspect-auto"
            )}
          >
            <Image
              src={project.image}
              alt={project.imageAlt[lang]}
              width={1200}
              height={750}
              unoptimized={projectImageUnoptimized(project.image)}
              loading="lazy"
              decoding="async"
              sizes={
                wide
                  ? "(min-width: 1024px) 700px, 100vw"
                  : "(min-width: 1280px) 380px, (min-width: 768px) 50vw, 100vw"
              }
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <span
              className="absolute start-3 top-3 inline-flex items-center rounded bg-obsidian px-2 py-1 font-mono text-[11px] font-medium leading-none text-white"
              dir="ltr"
            >
              {project.index}
            </span>
            {project.metrics.score && (
              <span
                className="absolute end-3 top-3 inline-flex items-center gap-1.5 rounded bg-surface px-2 py-1 font-mono text-[11px] font-semibold leading-none text-ink"
                dir="ltr"
              >
                <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
                {project.metrics.score}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div
          className={cn(
            "flex flex-1 flex-col px-1.5 pb-1.5 pt-5 sm:px-2.5 sm:pb-2.5",
            wide && "lg:col-span-5 lg:justify-between lg:py-4 lg:pe-4 lg:ps-8"
          )}
        >
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              {project.categories.map((category) => (
                <span
                  key={category}
                  className="rounded bg-cobalt-tint px-2 py-0.5 text-[11px] font-medium leading-5 text-cobalt"
                >
                  {FILTER_LABEL[category][lang]}
                </span>
              ))}
              {project.featured && (
                <span className="rounded border border-hairline px-2 py-0.5 text-[11px] font-medium leading-5 text-ink">
                  {copy.featured}
                </span>
              )}
            </div>

            <h3
              className={cn(
                "mt-3 font-bold text-ink",
                wide ? "text-2xl md:text-[1.9rem]" : "text-xl md:text-[1.35rem]"
              )}
            >
              <Link
                href={localeHref(lang, `/project/${project.slug}`)}
                className="rounded-sm focus-visible:outline-none"
                dir="ltr"
              >
                {project.name}
              </Link>
            </h3>

            <p className="mt-1.5 text-sm font-medium text-muted">{project.tagline[lang]}</p>
            <p
              className={cn(
                "mt-3 text-sm leading-7 text-muted",
                wide ? "max-w-md" : "line-clamp-2"
              )}
            >
              {project.summary[lang]}
            </p>

            {project.award && (
              <p className="mt-4 inline-flex items-center gap-1.5 rounded bg-cobalt-tint px-2.5 py-1 text-xs font-semibold leading-5 text-cobalt">
                <Award className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{project.award[lang]}</span>
              </p>
            )}
          </div>

          <div
            className={cn(
              "mt-5 flex items-center justify-between gap-3 border-t border-hairline pt-4",
              wide && "lg:mt-8"
            )}
          >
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

export default function PortfolioGallery({ variant }: { variant: "home" | "archive" }) {
  const lang = useLang();
  const [filter, setFilter] = useState<ProjectFilterId>("all");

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
          <header className="border-t border-hairline-strong pt-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-cobalt" dir="ltr">
                {copy.index}
              </span>
              <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
              <span className="text-xs font-medium text-muted">{copy.eyebrow}</span>
            </div>
            <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2
                className={cn(
                  "text-3xl font-bold leading-[1.15] text-ink md:text-[2.75rem] md:leading-[1.1]",
                  lang === "en" && "tracking-[-0.025em]"
                )}
              >
                {copy.homeTitle}
              </h2>
              <p className="max-w-md text-sm leading-7 text-muted md:text-base md:leading-8">
                {copy.homeDesc}
              </p>
            </div>
          </header>

          <div className="mt-10 space-y-5 lg:mt-12 lg:space-y-6">
            <ProjectCard project={first} lang={lang} wide />
            <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
              {rest.map((project) => (
                <ProjectCard key={project.slug} project={project} lang={lang} />
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
            <span className="font-mono text-xs text-muted" dir="ltr">
              04 / 07
            </span>
            <Link
              href={localeHref(lang, "/projects")}
              className="group inline-flex h-11 items-center gap-2 rounded-md border border-hairline-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              {copy.viewAll}
              <Arrow
                className={cn("size-4 shrink-0 transition-transform duration-300", arrowNudge)}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-label={copy.archiveLabel} className="pb-24 pt-8 md:pb-32 md:pt-10">
      <div className="shell">
        <div className="flex flex-col gap-5 border-b border-hairline pb-6 lg:flex-row lg:items-center lg:justify-between">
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
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    "relative inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors",
                    active ? "text-white" : "text-muted hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 rounded-full bg-obsidian"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{option.label[lang]}</span>
                  <span
                    className={cn(
                      "relative z-10 font-mono text-[11px]",
                      active ? "text-white/60" : "text-muted/70"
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
          className="mt-8 grid gap-5 md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6"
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
                className="h-full"
              >
                <ProjectCard project={project} lang={lang} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-10 rounded-lg border border-dashed border-hairline-strong bg-surface p-8 text-center text-sm text-muted">
            {copy.empty}
          </p>
        )}
      </div>
    </section>
  );
}
