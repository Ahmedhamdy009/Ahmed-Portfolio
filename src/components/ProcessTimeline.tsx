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

export default function ProcessTimeline() {
  const lang = useLang();
  const copy = COPY[lang];
  const reduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 70%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="section-pad scroll-mt-20 border-b border-hairline">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Sticky chapter opener */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <header className="border-t border-hairline-strong pt-5">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-cobalt" dir="ltr">
                  {copy.index}
                </span>
                <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
                <span className="text-xs font-medium text-muted">{copy.eyebrow}</span>
              </div>
              <h2
                className={cn(
                  "mt-4 text-3xl font-bold leading-[1.2] text-ink md:text-[2.6rem] md:leading-[1.15]",
                  lang === "en" && "tracking-[-0.025em]"
                )}
              >
                {copy.title}
              </h2>
              <p className="mt-5 max-w-md text-sm leading-8 text-muted md:text-base">
                {copy.desc}
              </p>
            </header>

            <div className="mt-8 hidden rounded-lg border border-hairline bg-surface p-5 lg:block">
              <p className="font-mono text-[11px] tracking-[0.12em] text-muted" dir="ltr">
                {copy.meta}
              </p>
              <ol className="mt-4 space-y-3">
                {PROCESS.map((stage) => (
                  <li key={stage.index} className="flex items-center gap-3 text-sm">
                    <span className="font-mono text-[11px] text-cobalt" dir="ltr">
                      {stage.index}
                    </span>
                    <span className="font-medium text-ink">{stage.title[lang]}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Scroll-driven timeline */}
        <div ref={timelineRef} className="relative lg:col-span-8">
          <div
            aria-hidden="true"
            className="absolute bottom-3 start-[19.5px] top-3 w-px bg-hairline-strong md:start-[23.5px]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: reduced ? 1 : lineScaleY, transformOrigin: "top" }}
            className="absolute bottom-3 start-[19.5px] top-3 w-px bg-cobalt md:start-[23.5px]"
          />

          <ol className="space-y-6 md:space-y-8">
            {PROCESS.map((stage) => {
              const StageIcon = STAGE_ICONS[stage.icon];
              return (
                <li key={stage.index} className="relative ps-14 md:ps-20">
                  <span
                    aria-hidden="true"
                    className="absolute start-0 top-0 flex size-10 items-center justify-center rounded-full border border-hairline-strong bg-surface font-mono text-xs font-semibold text-ink md:size-12"
                    dir="ltr"
                  >
                    {stage.index}
                  </span>

                  <div className="rounded-lg border border-hairline bg-surface p-5 sm:p-7 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="flex size-9 items-center justify-center rounded-md bg-cobalt-tint text-cobalt">
                        <StageIcon className="size-4" aria-hidden="true" />
                      </span>
                      <span
                        className="font-mono text-[11px] font-medium tracking-[0.12em] text-cobalt"
                        dir="ltr"
                      >
                        STAGE {stage.index}
                      </span>
                      {stage.duration && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-cobalt-tint px-2.5 py-1 text-xs font-medium text-cobalt">
                          <Clock className="size-3.5" aria-hidden="true" />
                          {stage.duration[lang]}
                        </span>
                      )}
                    </div>

                    <h3
                      className={cn(
                        "mt-3 text-xl font-bold text-ink md:text-2xl",
                        lang === "en" && "tracking-[-0.015em]"
                      )}
                    >
                      {stage.title[lang]}
                    </h3>
                    <p className="mt-3 max-w-2xl text-sm leading-8 text-muted md:text-[15px]">
                      {stage.description[lang]}
                    </p>

                    <div className="mt-6 border-t border-hairline pt-5">
                      <p className="text-xs font-medium text-muted">{stage.deliverablesLabel[lang]}</p>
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
