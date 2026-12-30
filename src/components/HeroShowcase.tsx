"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Code2,
  ExternalLink,
  Monitor,
  Search,
  Smartphone,
} from "lucide-react";
import { BRAND, HERO, METRICS, PROJECTS } from "@/data/portfolio-data";
import SpotlightCard from "@/components/SpotlightCard";
import { CountUp, WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const HERO_SLIDES = PROJECTS.filter((p) => !p.image.endsWith(".svg"));

const CODE_SNIPPETS: Record<string, { file: string; lines: string[] }> = {
  "one-shop": {
    file: "inc/cart-drawer.php",
    lines: [
      "add_action('wp_ajax_ah_cart', 'render_cart');",
      "$total = WC()->cart->get_subtotal();",
      "if ($total >= 5000) apply_free_shipping();",
    ],
  },
  "aglow-shop": {
    file: "inc/ajax-filters.php",
    lines: [
      "register_rest_route('ah/v1', '/filter', [",
      "  'callback' => 'filter_wc_variants',",
      "  'permission_callback' => '__return_true',",
      "]);",
    ],
  },
  realtor: {
    file: "inc/cpt-property.php",
    lines: [
      "register_post_type('property', [",
      "  'supports' => ['title', 'thumbnail'],",
      "  'show_in_rest' => true,",
      "]);",
    ],
  },
  "velvet-aurelia": {
    file: "inc/booking-ticket.php",
    lines: [
      "function issue_table_ticket($booking_id) {",
      "  $code = wp_generate_password(8, false);",
      "  return update_field('ticket', $code, $booking_id);",
      "}",
    ],
  },
};

const COPY = {
  ar: {
    badge: "مطور ووردبريس وواجهات أمامية — AH.",
    h1Top: "مواقع ومتاجر إلكترونية",
    h1Bottom: "مُهندسة للسرعة والتجربة المتقدمة",
    ctaPrimary: "ابدأ مشروعك",
    ctaSecondary: "تصفح الأعمال",
    ctaCmd: "لوحة الأوامر",
    desktop: "حاسوب",
    mobile: "هاتف",
    live: "مباشر",
    caseStudy: "دراسة الحالة",
    gaugeLabel: "الأداء المعروض",
    loadLabel: "زمن التحميل",
    portraitRole: "مطور ووردبريس وواجهات أمامية",
  },
  en: {
    badge: "WordPress & Frontend Developer — AH.",
    h1Top: "Websites & stores",
    h1Bottom: "engineered for speed & craft",
    ctaPrimary: "Start a project",
    ctaSecondary: "Explore work",
    ctaCmd: "Command",
    desktop: "Desktop",
    mobile: "Mobile",
    live: "Live",
    caseStudy: "Case study",
    gaugeLabel: "Displayed score",
    loadLabel: "Load time",
    portraitRole: "WordPress & Frontend Dev",
  },
} as const;

function parseScore(score?: string) {
  const match = /^(\d+)/.exec(score ?? "");
  return match ? Math.min(100, Number(match[1])) : 95;
}

function splitMetric(value: string) {
  const match = /^(\d+)(.*)$/.exec(value);
  return match ? { number: Number(match[1]), suffix: match[2] } : { number: 0, suffix: value };
}

function ScoreRing({ score }: { score: number }) {
  const r = 34;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  return (
    <svg viewBox="0 0 84 84" className="size-20 shrink-0 -rotate-90" aria-hidden="true">
      <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="6" />
      <motion.circle
        key={score}
        cx="42"
        cy="42"
        r={r}
        fill="none"
        stroke="#10b981"
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Centered Monumental Headline + Full-Width Interactive Bento Studio Stage.
 * Completely distinct from Kayan's split agency hero.
 */
export default function HeroShowcase() {
  const lang = useLang();
  const copy = COPY[lang];
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile">("desktop");

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(id);
  }, [reduced]);

  const current = HERO_SLIDES[active % HERO_SLIDES.length];
  const scoreNum = parseScore(current.metrics.score);
  const snippet = CODE_SNIPPETS[current.slug] ?? CODE_SNIPPETS["one-shop"];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark bg-studio-dark relative overflow-hidden pb-16 pt-28 text-white sm:pb-20 sm:pt-32 lg:pt-36"
    >
      <div className="shell relative z-10">
        {/* Centered Flagship Headline Block */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-md"
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt-sky opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-cobalt-sky" />
            </span>
            <span>{copy.badge}</span>
          </motion.div>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className={cn(
              "mt-6 text-balance font-black text-white text-4xl sm:text-6xl lg:text-[4.25rem]",
              lang === "en" ? "leading-[1.06] tracking-[-0.035em]" : "leading-[1.2]"
            )}
          >
            <span className="block">{copy.h1Top}</span>
            <span className="mt-1 block bg-gradient-to-l from-cobalt-sky via-white to-cobalt-soft bg-clip-text text-transparent">
              {copy.h1Bottom}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            {HERO.bio[lang]}
          </motion.p>

          {/* Centered Action Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href={localeHref(lang, "/#brief")}
              className="group inline-flex h-12 items-center gap-2 rounded-xl bg-cobalt px-6 text-sm font-extrabold text-white shadow-[0_14px_40px_-10px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5 hover:bg-cobalt-deep"
            >
              <span>{copy.ctaPrimary}</span>
              <ForwardArrow className="size-4 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link
              href={localeHref(lang, "/projects")}
              className="inline-flex h-12 items-center rounded-xl border border-white/15 bg-white/[0.05] px-6 text-sm font-bold text-white transition-all hover:border-white/30 hover:bg-white/[0.1]"
            >
              {copy.ctaSecondary}
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("ah:open-cmd"))}
              className="hidden h-12 cursor-pointer items-center gap-2 rounded-xl border border-white/12 bg-carbon/80 px-4 text-xs font-bold text-white/75 transition-colors hover:border-cobalt-sky/60 hover:text-white sm:inline-flex"
            >
              <Search className="size-3.5 text-cobalt-sky" aria-hidden="true" />
              <span>{copy.ctaCmd}</span>
              <kbd dir="ltr" className="rounded border border-white/15 bg-black/50 px-1.5 py-0.5 font-mono text-[10px]">
                ⌘K
              </kbd>
            </button>
          </motion.div>
        </div>

        {/* Full-Width Interactive 12-Col Bento Studio Stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-4 lg:mt-16 lg:grid-cols-12"
        >
          {/* Main Interactive Device Showcase (8 cols) */}
          <SpotlightCard className="bento-ring flex flex-col rounded-3xl border border-white/10 bg-carbon/90 p-3 sm:p-4 lg:col-span-8">
            {/* Top Interactive Controls Bar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.slug}
                    type="button"
                    aria-pressed={active === idx}
                    onClick={() => setActive(idx)}
                    dir="ltr"
                    className={cn(
                      "cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-all",
                      active === idx
                        ? "bg-cobalt text-white shadow-md shadow-cobalt/40"
                        : "bg-white/[0.04] text-white/65 hover:bg-white/[0.08] hover:text-white"
                    )}
                  >
                    {slide.name}
                  </button>
                ))}
              </div>

              {/* Desktop / Mobile Live Switcher */}
              <div className="inline-flex rounded-lg border border-white/10 bg-black/50 p-0.5">
                <button
                  type="button"
                  aria-pressed={viewportMode === "desktop"}
                  onClick={() => setViewportMode("desktop")}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors",
                    viewportMode === "desktop" ? "bg-white text-obsidian" : "text-white/65 hover:text-white"
                  )}
                >
                  <Monitor className="size-3" aria-hidden="true" />
                  <span className="hidden sm:inline">{copy.desktop}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewportMode === "mobile"}
                  onClick={() => setViewportMode("mobile")}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors",
                    viewportMode === "mobile" ? "bg-white text-obsidian" : "text-white/65 hover:text-white"
                  )}
                >
                  <Smartphone className="size-3" aria-hidden="true" />
                  <span className="hidden sm:inline">{copy.mobile}</span>
                </button>
              </div>
            </div>

            {/* Live Viewport Stage */}
            <div className="relative flex min-h-[290px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/8 bg-[#070a12] p-3 sm:min-h-[380px] sm:p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.slug}-${viewportMode}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28 }}
                  className={cn(
                    "overflow-hidden rounded-xl border border-white/12 bg-obsidian shadow-2xl transition-all",
                    viewportMode === "mobile" ? "w-[220px] sm:w-[250px] rounded-[26px] border-2 border-white/20 p-1.5" : "w-full"
                  )}
                >
                  {viewportMode === "mobile" && (
                    <div className="mx-auto mb-1.5 h-1.5 w-14 rounded-full bg-white/20" aria-hidden="true" />
                  )}
                  <Image
                    src={current.image}
                    alt={current.imageAlt[lang]}
                    width={1200}
                    height={750}
                    priority={active === 0}
                    sizes={viewportMode === "mobile" ? "260px" : "(min-width: 1024px) 780px, 96vw"}
                    className={cn(
                      "w-full object-cover object-top",
                      viewportMode === "mobile" ? "aspect-[9/16] rounded-[18px]" : "aspect-[16/10]"
                    )}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stage Footer */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-2">
              <div className="min-w-0">
                <p dir="ltr" className="truncate text-sm font-black text-white">
                  {current.name}
                </p>
                <p className="truncate text-xs text-white/65">{current.tagline[lang]}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {current.liveUrl && (
                  <a
                    href={current.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-bold text-white/85 transition-colors hover:border-white hover:text-white"
                  >
                    <span className="size-1.5 rounded-full bg-emerald" aria-hidden="true" />
                    {copy.live}
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                )}
                <Link
                  href={localeHref(lang, `/project/${current.slug}`)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-extrabold text-obsidian transition-colors hover:bg-cobalt-tint"
                >
                  {copy.caseStudy}
                  <ForwardArrow className="size-3" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </SpotlightCard>

          {/* Stacked Right Bento Cards (4 cols) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            {/* Live Performance Gauge Card */}
            <SpotlightCard className="bento-ring flex items-center justify-between gap-4 rounded-3xl border border-white/10 bg-carbon/90 p-5">
              <div>
                <p className="text-xs font-bold text-white/60">{copy.gaugeLabel}</p>
                <p dir="ltr" className="mt-1 font-mono text-3xl font-black text-emerald">
                  {current.metrics.score}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-white/75" dir="ltr">
                  <Clock className="size-3.5 text-cobalt-sky" aria-hidden="true" />
                  {copy.loadLabel}: <strong className="text-white">{current.metrics.load}</strong>
                </p>
              </div>
              <ScoreRing score={scoreNum} />
            </SpotlightCard>

            {/* Live Architecture Snippet Card */}
            <SpotlightCard className="bento-ring flex flex-col justify-between rounded-3xl border border-white/10 bg-[#070b14] p-5">
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold text-cobalt-sky" dir="ltr">
                  <Code2 className="size-3.5" aria-hidden="true" />
                  {snippet.file}
                </span>
                <span dir="ltr" className="font-mono text-[10px] text-white/50">PHP</span>
              </div>
              <pre dir="ltr" className="overflow-x-auto font-mono text-[11px] leading-6 text-white/85">
                <code>
                  {snippet.lines.map((line, i) => (
                    <span key={i} className="block">
                      <span className="me-3 select-none text-white/30">{i + 1}</span>
                      {line}
                    </span>
                  ))}
                </code>
              </pre>
            </SpotlightCard>

            {/* Identity & Portrait Card */}
            <SpotlightCard className="bento-ring flex items-center justify-between gap-3 rounded-3xl border border-white/10 bg-gradient-to-br from-graphite to-carbon p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex min-w-0 items-center gap-3.5">
                <Image
                  src={HERO.portrait.src}
                  alt={HERO.portrait.alt[lang]}
                  width={56}
                  height={56}
                  priority
                  className="size-14 shrink-0 rounded-2xl object-cover object-top ring-2 ring-cobalt-sky/40"
                />
                <div className="min-w-0">
                  <p className="truncate text-base font-black text-white">{BRAND.name[lang]}</p>
                  <p className="truncate text-xs text-white/65">{copy.portraitRole}</p>
                </div>
              </div>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-dark text-white transition-colors hover:bg-emerald"
              >
                <WhatsAppIcon className="size-5" />
              </a>
            </SpotlightCard>
          </div>
        </motion.div>

        {/* Clean 4-Metric Bento Bar (Zero Agency Fluff) */}
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {METRICS.map((metric, idx) => {
            const { number, suffix } = splitMetric(metric.value);
            const verified = metric.tone === "verified";
            return (
              <div
                key={metric.value + idx}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 backdrop-blur-sm"
              >
                <div
                  dir="ltr"
                  className={cn(
                    "font-mono text-2xl font-black sm:text-3xl",
                    verified ? "text-emerald" : "text-white"
                  )}
                >
                  <CountUp value={number} suffix={suffix} />
                </div>
                <p className="mt-1 text-xs text-white/65">{metric.label[lang]}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
