"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { METRICS, TICKER_ITEMS } from "@/data/portfolio-data";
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

export default function MetricsBand() {
  const lang = useLang();
  const reduced = useReducedMotion();
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInView = useInView(marqueeRef, { amount: 0.1 });

  return (
    <section aria-label={COPY[lang].label} className="relative overflow-hidden bg-obsidian text-white">
      <div className="shell">
        <div className="grid grid-cols-2 gap-px bg-dark-border lg:grid-cols-4">
          {METRICS.map((metric, index) => {
            const { number, suffix } = splitMetric(metric.value);
            return (
              <div key={metric.value + index} className="bg-obsidian px-5 py-8 sm:px-8 md:py-12">
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    dir="ltr"
                    className={cn(
                      "font-mono text-4xl font-semibold leading-none sm:text-5xl lg:text-[3.4rem]",
                      metric.tone === "verified" ? "text-emerald" : "text-white"
                    )}
                  >
                    <CountUp value={number} suffix={suffix} />
                  </span>
                  <span className="font-mono text-[10px] text-white/30" dir="ltr">
                    M.{pad2(index + 1)}
                  </span>
                </div>
                <p className="mt-4 max-w-[16rem] text-sm leading-6 text-white/65">{metric.label[lang]}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ticker — compositor-only transform, paused off-screen and on reduced motion */}
      <div
        ref={marqueeRef}
        aria-hidden="true"
        dir="ltr"
        className="relative overflow-hidden border-t border-dark-border py-4"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="marquee-track" data-paused={!marqueeInView || !!reduced}>
          {[0, 1].map((group) => (
            <div key={group} className="flex shrink-0 items-center">
              {TICKER_ITEMS.map((item) => (
                <div key={`${group}-${item}`} className="flex shrink-0 items-center">
                  <span className="whitespace-nowrap px-5 font-mono text-xs uppercase tracking-[0.14em] text-white/50">
                    {item}
                  </span>
                  <span className="size-1 shrink-0 bg-cobalt" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
