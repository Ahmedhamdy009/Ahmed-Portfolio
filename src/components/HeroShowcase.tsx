"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lock,
} from "lucide-react";
import { BRAND, HERO, METRICS, PROJECTS } from "@/data/portfolio-data";
import { CountUp, WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

// Showcase the 4 real WebP project screenshots inside the rotating hero browser.
const HERO_SLIDES = PROJECTS.filter((p) => !p.image.endsWith(".svg"));

const COPY = {
  ar: {
    headlineLead: "أحمد حمدي —",
    headlineHighlight: "ووردبريس",
    headlineEnd: "وواجهات أمامية",
    headlineSub: "سريعة ومتجاوبة ومهيأة لمحركات البحث",
    stackLine: ["WordPress", "WooCommerce", "Frontend & UI/UX"],
    waBtn: "واتساب مباشر",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع موقع أو متجر إلكتروني جديد.",
    freeNote: "موجز نطاق بدون التزام",
    allServices: "استكشف الخدمات",
    liveBadge: "مباشر",
    caseStudy: "دراسة الحالة",
    browseAll: "تصفح المشاريع السبعة",
    portraitTag: "مطور مستقل",
  },
  en: {
    headlineLead: "Ahmed Hamdy —",
    headlineHighlight: "WordPress",
    headlineEnd: "& Frontend",
    headlineSub: "Fast, responsive & SEO-ready builds",
    stackLine: ["WordPress", "WooCommerce", "Frontend & UI/UX"],
    waBtn: "Direct WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new website or store project.",
    freeNote: "Scope brief, no commitment",
    allServices: "Explore services",
    liveBadge: "Live",
    caseStudy: "Case study",
    browseAll: "Explore all 7 projects",
    portraitTag: "Independent Dev",
  },
} as const;

function splitMetric(value: string) {
  const match = /^(\d+)(.*)$/.exec(value);
  return match ? { number: Number(match[1]), suffix: match[2] } : { number: 0, suffix: value };
}

function getDomain(liveUrl?: string, slug?: string) {
  if (!liveUrl) return slug ?? "project.preview";
  try {
    return new URL(liveUrl).hostname.replace(/^www\./, "");
  } catch {
    return slug ?? "project.preview";
  }
}

export default function HeroShowcase() {
  const lang = useLang();
  const copy = COPY[lang];
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const current = HERO_SLIDES[active % HERO_SLIDES.length];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark bg-arch-dark bg-fine-noise relative flex min-h-[calc(100vh-108px)] w-full flex-col justify-between overflow-hidden text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient architectural glows & hairline vertical rules */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] top-[-12%] h-[600px] w-[600px] rounded-full bg-cobalt/20 blur-[170px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-16%] left-[4%] h-[480px] w-[480px] rounded-full bg-cobalt-deep/14 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-[8%] top-0 h-full w-px bg-gradient-to-b from-white/12 via-white/[0.03] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-[6%] top-0 h-full w-px bg-gradient-to-b from-cobalt/35 via-transparent to-transparent"
      />

      <div className="shell-wide relative z-10 flex flex-1 items-start pb-10 pt-8 lg:items-center lg:pb-12 lg:pt-10">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-14">
          {/* Editorial Copy + Portrait Badge */}
          <div className="space-y-5 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.05] p-1 pe-4 backdrop-blur-md"
            >
              <Image
                src={HERO.portrait.src}
                alt={HERO.portrait.alt[lang]}
                width={32}
                height={32}
                priority
                className="size-8 rounded-full object-cover object-top ring-1 ring-cobalt-sky/50"
              />
              <span className="flex items-center gap-2 text-xs font-semibold text-white/90">
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt-sky opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-cobalt-sky" />
                </span>
                {HERO.kicker[lang]}
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className={cn(
                "text-balance font-black text-white text-3xl sm:text-5xl xl:text-[52px]",
                lang === "en" ? "leading-[1.12] tracking-[-0.03em]" : "leading-[1.28]"
              )}
            >
              <span className="block">{copy.headlineLead}</span>
              <span className="mt-1 block">
                <span className="text-cobalt-sky">{copy.headlineHighlight}</span>{" "}
                <span className="inline-block border-b-4 border-cobalt pb-1 text-white">
                  {copy.headlineEnd}
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
            >
              {HERO.bio[lang]}
            </motion.p>

            {/* Quiet specialty line */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-white/80 sm:text-sm"
            >
              {copy.stackLine.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && <span className="text-white/30" aria-hidden="true">•</span>}
                  <span className="size-1.5 rounded-full bg-cobalt-sky" aria-hidden="true" />
                  <span dir="ltr">{item}</span>
                </span>
              ))}
            </motion.p>

            {/* Primary CTA + Calm Secondary */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center"
            >
              <Link
                href={localeHref(lang, "/#brief")}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-cobalt px-7 py-4 text-sm font-extrabold text-white shadow-[0_14px_40px_-10px_rgba(37,99,235,0.68)] transition-all hover:-translate-y-0.5 hover:bg-cobalt-deep sm:text-base"
              >
                <span>{HERO.secondaryCta[lang]}</span>
                <ForwardArrow
                  className={cn(
                    "size-5 transition-transform",
                    lang === "ar" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
                  )}
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={localeHref(lang, "/projects")}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-6 py-4 text-sm font-bold text-white transition-all hover:bg-white/[0.12]"
              >
                <span>{HERO.primaryCta[lang]}</span>
              </Link>
            </motion.div>

            {/* Quiet direct channels */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-white/75 sm:text-sm"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-bold text-emerald-300 transition-colors hover:text-emerald-200"
              >
                <WhatsAppIcon className="size-4" />
                <span>{copy.waBtn}</span>
              </a>
              <span className="text-white/25" aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-white/85">
                <CheckCircle2 className="size-3.5 text-cobalt-sky" aria-hidden="true" />
                {copy.freeNote}
              </span>
              <span className="text-white/25" aria-hidden="true">•</span>
              <Link
                href={localeHref(lang, "/#services")}
                className="inline-flex items-center gap-1 font-semibold text-white/85 transition-colors hover:text-white"
              >
                <span>{copy.allServices}</span>
                <ForwardArrow className="size-3.5 text-cobalt-soft" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          {/* Atomic Synced Rotating Browser Frame with REAL Project Screenshots */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="rounded-2xl bg-gradient-to-br from-white/22 via-white/5 to-cobalt/35 p-1.5 shadow-[0_32px_90px_-20px_rgba(0,0,0,0.95)]">
              <div className="overflow-hidden rounded-[13px] border border-white/10 bg-carbon">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.32 }}
                  >
                    {/* Browser Chrome Bar */}
                    <div className="flex h-10 items-center justify-between gap-3 border-b border-white/10 bg-[#121826] px-4">
                      <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                        <span className="size-2.5 rounded-full bg-cobalt-sky" />
                        <span className="size-2.5 rounded-full bg-white/25" />
                        <span className="size-2.5 rounded-full bg-white/15" />
                      </div>
                      <div
                        dir="ltr"
                        className="flex max-w-[280px] flex-1 items-center justify-center gap-1.5 truncate rounded-lg border border-white/10 bg-black/50 px-3 py-1 font-mono text-[11px] text-white/85"
                      >
                        <Lock className="size-3 shrink-0 text-emerald-400" aria-hidden="true" />
                        <span className="truncate">{getDomain(current.liveUrl, current.slug)}</span>
                      </div>
                      {current.liveUrl ? (
                        <a
                          href={current.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-white/80 transition-colors hover:text-white"
                        >
                          <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                          <span className="hidden sm:inline">{copy.liveBadge}</span>
                          <ExternalLink className="size-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="shrink-0 font-mono text-[10px] text-white/55" dir="ltr">
                          {current.index}
                        </span>
                      )}
                    </div>

                    {/* Crisp Project Preview Frame */}
                    <Link
                      href={localeHref(lang, `/project/${current.slug}`)}
                      className="group relative block aspect-[16/10] overflow-hidden bg-[#0a0f1c]"
                    >
                      <Image
                        src={current.image}
                        alt={current.imageAlt[lang]}
                        width={1200}
                        height={750}
                        priority={active === 0}
                        sizes="(min-width: 1024px) 680px, 100vw"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </Link>

                    {/* Clean Footer Caption Bar (below screenshot — zero overlap!) */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#101624] px-4 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="size-2 shrink-0 rounded-full bg-cobalt-sky" aria-hidden="true" />
                        <p dir="ltr" className="truncate text-sm font-extrabold text-white">
                          {current.name}
                        </p>
                        <span className="hidden truncate text-xs text-white/60 sm:inline">
                          {current.tagline[lang]}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span
                          dir="ltr"
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-300"
                        >
                          {current.metrics.score}
                          <span className="text-white/40">·</span>
                          <Clock className="size-3" aria-hidden="true" />
                          {current.metrics.load}
                        </span>
                        <Link
                          href={localeHref(lang, `/project/${current.slug}`)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-cobalt-soft transition-colors hover:text-white"
                        >
                          {copy.caseStudy}
                          <ForwardArrow className="size-3" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Interactive Switcher Pills */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {HERO_SLIDES.map((proj, idx) => (
                  <button
                    key={proj.slug}
                    type="button"
                    aria-pressed={active === idx}
                    onClick={() => setActive(idx)}
                    className={cn(
                      "cursor-pointer rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all",
                      active === idx
                        ? "bg-cobalt text-white shadow-md shadow-cobalt/35"
                        : "border border-white/12 bg-white/[0.05] text-white/75 hover:border-white/25 hover:text-white"
                    )}
                    dir="ltr"
                  >
                    {proj.name}
                  </button>
                ))}
              </div>
              <Link
                href={localeHref(lang, "/projects")}
                className="inline-flex items-center gap-1 text-xs font-bold text-white/75 transition-colors hover:text-cobalt-soft"
              >
                {copy.browseAll}
                <ForwardArrow className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Glass KPI Strip */}
      <div className="relative z-10 w-full border-t border-white/10 bg-white/[0.03] backdrop-blur-md">
        <div className="shell-wide grid grid-cols-2 gap-6 py-6 lg:grid-cols-4 lg:gap-10">
          {METRICS.map((metric, idx) => {
            const { number, suffix } = splitMetric(metric.value);
            const verified = metric.tone === "verified";
            return (
              <div
                key={metric.value + idx}
                className={cn(
                  "ps-4",
                  idx === 0 ? "border-s-2 border-cobalt-sky" : "border-s border-white/15"
                )}
              >
                <div
                  dir="ltr"
                  className={cn(
                    "font-mono text-3xl font-extrabold leading-none sm:text-4xl",
                    verified ? "text-emerald-400" : "text-white"
                  )}
                >
                  <CountUp value={number} suffix={suffix} />
                </div>
                <p className="mt-1.5 text-xs text-white/75 sm:text-sm">{metric.label[lang]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
