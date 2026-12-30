"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import {
  PROJECT_BRIEF_PRESETS,
  PROJECTS,
  PROJECT_FILTERS,
  projectImageUnoptimized,
  type Localized,
  type Project,
  type ProjectCategory,
  type ProjectFilterId,
} from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, pad2 } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "الأعمال المختارة",
    title: "مشاريع مبنية للأداء والتجربة الهادئة",
    viewAll: "الأرشيف الكامل",
    quickView: "معاينة",
    caseStudy: "دراسة الحالة",
    fullCase: "فتح دراسة الحالة الكاملة",
    similarBtn: "أريد مشروعاً مشابهاً",
    liveSite: "الموقع الحي",
    filterLabel: "تصفية المشاريع",
    results: (n: string) => `${n} مشاريع`,
    empty: "لا توجد مشاريع في هذه الفئة.",
    close: "إغلاق",
    desktop: "حاسوب",
    mobile: "هاتف",
    challenge: "التحدي",
    solution: "الحل",
    highlights: "أبرز النقاط",
    schematic: "معاينة تخطيطية",
  },
  en: {
    eyebrow: "Selected work",
    title: "Projects built for speed and quiet craft",
    viewAll: "Full archive",
    quickView: "Inspect",
    caseStudy: "Case study",
    fullCase: "Open full case study",
    similarBtn: "Start similar project",
    liveSite: "Live site",
    filterLabel: "Filter projects",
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

export default function PortfolioGallery({ variant }: { variant: "home" | "archive" }) {
  const lang = useLang();
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const [filter, setFilter] = useState<ProjectFilterId>("all");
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
        "scroll-mt-24 border-t border-white/[0.07] bg-carbon",
        variant === "home" ? "py-24 lg:py-32" : "pb-24 pt-12 md:pb-28"
      )}
    >
      <div className="shell">
        {variant === "home" && (
          <header className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
              <h2
                className={cn(
                  "mt-3 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]",
                  lang === "en" && "tracking-[-0.025em]"
                )}
              >
                {copy.title}
              </h2>
            </div>
            <Link
              href={localeHref(lang, "/projects")}
              className="inline-flex items-center gap-2 self-start text-sm font-medium text-secondary transition-colors hover:text-ink lg:self-auto"
            >
              {copy.viewAll}
              <ForwardArrow className="size-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </header>
        )}

        {/* Quiet Underline Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08]">
          <div role="group" aria-label={copy.filterLabel} className="flex flex-wrap gap-1">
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
                    "relative inline-flex cursor-pointer items-center gap-1.5 px-3 py-3 text-sm font-medium transition-colors",
                    active ? "text-ink" : "text-muted hover:text-secondary"
                  )}
                >
                  <span>{opt.label[lang]}</span>
                  <span dir="ltr" className="tnum font-mono text-[11px] text-muted">
                    {pad2(count)}
                  </span>
                  {active && (
                    <motion.span
                      layoutId={`work-tab-line-${variant}`}
                      className="absolute inset-x-3 bottom-0 h-[1.5px] bg-ink"
                      transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>
          <p className="tnum hidden pb-3 font-mono text-xs text-muted sm:block" aria-live="polite">
            {copy.results(pad2(visible.length))}
          </p>
        </div>

        {/* Double-Bezel Gallery Cards */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, idx) => {
              const isLead = idx === 0 && filter === "all" && variant === "home";
              const isPlaceholder = projectImageUnoptimized(project.image);

              const browserFrame = (
                <button
                  type="button"
                  aria-label={`${copy.quickView}: ${project.name}`}
                  onClick={() => {
                    setDrawerViewport("desktop");
                    setDrawerProject(project);
                  }}
                  className="bezel-outer block w-full cursor-pointer text-start transition-opacity duration-300 hover:opacity-95"
                >
                  <div className="bezel-inner overflow-hidden">
                    <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-[#14141b] px-3.5 py-2">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="size-2 rounded-full bg-white/[0.16]" />
                        <span className="size-2 rounded-full bg-white/[0.11]" />
                        <span className="size-2 rounded-full bg-white/[0.07]" />
                      </div>
                      <span dir="ltr" className="truncate font-mono text-[10px] text-muted">
                        {project.slug}
                      </span>
                      <span
                        dir={isPlaceholder ? undefined : "ltr"}
                        className={cn(
                          "tnum shrink-0 font-mono text-[10px] font-medium",
                          isPlaceholder ? "text-muted" : "text-emerald"
                        )}
                      >
                        {isPlaceholder ? copy.schematic : (project.metrics.score ?? "")}
                      </span>
                    </div>
                    <div className="relative overflow-hidden bg-obsidian">
                      <Image
                        src={project.image}
                        alt={project.imageAlt[lang]}
                        width={1200}
                        height={750}
                        unoptimized={isPlaceholder}
                        loading="lazy"
                        sizes={isLead ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 768px) 600px, 100vw"}
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 studio-ease group-hover:scale-[1.015]"
                      />
                    </div>
                  </div>
                </button>
              );

              if (isLead) {
                return (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                    className="group grid grid-cols-1 items-center gap-8 md:col-span-2 lg:grid-cols-12 lg:gap-10"
                  >
                    <div className="lg:col-span-7">{browserFrame}</div>

                    <div className="flex flex-col justify-center px-1 lg:col-span-5">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                        <span dir="ltr" className="tnum font-mono">
                          {project.index}
                        </span>
                        <span>·</span>
                        <span>{project.categories.map((cat) => FILTER_LABEL[cat][lang]).join(" · ")}</span>
                      </div>

                      <h3 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
                        <Link
                          href={localeHref(lang, `/project/${project.slug}`)}
                          dir="ltr"
                          className="transition-colors hover:text-cobalt-sky"
                        >
                          {project.name}
                        </Link>
                      </h3>

                      <p className="mt-3 text-base text-ink/90">{project.tagline[lang]}</p>
                      <p className="mt-3 text-sm leading-relaxed text-secondary">
                        {project.summary[lang]}
                      </p>

                      {(project.metrics.score || project.metrics.load) && (
                        <div className="mt-6 flex items-center gap-6 border-t border-white/[0.08] pt-5">
                          {project.metrics.score && (
                            <span dir="ltr" className="tnum font-mono text-2xl font-medium text-emerald">
                              {project.metrics.score}
                            </span>
                          )}
                          {project.metrics.load && (
                            <span dir="ltr" className="tnum font-mono text-2xl font-medium text-ink">
                              {project.metrics.load}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            dir="ltr"
                            className="rounded-md border border-white/[0.08] bg-obsidian px-2.5 py-1 font-mono text-[11px] text-secondary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <Link
                          href={localeHref(lang, `/project/${project.slug}`)}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-xs font-medium text-obsidian transition-opacity hover:opacity-90"
                        >
                          {copy.caseStudy}
                          <ForwardArrow className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            setDrawerViewport("desktop");
                            setDrawerProject(project);
                          }}
                          className="inline-flex h-11 cursor-pointer items-center rounded-full border border-white/[0.12] px-5 text-xs font-medium text-ink transition-colors hover:bg-white/[0.06]"
                        >
                          {copy.quickView}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              }

              return (
                <motion.article
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                  className="group flex min-w-0 flex-col"
                >
                  {browserFrame}

                  {/* Calm Caption Row Below Frame */}
                  <div className="mt-5 flex flex-wrap items-start justify-between gap-4 px-1">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2.5">
                        <span dir="ltr" className="tnum font-mono text-xs text-muted">
                          {project.index}
                        </span>
                        <h3 className="text-xl font-semibold text-ink">
                          <Link
                            href={localeHref(lang, `/project/${project.slug}`)}
                            dir="ltr"
                            className="transition-colors hover:text-cobalt-sky"
                          >
                            {project.name}
                          </Link>
                        </h3>
                      </div>
                      <p className="mt-1.5 max-w-xl text-sm text-secondary">
                        {project.tagline[lang]}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        {project.categories.map((cat) => FILTER_LABEL[cat][lang]).join(" · ")}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 pt-1">
                      {project.metrics.load && (
                        <span dir="ltr" className="tnum font-mono text-xs text-muted">
                          {project.metrics.load}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setDrawerViewport("desktop");
                          setDrawerProject(project);
                        }}
                        className="cursor-pointer rounded-full border border-white/[0.1] px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-white/[0.06]"
                      >
                        {copy.quickView}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 && (
          <p className="mt-12 border-t border-white/[0.08] py-12 text-center text-sm text-muted">
            {copy.empty}
          </p>
        )}
      </div>

      {/* Slide-Over Project Inspector Drawer */}
      <AnimatePresence>
        {drawerProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={drawerProject.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setDrawerProject(null)}
            className="fixed inset-0 z-[85] flex justify-end bg-obsidian/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: lang === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: lang === "ar" ? "-100%" : "100%" }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-2xl flex-col overflow-y-auto border-s border-white/[0.08] bg-carbon p-6 text-ink shadow-2xl sm:p-8"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div className="min-w-0">
                  <span dir="ltr" className="tnum font-mono text-xs text-muted">
                    {drawerProject.index} / {pad2(PROJECTS.length)}
                  </span>
                  <h3 dir="ltr" className="truncate text-2xl font-semibold text-ink">
                    {drawerProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerProject(null)}
                  aria-label={copy.close}
                  className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] text-secondary hover:text-ink"
                >
                  <X className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <span dir="ltr" className="tnum font-mono text-xs text-muted">
                  {drawerProject.metrics.score && (
                    <span className="text-emerald">{drawerProject.metrics.score}</span>
                  )}
                  {drawerProject.metrics.score && drawerProject.metrics.load && " · "}
                  {drawerProject.metrics.load}
                </span>
                <div className="inline-flex rounded-full border border-white/[0.1] bg-obsidian p-0.5">
                  <button
                    type="button"
                    aria-label={copy.desktop}
                    aria-pressed={drawerViewport === "desktop"}
                    onClick={() => setDrawerViewport("desktop")}
                    className={cn(
                      "cursor-pointer rounded-full px-3 py-1 text-xs font-medium",
                      drawerViewport === "desktop" ? "bg-white/[0.12] text-ink" : "text-muted"
                    )}
                  >
                    <Monitor className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label={copy.mobile}
                    aria-pressed={drawerViewport === "mobile"}
                    onClick={() => setDrawerViewport("mobile")}
                    className={cn(
                      "cursor-pointer rounded-full px-3 py-1 text-xs font-medium",
                      drawerViewport === "mobile" ? "bg-white/[0.12] text-ink" : "text-muted"
                    )}
                  >
                    <Smartphone className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="bezel-outer mt-4">
                <div className="bezel-inner flex items-center justify-center overflow-hidden bg-[#0c0c0f] p-3">
                  <Image
                    src={drawerProject.image}
                    alt={drawerProject.imageAlt[lang]}
                    width={1200}
                    height={750}
                    unoptimized={projectImageUnoptimized(drawerProject.image)}
                    className={cn(
                      "object-cover object-top",
                      drawerViewport === "mobile"
                        ? "aspect-[9/16] w-[210px] rounded-[20px] ring-1 ring-white/[0.12]"
                        : "aspect-[16/10] w-full rounded-xl"
                    )}
                  />
                </div>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <p className="text-xs font-medium text-muted">{copy.challenge}</p>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {drawerProject.challenge[lang]}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted">{copy.solution}</p>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {drawerProject.solution[lang]}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted">{copy.highlights}</p>
                  <ul className="mt-3 space-y-2.5">
                    {drawerProject.strengths.map((s) => (
                      <li key={s.en} className="flex items-start gap-2.5 text-sm text-ink">
                        <Check className="mt-0.5 size-4 shrink-0 text-cobalt-sky" strokeWidth={1.5} aria-hidden="true" />
                        <span>{s[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-white/[0.08] pt-6">
                <Link
                  href={localeHref(lang, `/project/${drawerProject.slug}`)}
                  onClick={() => setDrawerProject(null)}
                  className="group flex h-12 w-full items-center justify-between rounded-full bg-ink pe-1.5 ps-6 text-sm font-medium text-obsidian"
                >
                  <span>{copy.fullCase}</span>
                  <span className="flex size-9 items-center justify-center rounded-full bg-obsidian/10">
                    <ForwardArrow className="size-4" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  {drawerProject.liveUrl && (
                    <a
                      href={drawerProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full border border-white/[0.1] text-xs font-medium text-ink hover:bg-white/[0.05]"
                    >
                      {copy.liveSite}
                      <ExternalLink className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </a>
                  )}
                  <Link
                    href={similarBriefHref(drawerProject.slug)}
                    onClick={() => setDrawerProject(null)}
                    className={cn(
                      "inline-flex h-11 items-center justify-center rounded-full border border-white/[0.1] text-xs font-medium text-ink hover:bg-white/[0.05]",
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
