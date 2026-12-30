"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Check,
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
    index: "03",
    eyebrow: "منهجية العمل",
    title: "من الفكرة إلى الإطلاق في أربع مراحل",
    desc: "كل مشروع يمشي على مسار واضح: نطاق محدد، تصميم مُعتمد، تطوير نظيف، ثم فحص وإطلاق وتسليم. لا مفاجآت ولا خطوات غامضة.",
    meta: "PROCESS / 04 STAGES",
  },
  en: {
    index: "03",
    eyebrow: "Process",
    title: "From brief to launch in four stages",
    desc: "Every project follows a clear path: a defined scope, an approved design, clean development, then QA, launch, and handover. No surprises, no mysterious steps.",
    meta: "PROCESS / 04 STAGES",
  },
} as const;

/**
 * Four-column process board on paper. A cobalt rail tracks reading progress
 * across the board with a single compositor-only transform.
 */
export default function ProcessTimeline() {
  const lang = useLang();
  const copy = COPY[lang];
  const reduced = useReducedMotion();
  const boardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: boardRef,
    offset: ["start 78%", "end 62%"],
  });
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="section-pad scroll-mt-20 border-b border-hairline bg-paper">
      <div className="shell">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <span className="size-2.5 shrink-0 bg-cobalt" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
              dir="ltr"
            >
              {copy.meta}
            </span>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2
              className={cn(
                "text-4xl font-bold leading-[1.18] text-ink sm:text-5xl lg:col-span-7 lg:text-[3.5rem] lg:leading-[1.14]",
                lang === "en" && "tracking-[-0.035em]"
              )}
            >
              {copy.title}
            </h2>
            <p className="max-w-md text-base leading-8 text-muted lg:col-span-5 lg:justify-self-end">
              {copy.desc}
            </p>
          </div>
        </header>

        <div ref={boardRef} className="relative mt-10 md:mt-14">
          <div aria-hidden="true" className="relative h-[3px] w-full overflow-hidden bg-ink/10">
            <motion.div
              style={{
                scaleX: reduced ? 1 : lineScaleX,
                transformOrigin: lang === "ar" ? "100% 50%" : "0% 50%",
              }}
              className="h-full w-full bg-cobalt"
            />
          </div>

          <ol className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {PROCESS.map((stage) => {
              const StageIcon = STAGE_ICONS[stage.icon];
              return (
                <li
                  key={stage.index}
                  className="flex min-w-0 flex-col border-t-2 border-ink pt-6 lg:border-t-0 lg:pt-0"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      dir="ltr"
                      className="font-mono text-5xl font-semibold leading-none tracking-[-0.03em] text-ink md:text-6xl"
                    >
                      {stage.index}
                    </span>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-canvas text-cobalt">
                      <StageIcon className="size-5" aria-hidden="true" />
                    </span>
                  </div>

                  {stage.duration && (
                    <p className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-ink/25 px-3 py-1 text-xs font-medium text-ink">
                      <Clock className="size-3.5 text-cobalt" aria-hidden="true" />
                      {stage.duration[lang]}
                    </p>
                  )}

                  <h3
                    className={cn(
                      "mt-4 text-xl font-bold leading-snug text-ink md:text-[1.4rem]",
                      lang === "en" && "tracking-[-0.015em]"
                    )}
                  >
                    {stage.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-8 text-muted">{stage.description[lang]}</p>

                  <div className="mt-6 flex-1 border-t border-hairline-strong pt-4">
                    <p className="text-xs font-semibold text-cobalt">
                      {stage.deliverablesLabel[lang]}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {stage.deliverables.map((deliverable) => (
                        <li
                          key={deliverable.en}
                          className="flex items-start gap-2.5 text-sm leading-7 text-ink"
                        >
                          <Check
                            className="mt-1 size-4 shrink-0 text-cobalt"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span>{deliverable[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
