"use client";

import { SKILL_GROUPS, TICKER_ITEMS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";

const MANIFESTO = {
  ar: [
    "تطوير ووردبريس مخصص",
    "متاجر WooCommerce سريعة",
    "واجهات React وFrontend حديثة",
    "هدف Core Web Vitals 95+",
    "تحويل Figma إلى كود نظيف",
    "تهيئة Technical SEO شاملة",
  ],
  en: [
    "Custom WordPress Builds",
    "High-Speed WooCommerce",
    "Modern Frontend & UI/UX",
    "Core Web Vitals 95+ Target",
    "Pixel-Accurate Figma to WP",
    "Technical SEO & Schema",
  ],
} as const;

const COPY = {
  ar: {
    label: "الأدوات والمهارات الأساسية",
    count: "25 مهارة وأداة",
  },
  en: {
    label: "Core engineering stack & toolkit",
    count: "25 skills & tools",
  },
} as const;

/**
 * Dual kinetic band matching the flagship dark/light cadence:
 * 1) Dark obsidian manifesto ticker alternating solid white & outlined type.
 * 2) Clean white dual-row scrolling marquee of Ahmed's real skills & tools.
 */
export default function MetricsBand() {
  const lang = useLang();
  const words = MANIFESTO[lang];
  const copy = COPY[lang];

  const rowA = TICKER_ITEMS.slice(0, 7);
  const rowB = SKILL_GROUPS.flatMap((g) => g.skills).slice(0, 12);

  return (
    <section
      aria-label={copy.label}
      className="marquee-pause overflow-hidden border-y border-white/10 bg-carbon text-white"
    >
      {/* Kinetic Dark Manifesto Ticker */}
      <div dir="ltr" className="overflow-hidden border-b border-white/10 py-4">
        <div className="animate-marquee-ticker items-center gap-10 whitespace-nowrap">
          {[...words, ...words, ...words].map((word, i) => (
            <span
              key={`${word}-${i}`}
              aria-hidden={i >= words.length ? true : undefined}
              className="inline-flex items-center gap-10"
            >
              <span
                dir={lang === "ar" ? "rtl" : "ltr"}
                className={
                  i % 2 === 0
                    ? "text-lg font-black text-white sm:text-3xl"
                    : "stroke-white text-lg font-black sm:text-3xl"
                }
              >
                {word}
              </span>
              <span className="inline-block size-2.5 shrink-0 rotate-45 bg-cobalt-sky" />
            </span>
          ))}
        </div>
      </div>

      {/* Crisp White Dual-Row Tech Stack Marquee */}
      <div className="space-y-3.5 overflow-hidden bg-white py-6 text-ink">
        <div className="shell flex items-center justify-between gap-4 text-xs font-bold text-muted">
          <span>{copy.label}</span>
          <span className="font-mono text-cobalt">{copy.count}</span>
        </div>

        <div dir="ltr" className="marquee-fade overflow-hidden">
          <div className="animate-marquee-slow items-center gap-3.5 px-4">
            {[...rowA, ...rowA, ...rowA].map((item, idx) => (
              <div
                key={`a-${item}-${idx}`}
                aria-hidden={idx >= rowA.length ? true : undefined}
                className="flex h-12 shrink-0 items-center gap-2.5 rounded-xl border border-hairline-strong bg-canvas px-5 font-mono text-xs font-semibold text-ink transition-colors hover:border-cobalt/50 hover:text-cobalt"
              >
                <span className="size-1.5 rounded-full bg-cobalt" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div dir="ltr" className="marquee-fade overflow-hidden">
          <div className="animate-marquee-reverse items-center gap-3.5 px-4">
            {[...rowB, ...rowB, ...rowB].map((item, idx) => (
              <div
                key={`b-${item}-${idx}`}
                aria-hidden={idx >= rowB.length ? true : undefined}
                className="flex h-11 shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-obsidian px-4 font-mono text-[11px] font-semibold text-white/90 transition-colors hover:border-cobalt-sky/60"
              >
                <span className="size-1.5 rounded-full bg-cobalt-sky" aria-hidden="true" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
