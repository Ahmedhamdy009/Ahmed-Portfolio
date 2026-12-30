"use client";

import { METRICS } from "@/data/portfolio-data";
import { CountUp, useLang } from "@/components/MotionPrimitives";
import { cn, pad2 } from "@/lib/utils";

const COPY = {
  ar: { label: "أرقام من الموقع الحالي كما هي" },
  en: { label: "Figures carried over from the current site as-is" },
} as const;

function splitMetric(value: string) {
  const match = /^(\d+)(.*)$/.exec(value);
  return match ? { number: Number(match[1]), suffix: match[2] } : { number: 0, suffix: value };
}

/**
 * Cobalt signal band. Three cells keep the band colour; the verified
 * performance figure inverts to paper with an emerald numeral.
 */
export default function MetricsBand() {
  const lang = useLang();

  return (
    <section aria-label={COPY[lang].label} className="relative overflow-hidden bg-cobalt text-white">
      <div className="shell">
        <div className="grid grid-cols-2 gap-px bg-white/20 lg:grid-cols-4">
          {METRICS.map((metric, index) => {
            const verified = metric.tone === "verified";
            const { number, suffix } = splitMetric(metric.value);
            return (
              <div
                key={metric.value + index}
                className={cn(
                  "flex min-h-[11.5rem] flex-col justify-between gap-6 px-5 py-7 sm:px-7 md:min-h-[13.5rem] md:py-9",
                  verified ? "bg-canvas text-ink" : "bg-cobalt text-white"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <p
                    className={cn(
                      "max-w-[15rem] text-sm font-medium leading-6",
                      verified ? "text-ink/75" : "text-white/80"
                    )}
                  >
                    {metric.label[lang]}
                  </p>
                  <span
                    className={cn(
                      "shrink-0 font-mono text-[10px] tracking-[0.12em]",
                      verified ? "text-ink/60" : "text-white/70"
                    )}
                    dir="ltr"
                  >
                    M.{pad2(index + 1)}
                  </span>
                </div>

                <span
                  dir="ltr"
                  className={cn(
                    "font-mono text-5xl font-semibold leading-none tracking-[-0.04em] sm:text-6xl lg:text-[4.25rem]",
                    verified ? "text-emerald-ink" : "text-white"
                  )}
                >
                  <CountUp value={number} suffix={suffix} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
