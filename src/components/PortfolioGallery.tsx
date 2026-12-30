"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  LayoutGrid,
  List,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import {
  PROJECT_BRIEF_PRESETS,
  PROJECTS,
  PROJECT_FILTERS,
  projectImageUnoptimized,
  type Lang,
  type Localized,
  type Project,
  type ProjectCategory,
  type ProjectFilterId,
} from "@/data/portfolio-data";
import SpotlightCard from "@/components/SpotlightCard";
import { useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, pad2 } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "دراسات الحالة والأعمال",
    homeTitle: "سبعة مشاريع مصممة للسرعة والتحويل",
    homeDesc: "صفِّ الأعمال حسب التخصص، وافتح المعاينة السريعة لمشاهدة المشروع على الحاسوب أو الهاتف دون مغادرة الصفحة.",
    quickView: "معاينة سريعة",
    caseStudy: "دراسة الحالة",
    fullCase: "فتح صفحة دراسة الحالة الكاملة",
    similarBtn: "أريد مشروعاً مشابهاً",
    liveSite: "الموقع الحي",
    viewArchive: "الأرشيف الكامل",
    filterLabel: "تصفية المشاريع",
    grid: "شبكة",
    list: "قائمة",
    results: (n: string) => `${n} مشاريع`,
    empty: "لا توجد مشاريع في هذه الفئة.",
    close: "إغلاق",
    desktop: "حاسوب",
    mobile: "هاتف",
    challenge: "التحدي",
    solution: "الحل التقني",
    highlights: "أبرز المزايا",
    schematic: "معاينة تخطيطية",
  },
  en: {
    eyebrow: "Case studies & builds",
    homeTitle: "Seven projects engineered for real speed",
    homeDesc: "Filter by specialty and launch the slide-over inspector to preview any project across desktop or mobile viewports.",
    quickView: "Inspect",
    caseStudy: "Case study",
    fullCase: "Open full case study page",
    similarBtn: "Start similar project",
    liveSite: "Live site",
    viewArchive: "Full archive",
    filterLabel: "Filter projects",
    grid: "Grid",
    list: "List",
    results: (n: string) => `${n} projects`,
    empty: "No projects in this category.",
    close: "Close",
    desktop: "Desktop",
    mobile: "Mobile",
    challenge: "Challenge",
    solution: "Solution",
    highlights: "Highlights",
    schematic: "Schematic",
  },
} as const;

const FILTER_LABEL = Object.fromEntries(
  PROJECT_FILTERS.map((f) => [f.id, f.label])
) as Record<ProjectFilterId, Localized>;

const VALID_FILTERS = new Set<string>(PROJECT_FILTERS.map((o) => o.id));

function parseScore(score?: string) {
  const m = /^(\d+)/.exec(score ?? "");
  return m ? Math.min(100, Number(m[1])) : null;
}

function MiniGauge({ score }: { score: string }) {
  const num = parseScore(score);
  if (num === null) return null;
  const r = 10;
  const c = 2 * Math.PI * r;
  return (
    <span dir="ltr" className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-ink">
      <svg viewBox="0 0 26 26" className="size-5 -rotate-90" aria-hidden="true">
        <circle cx="13" cy="13" r={r} fill="none" stroke="rgba(6,95,70,0.16)" strokeWidth="2.8" />
        <circle
          cx="13"
          cy="13"
          r={r}
          fill="none"
          stroke="#059669"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - num / 100)}
        />
      </svg>
      {score}
    </span>
  );
}

/**
 * Architectural Portfolio Deck:
 * Asymmetric 2-col cards (featured wide lead card) + mini SVG Lighthouse gauges
 * + Slide-Over Quick Case-Study Drawer with live Desktop/Mobile preview toggle.
 */
export default function PortfolioGallery({ variant }: { variant: "home" | "archive" }) {
  const lang = useLang();
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const [filter, setFilter] = useState<ProjectFilterId>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);
  const [drawerViewport, setDrawerViewport] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    if (variant !== "archive") return;
    const param = new URLSearchParams(window.location.search).get("category");
    if (param && VALID_FILTERS.has(param)) setFilter(param as ProjectFilterId);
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
        : PROJECTS.filter((p) => p.categories.includes(filter as ProjectCategory)),
    [filter]
  );

  useEffect(() => {
    if (!drawerProject) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [drawerProject]);

  function similarBriefHref(slug: string) {
    const preset = PROJECT_BRIEF_PRESETS[slug];
    if (!preset) return localeHref(lang, "/#brief");
    const params = new URLSearchParams({
      type: preset.type,
      scopes: preset.scopes.join(","),
      ref: slug,
    });
    return `${localeHref(lang, "/")}?${params.toString()}#brief`;
  }

  return (
    <section
      id="work"
      className={cn(
        "border-b border-hairline bg-white",
        variant === "home" ? "py-20 sm:py-24" : "pb-24 pt-12 md:pb-28"
      )}
    >
      <div className="shell">
        {variant === "home" && (
          <header className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cobalt/20 bg-cobalt-tint/60 px-3 py-1 font-mono text-[11px] font-bold text-cobalt-deep">
                <span className="size-1.5 rounded-full bg-cobalt" aria-hidden="true" />
                {copy.eyebrow}
              </p>
              <h2
                className={cn(
                  "text-3xl font-black leading-[1.16] text-ink sm:text-5xl",
                  lang === "en" && "tracking-[-0.03em]"
                )}
              >
                {copy.homeTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{copy.homeDesc}</p>
            </div>
            <Link
              href={localeHref(lang, "/projects")}
              className="inline-flex items-center gap-2 self-start rounded-xl bg-obsidian px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-cobalt lg:self-auto"
            >
              {copy.viewArchive}
              <ForwardArrow className="size-4" aria-hidden="true" />
            </Link>
          </header>
        )}

        {/* Filter & View Controls */}
        <div className="flex flex-col gap-4 border-b border-hairline pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-1.5">
            {PROJECT_FILTERS.map((opt) => {
              const active = filter === opt.id;
              const count =
                opt.id === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.categories.includes(opt.id as ProjectCategory)).length;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectFilter(opt.id)}
                  className={cn(
                    "relative inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition-colors sm:text-sm",
                    active
                      ? "border-obsidian text-white"
                      : "border-hairline-strong bg-canvas text-muted hover:border-cobalt hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`deck-filter-${variant}`}
                      className="absolute inset-0 rounded-[11px] bg-obsidian"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{opt.label[lang]}</span>
                  <span
                    dir="ltr"
                    className={cn("relative z-10 font-mono text-[11px]", active ? "text-cobalt-sky" : "text-muted")}
                  >
                    {pad2(count)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <p className="text-xs font-bold text-muted" aria-live="polite">
              {copy.results(pad2(visible.length))}
            </p>
            <div className="inline-flex rounded-xl border border-hairline-strong bg-canvas p-1">
              <button
                type="button"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors",
                  viewMode === "grid" ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink"
                )}
              >
                <LayoutGrid className="size-3.5" aria-hidden="true" />
                {copy.grid}
              </button>
              <button
                type="button"
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors",
                  viewMode === "list" ? "bg-white text-ink shadow-xs" : "text-muted hover:text-ink"
                )}
              >
                <List className="size-3.5" aria-hidden="true" />
                {copy.list}
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Cards Deck */}
        {viewMode === "grid" ? (
          <motion.div layout className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, idx) => {
                const isLead = idx === 0 && filter === "all" && variant === "home";
                const isPlaceholder = projectImageUnoptimized(project.image);
                return (
                  <motion.div
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35 }}
                    className={cn(isLead && "md:col-span-2")}
                  >
                    <SpotlightCard
                      tone="light"
                      className={cn(
                        "group flex h-full flex-col overflow-hidden rounded-3xl border border-hairline-strong bg-canvas transition-all duration-300 hover:-translate-y-1 hover:border-cobalt/50 hover:bg-white hover:shadow-xl",
                        isLead && "lg:grid lg:grid-cols-12"
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerViewport("desktop");
                          setDrawerProject(project);
                        }}
                        className={cn(
                          "relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-paper text-start",
                          isLead && "lg:col-span-7 lg:aspect-auto lg:h-full"
                        )}
                      >
                        <Image
                          src={project.image}
                          alt={project.imageAlt[lang]}
                          width={1200}
                          height={750}
                          unoptimized={isPlaceholder}
                          loading="lazy"
                          sizes={isLead ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 768px) 600px, 100vw"}
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        {isPlaceholder && (
                          <span className="absolute start-3 top-3 rounded-full bg-obsidian/85 px-2.5 py-1 text-[10px] font-bold text-white">
                            {copy.schematic}
                          </span>
                        )}
                      </button>

                      <div className={cn("flex flex-1 flex-col justify-between p-6 sm:p-7", isLead && "lg:col-span-5")}>
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-wrap gap-1.5">
                              {project.categories.slice(0, 2).map((cat) => (
                                <span
                                  key={cat}
                                  className="rounded-md bg-white px-2.5 py-0.5 text-[11px] font-bold text-cobalt-deep ring-1 ring-hairline"
                                >
                                  {FILTER_LABEL[cat][lang]}
                                </span>
                              ))}
                            </div>
                            <span dir="ltr" className="font-mono text-xs font-bold text-muted">
                              {project.index}
                            </span>
                          </div>

                          <h3
                            className={cn(
                              "mt-4 font-black text-ink transition-colors group-hover:text-cobalt",
                              isLead ? "text-2xl sm:text-4xl" : "text-2xl"
                            )}
                          >
                            <Link href={localeHref(lang, `/project/${project.slug}`)} dir="ltr">
                              {project.name}
                            </Link>
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-ink/75">{project.tagline[lang]}</p>
                          <p className="mt-3 text-sm leading-relaxed text-muted">{project.summary[lang]}</p>

                          {project.award && (
                            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-cobalt-deep">
                              <Award className="size-3.5 shrink-0" aria-hidden="true" />
                              {project.award[lang]}
                            </p>
                          )}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                          <div className="flex items-center gap-3">
                            {project.metrics.score && <MiniGauge score={project.metrics.score} />}
                            {project.metrics.load && (
                              <span dir="ltr" className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-muted">
                                <Clock className="size-3.5" aria-hidden="true" />
                                {project.metrics.load}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setDrawerViewport("desktop");
                                setDrawerProject(project);
                              }}
                              className="cursor-pointer rounded-xl border border-hairline-strong bg-white px-3 py-1.5 text-xs font-bold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                            >
                              {copy.quickView}
                            </button>
                            <Link
                              href={localeHref(lang, `/project/${project.slug}`)}
                              className="inline-flex items-center gap-1 rounded-xl bg-obsidian px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-cobalt"
                            >
                              {copy.caseStudy}
                              <ForwardArrow className="size-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-6 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline-strong bg-canvas">
            {visible.map((project) => (
              <div
                key={project.slug}
                className="flex flex-wrap items-center justify-between gap-4 p-4 transition-colors hover:bg-white sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span dir="ltr" className="font-mono text-xs font-bold text-cobalt">
                    {project.index}
                  </span>
                  <div className="min-w-0">
                    <Link
                      href={localeHref(lang, `/project/${project.slug}`)}
                      dir="ltr"
                      className="text-lg font-black text-ink hover:text-cobalt"
                    >
                      {project.name}
                    </Link>
                    <p className="text-xs text-muted">{project.tagline[lang]}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {project.metrics.score && <MiniGauge score={project.metrics.score} />}
                  <button
                    type="button"
                    onClick={() => {
                      setDrawerViewport("desktop");
                      setDrawerProject(project);
                    }}
                    className="cursor-pointer rounded-lg border border-hairline-strong bg-white px-3 py-1.5 text-xs font-bold text-ink hover:border-cobalt"
                  >
                    {copy.quickView}
                  </button>
                  <Link
                    href={localeHref(lang, `/project/${project.slug}`)}
                    className="inline-flex items-center gap-1 rounded-lg bg-obsidian px-3 py-1.5 text-xs font-bold text-white hover:bg-cobalt"
                  >
                    {copy.caseStudy}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {visible.length === 0 && (
          <p className="mt-8 rounded-2xl border border-dashed border-hairline-strong bg-canvas p-8 text-center text-sm text-muted">
            {copy.empty}
          </p>
        )}
      </div>

      {/* Slide-Over Quick Case Study Inspector Drawer */}
      <AnimatePresence>
        {drawerProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={drawerProject.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerProject(null)}
            className="on-dark fixed inset-0 z-[85] flex justify-end bg-obsidian/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: lang === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: lang === "ar" ? "-100%" : "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-s border-white/12 bg-carbon p-6 text-white shadow-2xl sm:p-8"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="min-w-0">
                  <span dir="ltr" className="font-mono text-[11px] font-bold text-cobalt-sky">
                    PROJECT {drawerProject.index} / {pad2(PROJECTS.length)}
                  </span>
                  <h3 dir="ltr" className="truncate text-2xl font-black text-white">
                    {drawerProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerProject(null)}
                  aria-label={copy.close}
                  className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white/80 hover:border-white hover:text-white"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              {/* Viewport Switcher */}
              <div className="mt-5 flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {drawerProject.metrics.score && (
                    <span dir="ltr" className="rounded-lg bg-emerald/15 px-2.5 py-1 font-bold text-emerald-300">
                      {drawerProject.metrics.score}
                    </span>
                  )}
                  {drawerProject.metrics.load && (
                    <span dir="ltr" className="rounded-lg bg-white/[0.06] px-2.5 py-1 text-white/85">
                      {drawerProject.metrics.load}
                    </span>
                  )}
                </div>
                <div className="inline-flex rounded-lg border border-white/12 bg-black/50 p-0.5">
                  <button
                    type="button"
                    onClick={() => setDrawerViewport("desktop")}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold",
                      drawerViewport === "desktop" ? "bg-white text-obsidian" : "text-white/70"
                    )}
                  >
                    <Monitor className="size-3" aria-hidden="true" />
                    {copy.desktop}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerViewport("mobile")}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold",
                      drawerViewport === "mobile" ? "bg-white text-obsidian" : "text-white/70"
                    )}
                  >
                    <Smartphone className="size-3" aria-hidden="true" />
                    {copy.mobile}
                  </button>
                </div>
              </div>

              {/* Interactive Preview */}
              <div className="mt-4 flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#060910] p-4">
                <Image
                  src={drawerProject.image}
                  alt={drawerProject.imageAlt[lang]}
                  width={1200}
                  height={750}
                  unoptimized={projectImageUnoptimized(drawerProject.image)}
                  className={cn(
                    "object-cover object-top transition-all duration-300",
                    drawerViewport === "mobile"
                      ? "aspect-[9/16] w-[220px] rounded-[22px] border-2 border-white/20"
                      : "aspect-[16/10] w-full rounded-xl"
                  )}
                />
              </div>

              {/* Case Details */}
              <div className="mt-6 space-y-5">
                <div>
                  <p className="font-mono text-[11px] font-bold text-cobalt-sky">{copy.challenge}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                    {drawerProject.challenge[lang]}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-bold text-cobalt-sky">{copy.solution}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                    {drawerProject.solution[lang]}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-bold text-cobalt-sky">{copy.highlights}</p>
                  <ul className="mt-2 space-y-2">
                    {drawerProject.strengths.map((s) => (
                      <li key={s.en} className="flex items-start gap-2 text-sm text-white/90">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden="true" />
                        <span>{s[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 space-y-2.5 border-t border-white/10 pt-5">
                <Link
                  href={localeHref(lang, `/project/${drawerProject.slug}`)}
                  onClick={() => setDrawerProject(null)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-cobalt-deep"
                >
                  {copy.fullCase}
                  <ForwardArrow className="size-4" aria-hidden="true" />
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  {drawerProject.liveUrl && (
                    <a
                      href={drawerProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 py-3 text-xs font-bold text-white hover:border-white"
                    >
                      {copy.liveSite}
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={similarBriefHref(drawerProject.slug)}
                    onClick={() => setDrawerProject(null)}
                    className={cn(
                      "inline-flex items-center justify-center gap-1.5 rounded-xl bg-white py-3 text-xs font-extrabold text-obsidian hover:bg-cobalt-tint",
                      !drawerProject.liveUrl && "col-span-2"
                    )}
                  >
                    {copy.similarBtn}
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
