"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Clock,
  ExternalLink,
  LayoutGrid,
  List,
  Lock,
  Maximize2,
  X,
} from "lucide-react";
import {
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

const COPY = {
  ar: {
    eyebrow: "سابقة الأعمال ودراسات الحالة",
    homeTitle: "أعمال مبنية للأداء والسرعة وتجربة المستخدم",
    homeDesc:
      "استعرض سبعة مشاريع متكاملة بين متاجر WooCommerce وبوابات عقارية ومنصات مطاعم — مع معاينة سريعة ودراسة حالة كاملة لكل مشروع.",
    spotlightTag: "مشروع مميز",
    caseStudy: "دراسة الحالة",
    liveSite: "الموقع الحي",
    preview: "معاينة سريعة",
    viewArchive: "فتح أرشيف المشاريع الكامل",
    filterLabel: "تصفية المشاريع حسب الفئة",
    viewGrid: "شبكة",
    viewIndex: "فهرس",
    results: (count: string) => `${count} مشاريع معروضة`,
    empty: "لا توجد مشاريع في هذه الفئة.",
    close: "إغلاق المعاينة",
    prev: "المشروع السابق",
    next: "المشروع التالي",
    placeholderBadge: "معاينة تخطيطية",
    previewTitle: "معاينة المشروع",
  },
  en: {
    eyebrow: "Selected portfolio & case studies",
    homeTitle: "Work engineered for speed, clarity & conversion",
    homeDesc:
      "Explore seven projects across WooCommerce stores, luxury real-estate portals, and restaurant platforms — each with quick preview and a full case study.",
    spotlightTag: "Featured build",
    caseStudy: "Case study",
    liveSite: "Live site",
    preview: "Quick preview",
    viewArchive: "Open full projects archive",
    filterLabel: "Filter projects by category",
    viewGrid: "Grid",
    viewIndex: "Index",
    results: (count: string) => `${count} projects shown`,
    empty: "No projects in this category.",
    close: "Close preview",
    prev: "Previous project",
    next: "Next project",
    placeholderBadge: "Schematic",
    previewTitle: "Project preview",
  },
} as const;

const FILTER_LABEL = Object.fromEntries(
  PROJECT_FILTERS.map((filter) => [filter.id, filter.label])
) as Record<ProjectFilterId, Localized>;

const VALID_FILTERS = new Set<string>(PROJECT_FILTERS.map((option) => option.id));

function getDomain(liveUrl?: string, slug?: string) {
  if (!liveUrl) return `${slug ?? "project"}.preview`;
  try {
    return new URL(liveUrl).hostname.replace(/^www\./, "");
  } catch {
    return `${slug ?? "project"}.preview`;
  }
}

function BrowserProjectCard({
  project,
  lang,
  onPreview,
}: {
  project: Project;
  lang: Lang;
  onPreview: (project: Project) => void;
}) {
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const isPlaceholder = projectImageUnoptimized(project.image);

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-hairline-strong bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/55 hover:shadow-[0_24px_60px_-24px_rgba(37,99,235,0.28)]">
      {/* Mini Browser Chrome */}
      <div className="flex h-9 items-center justify-between gap-2 border-b border-hairline bg-obsidian px-3 text-white">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-cobalt-sky" />
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/15" />
        </div>
        <span
          dir="ltr"
          className="flex min-w-0 flex-1 items-center justify-center gap-1 truncate rounded bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-white/80"
        >
          <Lock className="size-2.5 shrink-0 text-emerald-400" aria-hidden="true" />
          <span className="truncate">{getDomain(project.liveUrl, project.slug)}</span>
        </span>
        <button
          type="button"
          onClick={() => onPreview(project)}
          aria-label={`${copy.preview}: ${project.name}`}
          title={copy.preview}
          className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded bg-white/10 text-white/80 transition-colors hover:bg-cobalt hover:text-white"
        >
          <Maximize2 className="size-3" aria-hidden="true" />
        </button>
      </div>

      {/* Screenshot */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper">
        <Link
          href={localeHref(lang, `/project/${project.slug}`)}
          className="block h-full w-full"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={project.image}
            alt={project.imageAlt[lang]}
            width={1200}
            height={750}
            unoptimized={isPlaceholder}
            loading="lazy"
            decoding="async"
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw"
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </Link>
        {isPlaceholder && (
          <span className="pointer-events-none absolute start-3 top-3 rounded-full bg-obsidian/85 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
            {copy.placeholderBadge}
          </span>
        )}
        {(project.metrics.score || project.metrics.load) && (
          <span
            dir="ltr"
            className="pointer-events-none absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian/90 px-2.5 py-1 font-mono text-[10px] font-bold text-white backdrop-blur-sm"
          >
            {project.metrics.score && (
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                {project.metrics.score}
              </span>
            )}
            {project.metrics.score && project.metrics.load && (
              <span className="text-white/40">·</span>
            )}
            {project.metrics.load && (
              <span className="inline-flex items-center gap-1 text-white/90">
                <Clock className="size-2.5" aria-hidden="true" />
                {project.metrics.load}
              </span>
            )}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.categories.slice(0, 2).map((category) => (
              <span
                key={category}
                className="rounded-md bg-cobalt-tint/65 px-2 py-0.5 text-[11px] font-bold text-cobalt-deep"
              >
                {FILTER_LABEL[category][lang]}
              </span>
            ))}
          </div>
          <span dir="ltr" className="font-mono text-xs font-semibold text-muted">
            {project.index}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-black text-ink transition-colors group-hover:text-cobalt">
          <Link href={localeHref(lang, `/project/${project.slug}`)} dir="ltr">
            {project.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm font-semibold text-ink/75">{project.tagline[lang]}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {project.summary[lang]}
        </p>

        {project.award && (
          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-cobalt-deep">
            <Award className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{project.award[lang]}</span>
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-2 border-t border-hairline pt-4">
            <Link
              href={localeHref(lang, `/project/${project.slug}`)}
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-cobalt transition-colors hover:text-ink"
            >
              {copy.caseStudy}
              <ForwardArrow className="size-4" aria-hidden="true" />
            </Link>
            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-hairline-strong px-2.5 py-1.5 text-[11px] font-bold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  {copy.liveSite}
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onPreview(project)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-canvas px-2.5 py-1.5 text-[11px] font-bold text-ink transition-colors hover:bg-obsidian hover:text-white"
              >
                <Maximize2 className="size-3" aria-hidden="true" />
                {copy.preview}
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PortfolioGallery({ variant }: { variant: "home" | "archive" }) {
  const lang = useLang();
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const [filter, setFilter] = useState<ProjectFilterId>("all");
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");
  const [spotIdx, setSpotIdx] = useState(0);
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const featuredList = useMemo(() => PROJECTS.filter((p) => p.featured), []);
  const spotlight = featuredList[spotIdx % featuredList.length] ?? PROJECTS[0];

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

  // Lightbox keyboard controls
  useEffect(() => {
    if (!lightboxProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxProject(null);
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const idx = visible.findIndex((p) => p.slug === lightboxProject.slug);
        if (idx === -1) return;
        const step = e.key === "ArrowRight" ? (lang === "ar" ? -1 : 1) : lang === "ar" ? 1 : -1;
        setLightboxProject(visible[(idx + step + visible.length) % visible.length]);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxProject, visible, lang]);

  function shiftLightbox(delta: number) {
    if (!lightboxProject) return;
    const idx = visible.findIndex((p) => p.slug === lightboxProject.slug);
    if (idx === -1) return;
    setLightboxProject(visible[(idx + delta + visible.length) % visible.length]);
  }

  return (
    <section
      id="work"
      className={cn(
        "border-b border-hairline bg-canvas",
        variant === "home" ? "py-20 sm:py-24" : "pb-24 pt-12 md:pb-28 md:pt-14"
      )}
    >
      <div className="shell">
        {variant === "home" && (
          <>
            <header className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 flex items-center gap-2 text-xs font-extrabold text-cobalt">
                  <span className="h-[2px] w-8 bg-cobalt" aria-hidden="true" />
                  {copy.eyebrow}
                </p>
                <h2
                  className={cn(
                    "text-3xl font-black leading-[1.18] text-ink sm:text-5xl",
                    lang === "en" && "tracking-[-0.03em]"
                  )}
                >
                  {copy.homeTitle}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">{copy.homeDesc}</p>
              </div>
              <Link
                href={localeHref(lang, "/projects")}
                className="inline-flex items-center gap-2 self-start rounded-xl bg-obsidian px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-cobalt lg:self-auto"
              >
                {copy.viewArchive}
                <ForwardArrow className="size-4" aria-hidden="true" />
              </Link>
            </header>

            {/* Featured Spotlight Browser Stage */}
            <div className="mt-10 overflow-hidden rounded-3xl border border-hairline-strong bg-obsidian text-white shadow-[0_30px_80px_-28px_rgba(7,9,15,0.48)]">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex h-10 items-center justify-between gap-3 border-b border-white/10 bg-[#121826] px-4">
                    <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                      <span className="size-2.5 rounded-full bg-cobalt-sky" />
                      <span className="size-2.5 rounded-full bg-white/25" />
                      <span className="size-2.5 rounded-full bg-white/15" />
                    </div>
                    <div
                      dir="ltr"
                      className="flex max-w-[260px] flex-1 items-center justify-center gap-1.5 truncate rounded-lg bg-black/50 px-3 py-1 font-mono text-[11px] text-white/85"
                    >
                      <Lock className="size-3 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span className="truncate">{getDomain(spotlight.liveUrl, spotlight.slug)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxProject(spotlight)}
                      aria-label={`${copy.preview}: ${spotlight.name}`}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold text-white transition-colors hover:bg-cobalt"
                    >
                      <Maximize2 className="size-3" aria-hidden="true" />
                      <span className="hidden sm:inline">{copy.preview}</span>
                    </button>
                  </div>
                  <div className="relative aspect-[16/10] bg-carbon">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={spotlight.slug}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="h-full w-full"
                      >
                        <Image
                          src={spotlight.image}
                          alt={spotlight.imageAlt[lang]}
                          width={1200}
                          height={750}
                          unoptimized={projectImageUnoptimized(spotlight.image)}
                          className="h-full w-full object-cover object-top"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="on-dark flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-cobalt-sky/30 bg-cobalt/20 px-3 py-1 text-[11px] font-bold text-cobalt-soft">
                        {copy.spotlightTag}
                      </span>
                      <span dir="ltr" className="font-mono text-xs text-white/60">
                        {spotlight.index} / {pad2(PROJECTS.length)}
                      </span>
                    </div>

                    <h3 dir="ltr" className="mt-4 text-2xl font-black text-white sm:text-3xl">
                      {spotlight.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-cobalt-soft">
                      {spotlight.tagline[lang]}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">
                      {spotlight.summary[lang]}
                    </p>

                    {spotlight.award && (
                      <p className="mt-4 inline-flex items-center gap-2 rounded-lg border border-cobalt/35 bg-cobalt/15 px-3 py-2 text-xs font-bold text-cobalt-soft">
                        <Award className="size-4 shrink-0" aria-hidden="true" />
                        <span>{spotlight.award[lang]}</span>
                      </p>
                    )}

                    <div className="mt-5 flex flex-wrap gap-2">
                      {spotlight.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          dir="ltr"
                          className="rounded-md border border-white/12 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] text-white/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    {(spotlight.metrics.score || spotlight.metrics.load) && (
                      <div className="flex flex-wrap items-center gap-4 border-t border-white/10 pt-4 font-mono text-sm">
                        {spotlight.metrics.score && (
                          <span className="inline-flex items-center gap-1.5 font-bold text-emerald-300" dir="ltr">
                            <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
                            {spotlight.metrics.score}
                          </span>
                        )}
                        {spotlight.metrics.load && (
                          <span className="inline-flex items-center gap-1.5 text-white/85" dir="ltr">
                            <Clock className="size-4 text-cobalt-sky" aria-hidden="true" />
                            {spotlight.metrics.load}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2.5">
                      <Link
                        href={localeHref(lang, `/project/${spotlight.slug}`)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-3 text-sm font-extrabold text-white transition-colors hover:bg-cobalt-deep"
                      >
                        {copy.caseStudy}
                        <ForwardArrow className="size-4" aria-hidden="true" />
                      </Link>
                      {spotlight.liveUrl && (
                        <a
                          href={spotlight.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 px-4 py-3 text-sm font-bold text-white transition-colors hover:border-white"
                        >
                          {copy.liveSite}
                          <ExternalLink className="size-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>

                    {/* Featured Switcher */}
                    <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-3">
                      {featuredList.map((proj, idx) => (
                        <button
                          key={proj.slug}
                          type="button"
                          onClick={() => setSpotIdx(idx)}
                          dir="ltr"
                          className={cn(
                            "cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors",
                            spotIdx % featuredList.length === idx
                              ? "bg-white text-obsidian"
                              : "bg-white/[0.06] text-white/75 hover:text-white"
                          )}
                        >
                          {proj.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Filter Bar + Grid/Index Toggle */}
        <div
          className={cn(
            "flex flex-col gap-4 border-b border-hairline-strong pb-5 lg:flex-row lg:items-center lg:justify-between",
            variant === "home" ? "mt-12" : "mt-0"
          )}
        >
          <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-1.5">
            {PROJECT_FILTERS.map((option) => {
              const active = filter === option.id;
              const count =
                option.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) =>
                      p.categories.includes(option.id as ProjectCategory)
                    ).length;

              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectFilter(option.id)}
                  className={cn(
                    "relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition-colors sm:text-sm",
                    active
                      ? "border-cobalt text-white"
                      : "border-hairline-strong bg-white text-muted hover:border-cobalt hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`project-filter-pill-${variant}`}
                      className="absolute inset-0 rounded-[11px] bg-cobalt shadow-md shadow-cobalt/25"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{option.label[lang]}</span>
                  <span
                    dir="ltr"
                    className={cn(
                      "relative z-10 font-mono text-[11px]",
                      active ? "text-white/80" : "text-muted"
                    )}
                  >
                    {pad2(count)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <p className="text-xs font-semibold text-muted" aria-live="polite">
              {copy.results(pad2(visible.length))}
            </p>
            <div className="inline-flex rounded-xl border border-hairline-strong bg-white p-1">
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors",
                  viewMode === "grid" ? "bg-obsidian text-white" : "text-muted hover:text-ink"
                )}
              >
                <LayoutGrid className="size-3.5" aria-hidden="true" />
                {copy.viewGrid}
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "index"}
                onClick={() => setViewMode("index")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors",
                  viewMode === "index" ? "bg-obsidian text-white" : "text-muted hover:text-ink"
                )}
              >
                <List className="size-3.5" aria-hidden="true" />
                {copy.viewIndex}
              </button>
            </div>
          </div>
        </div>

        {/* Grid View */}
        {viewMode === "grid" ? (
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full min-w-0"
                >
                  <BrowserProjectCard
                    project={project}
                    lang={lang}
                    onPreview={setLightboxProject}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Index View */
          <div className="mt-6 overflow-hidden rounded-2xl border border-hairline-strong bg-white divide-y divide-hairline">
            {visible.map((project) => (
              <div
                key={project.slug}
                className="group grid grid-cols-12 items-center gap-4 p-4 transition-colors hover:bg-canvas sm:p-5"
              >
                <span dir="ltr" className="col-span-2 font-mono text-xs font-bold text-cobalt sm:col-span-1">
                  {project.index}
                </span>
                <div className="col-span-4 sm:col-span-2">
                  <div className="overflow-hidden rounded-lg border border-hairline bg-paper">
                    <Image
                      src={project.image}
                      alt={project.imageAlt[lang]}
                      width={320}
                      height={200}
                      unoptimized={projectImageUnoptimized(project.image)}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="col-span-6 min-w-0 sm:col-span-5">
                  <Link
                    href={localeHref(lang, `/project/${project.slug}`)}
                    dir="ltr"
                    className="block text-lg font-black text-ink transition-colors group-hover:text-cobalt"
                  >
                    {project.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted sm:text-sm">{project.tagline[lang]}</p>
                </div>
                <div dir="ltr" className="hidden flex-col gap-1 font-mono text-xs sm:col-span-2 sm:flex">
                  {project.metrics.score && (
                    <span className="font-bold text-emerald-ink">{project.metrics.score}</span>
                  )}
                  {project.metrics.load && (
                    <span className="text-muted">{project.metrics.load}</span>
                  )}
                </div>
                <div className="col-span-12 flex items-center justify-end gap-2 sm:col-span-2">
                  <button
                    type="button"
                    onClick={() => setLightboxProject(project)}
                    aria-label={`${copy.preview}: ${project.name}`}
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-lg border border-hairline-strong text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                  >
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </button>
                  <Link
                    href={localeHref(lang, `/project/${project.slug}`)}
                    className="inline-flex items-center gap-1 rounded-lg bg-obsidian px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-cobalt"
                  >
                    {copy.caseStudy}
                    <ForwardArrow className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {visible.length === 0 && (
          <p className="mt-8 rounded-2xl border border-dashed border-hairline-strong bg-white p-8 text-center text-sm text-muted">
            {copy.empty}
          </p>
        )}
      </div>

      {/* Full-Screen Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${copy.previewTitle}: ${lightboxProject.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProject(null)}
            className="on-dark fixed inset-0 z-[80] flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-carbon text-white shadow-2xl"
            >
              {/* Lightbox Chrome */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#121826] px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span dir="ltr" className="font-mono text-xs font-bold text-cobalt-soft">
                    {lightboxProject.index}
                  </span>
                  <p dir="ltr" className="truncate text-sm font-extrabold text-white">
                    {lightboxProject.name}
                  </p>
                  <span
                    dir="ltr"
                    className="hidden items-center gap-1 rounded bg-black/50 px-2.5 py-0.5 font-mono text-[11px] text-white/75 sm:inline-flex"
                  >
                    <Lock className="size-3 text-emerald-400" aria-hidden="true" />
                    {getDomain(lightboxProject.liveUrl, lightboxProject.slug)}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => shiftLightbox(-1)}
                    aria-label={copy.prev}
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white/80 hover:border-white hover:text-white"
                  >
                    {lang === "ar" ? <ArrowRight className="size-4" /> : <ArrowLeft className="size-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => shiftLightbox(1)}
                    aria-label={copy.next}
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white/80 hover:border-white hover:text-white"
                  >
                    {lang === "ar" ? <ArrowLeft className="size-4" /> : <ArrowRight className="size-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxProject(null)}
                    aria-label={copy.close}
                    className="ms-1 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-white/10 text-white hover:bg-cobalt"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Preview */}
              <div className="overflow-y-auto bg-[#0a0f1c]">
                <Image
                  src={lightboxProject.image}
                  alt={lightboxProject.imageAlt[lang]}
                  width={1200}
                  height={750}
                  unoptimized={projectImageUnoptimized(lightboxProject.image)}
                  className="mx-auto h-auto max-h-[62vh] w-full object-contain"
                />
              </div>

              {/* Lightbox Footer */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-carbon px-5 py-4">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white">{lightboxProject.tagline[lang]}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 font-mono text-xs">
                    {lightboxProject.metrics.score && (
                      <span className="font-bold text-emerald-300" dir="ltr">
                        {lightboxProject.metrics.score}
                      </span>
                    )}
                    {lightboxProject.metrics.load && (
                      <span className="text-white/75" dir="ltr">
                        {lightboxProject.metrics.load}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {lightboxProject.liveUrl && (
                    <a
                      href={lightboxProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-white"
                    >
                      {copy.liveSite}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={localeHref(lang, `/project/${lightboxProject.slug}`)}
                    onClick={() => setLightboxProject(null)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cobalt px-5 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-cobalt-deep"
                  >
                    {copy.caseStudy}
                    <ForwardArrow className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
