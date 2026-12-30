"use client";

import { TICKER_ITEMS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";

const COPY = {
  ar: {
    label: "التقنيات المستخدمة في كل مشروع",
  },
  en: {
    label: "Core technologies shipped across builds",
  },
} as const;

/**
 * Minimal, razor-clean single-row scrolling stack strip bridging the dark studio
 * hero and the light porcelain capability bento.
 */
export default function MetricsBand() {
  const lang = useLang();

  return (
    <section
      aria-label={COPY[lang].label}
      className="marquee-pause border-y border-white/10 bg-carbon py-4 text-white"
    >
      <div dir="ltr" className="marquee-fade overflow-hidden">
        <div className="animate-marquee-slow items-center gap-8 px-4">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              aria-hidden={idx >= TICKER_ITEMS.length ? true : undefined}
              className="inline-flex shrink-0 items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors hover:text-cobalt-sky"
            >
              <span className="size-1.5 rounded-full bg-cobalt-sky/75" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
