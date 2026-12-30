"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Code2,
  FileCheck2,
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
    eyebrow: "منهجية العمل والتسليم",
    titleLine1: "4 مراحل واضحة",
    titleLine2: "من الفكرة حتى الإطلاق",
    desc: "كل مشروع يتبع خطوات هندسية واضحة ومخرجات موثقة قبل الانتقال للمرحلة التالية — بدون مفاجآت أو خطوات غامضة.",
    assuranceTag: "ضمان الجودة والتسليم",
    assuranceTitle: "تسليم منظم وتحكم كامل في موقعك بعد الإطلاق",
    assurancePoints: [
      "وثيقة متطلبات وخريطة موقع تقنية قبل البدء",
      "قالب مخصص بدون حشو إضافات مع تدقيق أداء",
      "فيديو شرح واضح لإدارة الموقع بسهولة",
    ],
  },
  en: {
    eyebrow: "Delivery methodology",
    titleLine1: "4 clear stages",
    titleLine2: "from brief to launch",
    desc: "Every project follows documented engineering milestones before moving forward — zero surprises, zero guesswork.",
    assuranceTag: "Quality & handover",
    assuranceTitle: "Structured delivery and full control after launch",
    assurancePoints: [
      "Requirements doc & technical sitemap upfront",
      "Custom theme, zero plugin bloat, performance audit",
      "Clear admin explainer video for easy updates",
    ],
  },
} as const;

/**
 * Scroll-linked vertical cobalt timeline (modeled on Kayan ProcessTimelineV2).
 */
export default function ProcessTimeline() {
  const lang = useLang();
  const copy = COPY[lang];
  const reduced = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      className="scroll-mt-28 border-b border-hairline bg-white py-20 sm:py-24"
    >
      <div className="shell">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Sticky Editorial Title + Dark Assurance Card */}
          <div className="space-y-6 lg:sticky lg:top-32 lg:col-span-4">
            <p className="flex items-center gap-2 text-xs font-extrabold text-cobalt">
              <span className="h-[2px] w-8 bg-cobalt" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h2
              className={cn(
                "text-3xl font-black leading-[1.22] text-ink sm:text-[40px]",
                lang === "en" && "tracking-[-0.03em]"
              )}
            >
              <span className="block">{copy.titleLine1}</span>
              <span className="block text-cobalt">{copy.titleLine2}</span>
            </h2>
            <p className="text-base leading-relaxed text-muted">{copy.desc}</p>

            <div className="on-dark space-y-4 rounded-2xl border border-white/10 bg-obsidian p-6 text-white shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cobalt-soft">{copy.assuranceTag}</span>
                <FileCheck2 className="size-5 text-cobalt-sky" aria-hidden="true" />
              </div>
              <p className="text-base font-extrabold leading-snug">{copy.assuranceTitle}</p>
              <ul className="space-y-2.5 pt-1 text-xs text-white/80">
                {copy.assurancePoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cobalt-sky" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Scroll-linked Vertical Cobalt Rail */}
          <div
            ref={railRef}
            className="relative ps-10 sm:ps-14 lg:col-span-8"
          >
            <div
              aria-hidden="true"
              className="absolute bottom-3 start-[11px] top-3 w-[2px] bg-paper sm:start-[15px]"
            />
            <motion.div
              aria-hidden="true"
              style={{ scaleY: reduced ? 1 : lineScaleY, transformOrigin: "50% 0%" }}
              className="absolute bottom-3 start-[11px] top-3 w-[2px] bg-cobalt sm:start-[15px]"
            />

            <ol className="space-y-6 sm:space-y-7">
              {PROCESS.map((stage, idx) => {
                const Icon = STAGE_ICONS[stage.icon];
                return (
                  <motion.li
                    key={stage.index}
                    initial={{ opacity: 0, x: lang === "ar" ? -18 : 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.04 }}
                    className="group relative"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute start-[-40px] top-6 flex size-6 items-center justify-center rounded-full border-2 border-cobalt bg-white shadow-sm sm:start-[-56px] sm:size-8"
                    >
                      <span className="size-2 rounded-full bg-cobalt sm:size-2.5" />
                    </span>

                    <div className="rounded-2xl border border-hairline-strong bg-canvas p-6 transition-all duration-300 group-hover:border-cobalt/50 group-hover:bg-white group-hover:shadow-xl">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex size-10 items-center justify-center rounded-xl border border-hairline-strong bg-white text-cobalt transition-colors group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white">
                            <Icon className="size-5" aria-hidden="true" />
                          </span>
                          <span
                            dir="ltr"
                            className="font-mono text-2xl font-black text-muted transition-colors group-hover:text-cobalt"
                          >
                            {stage.index}
                          </span>
                        </div>
                        {stage.duration && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-white px-3 py-1 text-[11px] font-bold text-ink">
                            <Clock className="size-3.5 text-cobalt" aria-hidden="true" />
                            {stage.duration[lang]}
                          </span>
                        )}
                      </div>

                      <h3 className="mb-2 text-xl font-black text-ink sm:text-2xl">
                        {stage.title[lang]}
                      </h3>
                      <p className="max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                        {stage.description[lang]}
                      </p>

                      <div className="mt-4 border-t border-hairline pt-4">
                        <p className="mb-2 text-xs font-bold text-cobalt">
                          {stage.deliverablesLabel[lang]}
                        </p>
                        <ul className="space-y-1.5">
                          {stage.deliverables.map((item) => (
                            <li
                              key={item.en}
                              className="flex items-start gap-2 text-xs font-semibold text-ink sm:text-sm"
                            >
                              <CheckCircle2
                                className="mt-0.5 size-4 shrink-0 text-cobalt"
                                aria-hidden="true"
                              />
                              <span>{item[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
