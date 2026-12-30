"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink, Monitor, Smartphone } from "lucide-react";
import { HERO, PROJECTS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, pad2 } from "@/lib/utils";

const HERO_SLIDES = PROJECTS.filter((p) => !p.image.endsWith(".svg"));

function hostLabel(liveUrl: string | undefined, fallback: string) {
  if (!liveUrl) return fallback;
  try {
    return new URL(liveUrl).hostname.replace(/^www\./, "");
  } catch {
    return fallback;
  }
}

const COPY = {
  ar: {
    title: "أحمد حمدي",
    subtitle: "أبني مواقع ومتاجر ووردبريس سريعة ونظيفة وسهلة الإدارة",
    primary: "ابدأ مشروعاً",
    secondary: "استعرض الأعمال",
    desktop: "حاسوب",
    mobile: "هاتف",
    live: "الموقع الحي",
    proof: [
      { value: "95+", label: "هدف PageSpeed", tone: "verified" },
      { value: "0", label: "حشو إضافات", tone: "plain" },
      { value: "100%", label: "تحكم العميل", tone: "plain" },
    ],
  },
  en: {
    title: "Ahmed Hamdy",
    subtitle: "Fast, clean WordPress & frontend builds built to last",
    primary: "Start a project",
    secondary: "View work",
    desktop: "Desktop",
    mobile: "Mobile",
    live: "Live site",
    proof: [
      { value: "95+", label: "PageSpeed target", tone: "verified" },
      { value: "0", label: "Plugin bloat", tone: "plain" },
      { value: "100%", label: "Client control", tone: "plain" },
    ],
  },
} as const;

export default function HeroShowcase() {
  const lang = useLang();
  const copy = COPY[lang];
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  const current = HERO_SLIDES[active % HERO_SLIDES.length];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="hero-title"
      className="hero-stage-light flex min-h-[100dvh] items-center bg-obsidian pb-16 pt-28 sm:pt-32 lg:pb-20"
    >
      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Calm Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-5"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-secondary">
              <span className="size-1.5 rounded-full bg-cobalt-sky" aria-hidden="true" />
              {HERO.kicker[lang]}
            </p>

            <h1
              id="hero-title"
              className={cn(
                "mt-5 text-balance font-semibold text-ink text-4xl sm:text-5xl lg:text-[3.75rem]",
                lang === "en" ? "leading-[1.06] tracking-[-0.03em]" : "leading-[1.18]"
              )}
            >
              {copy.title}
            </h1>

            <p className="mt-5 max-w-md text-lg leading-relaxed text-secondary sm:text-xl">
              {copy.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={localeHref(lang, "/#brief")}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink pe-1.5 ps-6 text-sm font-medium text-obsidian transition-transform duration-300 studio-ease active:scale-[0.98]"
              >
                <span>{copy.primary}</span>
                <span className="flex size-9 items-center justify-center rounded-full bg-obsidian/10 transition-transform duration-300 studio-ease group-hover:scale-105">
                  <ForwardArrow
                    className={cn(
                      "size-4 transition-transform duration-300 studio-ease",
                      lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"
                    )}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
              </Link>

              <Link
                href={localeHref(lang, "/projects")}
                className="inline-flex h-12 items-center rounded-full border border-white/[0.12] px-6 text-sm font-medium text-ink transition-colors duration-200 hover:bg-white/[0.05]"
              >
                {copy.secondary}
              </Link>
            </div>

            {/* Quiet Factual Proof Strip */}
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/[0.08] pt-6">
              {copy.proof.map((item) => (
                <div key={item.value + item.label}>
                  <dd
                    dir="ltr"
                    className={cn(
                      "tnum font-mono text-xl font-medium tracking-[-0.02em] sm:text-2xl",
                      item.tone === "verified" ? "text-emerald" : "text-ink"
                    )}
                  >
                    {item.value}
                  </dd>
                  <dt className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Single Monumental Realistic Browser Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
            className="lg:col-span-7"
          >
            <div
              className="bezel-outer"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
            >
              <div className="bezel-inner overflow-hidden">
                {/* Realistic Minimal Browser Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-[#14141b] px-3.5 py-2.5 sm:px-4">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-white/[0.16]" />
                    <span className="size-2.5 rounded-full bg-white/[0.11]" />
                    <span className="size-2.5 rounded-full bg-white/[0.07]" />
                  </div>

                  <Link
                    href={localeHref(lang, `/project/${current.slug}`)}
                    dir="ltr"
                    className="flex min-w-0 max-w-[230px] flex-1 items-center justify-center gap-2 rounded-md border border-white/[0.07] bg-obsidian/80 px-3 py-1 font-mono text-[11px] text-secondary transition-colors hover:border-white/[0.16] hover:text-ink sm:max-w-[290px]"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-emerald" aria-hidden="true" />
                    <span className="truncate">{hostLabel(current.liveUrl, current.slug)}</span>
                  </Link>

                  <div className="flex items-center gap-1.5">
                    <div className="inline-flex rounded-lg border border-white/[0.08] bg-obsidian p-0.5">
                      <button
                        type="button"
                        aria-label={copy.desktop}
                        aria-pressed={viewport === "desktop"}
                        onClick={() => setViewport("desktop")}
                        className={cn(
                          "cursor-pointer rounded-md p-1.5 transition-colors",
                          viewport === "desktop" ? "bg-white/[0.12] text-ink" : "text-muted hover:text-ink"
                        )}
                      >
                        <Monitor className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={copy.mobile}
                        aria-pressed={viewport === "mobile"}
                        onClick={() => setViewport("mobile")}
                        className={cn(
                          "cursor-pointer rounded-md p-1.5 transition-colors",
                          viewport === "mobile" ? "bg-white/[0.12] text-ink" : "text-muted hover:text-ink"
                        )}
                      >
                        <Smartphone className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>

                    {current.liveUrl && (
                      <a
                        href={current.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={copy.live}
                        title={copy.live}
                        className="inline-flex size-8 items-center justify-center rounded-lg border border-white/[0.08] text-secondary transition-colors hover:border-white/[0.2] hover:text-ink"
                      >
                        <ExternalLink className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Quiet Preview Stage */}
                <div className="flex min-h-[280px] items-center justify-center bg-[#0c0c10] p-3 sm:min-h-[410px] sm:p-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${current.slug}-${viewport}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                      className={cn(
                        "overflow-hidden bg-obsidian shadow-[0_18px_48px_-18px_rgba(0,0,0,0.9)]",
                        viewport === "mobile"
                          ? "w-[144px] rounded-[22px] p-1.5 ring-1 ring-white/[0.15] sm:w-[210px] sm:rounded-[24px]"
                          : "w-full rounded-xl ring-1 ring-white/[0.08]"
                      )}
                    >
                      <Link href={localeHref(lang, `/project/${current.slug}`)} className="block">
                        <Image
                          src={current.image}
                          alt={current.imageAlt[lang]}
                          width={1200}
                          height={750}
                          priority={active === 0}
                          sizes={viewport === "mobile" ? "240px" : "(min-width: 1024px) 740px, 95vw"}
                          className={cn(
                            "w-full object-cover object-top",
                            viewport === "mobile" ? "aspect-[9/16] rounded-[18px]" : "aspect-[16/10]"
                          )}
                        />
                      </Link>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Minimal Status Bar */}
                <div className="flex items-center justify-between gap-3 border-t border-white/[0.07] bg-carbon px-4 py-2.5 sm:px-5">
                  <Link
                    href={localeHref(lang, `/project/${current.slug}`)}
                    dir="ltr"
                    className="truncate text-sm font-medium text-ink transition-colors hover:text-cobalt-sky"
                  >
                    {current.name}
                  </Link>
                  <div className="flex shrink-0 items-center gap-3">
                    {(current.metrics.score || current.metrics.load) && (
                      <span dir="ltr" className="tnum font-mono text-xs text-muted">
                        {current.metrics.score && (
                          <span className="text-emerald">{current.metrics.score}</span>
                        )}
                        {current.metrics.score && current.metrics.load && " · "}
                        {current.metrics.load}
                      </span>
                    )}
                    <span dir="ltr" className="tnum hidden font-mono text-[11px] text-muted sm:inline">
                      {pad2(active + 1)} / {pad2(HERO_SLIDES.length)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet Slide Switcher Line */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 px-2">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = active === idx;
                return (
                  <button
                    key={slide.slug}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(idx)}
                    dir="ltr"
                    className={cn(
                      "cursor-pointer border-b pb-1 text-xs font-medium transition-colors duration-200",
                      isActive
                        ? "border-cobalt-sky text-ink"
                        : "border-transparent text-muted hover:text-secondary"
                    )}
                  >
                    {slide.name}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
