"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  Palette,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { PROCESS, type StageIcon } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const STAGE_ICONS: Record<StageIcon, LucideIcon> = {
  search: Search,
  palette: Palette,
  code: Code2,
  shield: ShieldCheck,
};

const COPY = {
  ar: {
    eyebrow: "خط سير التنفيذ",
    title: "أربع مراحل مترابطة من الفكرة حتى الإطلاق",
    prev: "المرحلة السابقة",
    next: "المرحلة التالية",
    stageOf: (n: number, total: number) => `المرحلة 0${n} من 0${total}`,
  },
  en: {
    eyebrow: "Execution pipeline",
    title: "Four connected stages from brief to launch",
    prev: "Previous stage",
    next: "Next stage",
    stageOf: (n: number, total: number) => `Stage 0${n} of 0${total}`,
  },
} as const;

/**
 * Interactive Horizontal Connected Pipeline Stepper (NOT Kayan's vertical rail).
 */
export default function ProcessTimeline() {
  const lang = useLang();
  const copy = COPY[lang];
  const [active, setActive] = useState(0);

  const current = PROCESS[active];
  const Icon = STAGE_ICONS[current.icon];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const BackArrow = lang === "ar" ? ArrowRight : ArrowLeft;
  const progressPct = ((active + 1) / PROCESS.length) * 100;

  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-hairline bg-canvas py-20 sm:py-24"
    >
      <div className="shell">
        <header className="mx-auto mb-12 max-w-2xl text-center">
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
            {copy.title}
          </h2>
        </header>

        {/* Horizontal Progress Bar & Connected Nodes */}
        <div className="relative">
          <div aria-hidden="true" className="mb-4 hidden h-1.5 w-full overflow-hidden rounded-full bg-paper md:block">
            <motion.div
              className="h-full rounded-full bg-gradient-to-l from-cobalt-sky to-cobalt"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div
            role="tablist"
            aria-label={copy.eyebrow}
            className="grid grid-cols-2 gap-3 md:grid-cols-4"
          >
            {PROCESS.map((stage, idx) => {
              const isActive = idx === active;
              const isDone = idx < active;
              const NodeIcon = STAGE_ICONS[stage.icon];
              return (
                <button
                  key={stage.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(idx)}
                  className={cn(
                    "group flex cursor-pointer flex-col items-start gap-3 rounded-2xl border p-4 text-start transition-all sm:p-5",
                    isActive
                      ? "border-cobalt bg-obsidian text-white shadow-xl"
                      : isDone
                        ? "border-cobalt/35 bg-white text-ink"
                        : "border-hairline-strong bg-white text-muted hover:border-cobalt/40 hover:text-ink"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-xl transition-colors",
                        isActive ? "bg-cobalt text-white" : isDone ? "bg-cobalt-tint text-cobalt-deep" : "bg-canvas text-muted"
                      )}
                    >
                      <NodeIcon className="size-4" aria-hidden="true" />
                    </span>
                    <span
                      dir="ltr"
                      className={cn(
                        "font-mono text-xs font-bold",
                        isActive ? "text-cobalt-sky" : "text-muted"
                      )}
                    >
                      {stage.index}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-black sm:text-base">{stage.title[lang]}</p>
                    {stage.duration && (
                      <p
                        className={cn(
                          "mt-0.5 font-mono text-[11px]",
                          isActive ? "text-white/70" : "text-muted"
                        )}
                      >
                        {stage.duration[lang]}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Milestone Detail Stage */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-hairline-strong bg-white shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-cobalt text-white shadow-lg shadow-cobalt/25">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span dir="ltr" className="font-mono text-xs font-bold text-cobalt">
                    {copy.stageOf(active + 1, PROCESS.length)}
                  </span>
                  {current.duration && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-xs font-bold text-ink ring-1 ring-hairline">
                      <Clock className="size-3.5 text-cobalt" aria-hidden="true" />
                      {current.duration[lang]}
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-2xl font-black text-ink sm:text-3xl">
                  {current.title[lang]}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {current.description[lang]}
                </p>

                <div className="mt-6 flex items-center gap-2">
                  <button
                    type="button"
                    disabled={active === 0}
                    onClick={() => setActive((p) => Math.max(0, p - 1))}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-hairline-strong px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-cobalt disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <BackArrow className="size-3.5" aria-hidden="true" />
                    {copy.prev}
                  </button>
                  <button
                    type="button"
                    disabled={active === PROCESS.length - 1}
                    onClick={() => setActive((p) => Math.min(PROCESS.length - 1, p + 1))}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-obsidian px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-cobalt disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {copy.next}
                    <ForwardArrow className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="rounded-2xl border border-hairline bg-canvas p-6 lg:col-span-5">
                <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.12em] text-cobalt">
                  {current.deliverablesLabel[lang]}
                </p>
                <ul className="space-y-3">
                  {current.deliverables.map((item) => (
                    <li
                      key={item.en}
                      className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-sm font-semibold text-ink shadow-xs ring-1 ring-hairline"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cobalt" aria-hidden="true" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
