"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { PROCESS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "منهجية العمل",
    title: "أربع مراحل واضحة حتى التسليم",
    prev: "السابق",
    next: "التالي",
  },
  en: {
    eyebrow: "Process",
    title: "Four clear stages to handover",
    prev: "Previous",
    next: "Next",
  },
} as const;

export default function ProcessTimeline() {
  const lang = useLang();
  const copy = COPY[lang];
  const [active, setActive] = useState(0);
  const current = PROCESS[active];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;

  return (
    <section
      id="process"
      className="scroll-mt-24 border-t border-white/[0.07] bg-carbon py-24 lg:py-32"
    >
      <div className="shell">
        <header className="mb-12 max-w-xl">
          <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
          <h2
            className={cn(
              "mt-3 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]",
              lang === "en" && "tracking-[-0.025em]"
            )}
          >
            {copy.title}
          </h2>
        </header>

        {/* Horizontal Tab Stepper */}
        <div role="tablist" aria-label={copy.eyebrow} className="grid grid-cols-2 border-b border-white/[0.08] md:grid-cols-4">
          {PROCESS.map((stage, idx) => {
            const isActive = idx === active;
            return (
              <button
                key={stage.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(idx)}
                className={cn(
                  "relative cursor-pointer px-3 py-5 text-start transition-colors sm:px-5",
                  isActive ? "text-ink" : "text-muted hover:text-secondary"
                )}
              >
                <span dir="ltr" className="tnum font-mono text-xs text-muted">
                  {stage.index}
                </span>
                <p className="mt-1.5 text-sm font-medium sm:text-base">{stage.title[lang]}</p>
                {stage.duration && (
                  <p className="mt-1 text-xs text-muted">{stage.duration[lang]}</p>
                )}
                {isActive && (
                  <motion.span
                    layoutId="process-active-line"
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-cobalt-sky"
                    transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Double-Bezel Detail Stage */}
        <div className="bezel-outer mt-8">
          <div className="bezel-inner p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                className="grid grid-cols-1 gap-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <span dir="ltr" className="tnum font-mono text-xs text-cobalt-sky">
                    {current.index} / 0{PROCESS.length}
                  </span>
                  <h3 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
                    {current.title[lang]}
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
                    {current.description[lang]}
                  </p>

                  <div className="mt-8 flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={active === 0}
                      onClick={() => setActive((p) => Math.max(0, p - 1))}
                      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.1] px-4 text-xs font-medium text-ink transition-colors hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <BackArrow className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                      {copy.prev}
                    </button>
                    <button
                      type="button"
                      disabled={active === PROCESS.length - 1}
                      onClick={() => setActive((p) => Math.min(PROCESS.length - 1, p + 1))}
                      className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-ink px-4 text-xs font-medium text-obsidian transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      {copy.next}
                      <ForwardArrow className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-6 lg:col-span-5 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-0">
                  <p className="text-xs font-medium text-muted">{current.deliverablesLabel[lang]}</p>
                  <ul className="mt-4 space-y-3">
                    {current.deliverables.map((item) => (
                      <li key={item.en} className="flex items-start gap-2.5 text-sm text-ink">
                        <Check className="mt-0.5 size-4 shrink-0 text-cobalt-sky" strokeWidth={1.5} aria-hidden="true" />
                        <span>{item[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
