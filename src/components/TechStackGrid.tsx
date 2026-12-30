"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { SKILL_GROUPS, TICKER_ITEMS } from "@/data/portfolio-data";
import { Reveal, useLang } from "@/components/MotionPrimitives";
import { cn, pad2 } from "@/lib/utils";

const COPY = {
  ar: {
    index: "04",
    eyebrow: "الأدوات والمهارات",
    meta: "25 SKILLS / 05 GROUPS",
    title: "25 مهارة وأداة في خمس مجموعات",
    desc: "من بناء الواجهات بـ HTML5 وModern CSS3 إلى ACF Pro وCore Web Vitals — المكدس التقني الكامل الذي تُبنى به المشاريع.",
    seoHelper: "Schema.org وJSON-LD وهيكلة عناوين دلالية.",
    itemsLabel: "عنصر",
  },
  en: {
    index: "04",
    eyebrow: "Skills & Tools",
    meta: "25 SKILLS / 05 GROUPS",
    title: "25 skills and tools across five groups",
    desc: "From HTML5 and modern CSS3 on the front end to ACF Pro and Core Web Vitals — the full technical toolkit behind every build.",
    seoHelper: "Schema.org, JSON-LD, and semantic heading structure.",
    itemsLabel: "items",
  },
} as const;

/** Desktop layout: 7+5 on the first row, then 4+4+4 on the second. */
const GROUP_ORDER = ["frontend", "wordpress", "performance", "workflow", "seo"] as const;
const DESKTOP_SPAN: Record<(typeof GROUP_ORDER)[number], string> = {
  frontend: "lg:col-span-7",
  wordpress: "lg:col-span-5",
  performance: "lg:col-span-4",
  workflow: "lg:col-span-4",
  seo: "lg:col-span-4",
};

const ORDERED_GROUPS = GROUP_ORDER.map((id) => SKILL_GROUPS.find((group) => group.id === id)).filter(
  (group): group is NonNullable<typeof group> => Boolean(group)
);

export default function TechStackGrid() {
  const lang = useLang();
  const copy = COPY[lang];
  const reduced = useReducedMotion();
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeInView = useInView(marqueeRef, { amount: 0.1 });

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="on-dark relative scroll-mt-20 overflow-hidden bg-obsidian text-white"
    >
      <div aria-hidden="true" className="obsidian-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="shell relative pt-20 md:pt-28">
        <header>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2.5 text-sm font-semibold text-white/85">
              <span className="size-2.5 shrink-0 bg-white" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <span
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45"
              dir="ltr"
            >
              {copy.meta}
            </span>
          </div>
          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h2
              id="stack-title"
              className={cn(
                "text-4xl font-bold leading-[1.14] text-white sm:text-5xl lg:col-span-7 lg:text-[3.5rem] lg:leading-[1.1]",
                lang === "en" && "tracking-[-0.035em]"
              )}
            >
              {copy.title}
            </h2>
            <p className="max-w-md text-base leading-8 text-white/60 lg:col-span-5 lg:justify-self-end">
              {copy.desc}
            </p>
          </div>
        </header>

        <Reveal className="mt-12 lg:mt-16">
          <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
            {ORDERED_GROUPS.map((group) => {
              const twoColumns = group.skills.length >= 6;
              return (
                <article
                  key={group.id}
                  className={cn(
                    "min-w-0",
                    DESKTOP_SPAN[group.id as (typeof GROUP_ORDER)[number]]
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3 border-b-2 border-white/25 pb-3">
                    <span
                      className="font-mono text-[11px] font-medium tracking-[0.12em] text-white/55"
                      dir="ltr"
                    >
                      {group.index}
                    </span>
                    <span className="flex items-baseline gap-1.5">
                      <span className="font-mono text-[11px] text-white/45" dir="ltr">
                        {pad2(group.skills.length)}
                      </span>
                      <span className="text-[11px] text-white/40">{copy.itemsLabel}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-white md:text-2xl">
                    {group.title[lang]}
                  </h3>

                  <ul className={cn("mt-4", twoColumns && "sm:grid sm:grid-cols-2 sm:gap-x-7")}>
                    {group.skills.map((skill, itemIndex) => (
                      <li
                        key={skill}
                        className="flex items-baseline gap-2.5 border-b border-white/[0.08] py-2.5"
                      >
                        <span className="font-mono text-[10px] text-white/30" dir="ltr">
                          {pad2(itemIndex + 1)}
                        </span>
                        <span className="font-mono text-[13px] leading-6 text-white/85" dir="ltr">
                          {skill}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {group.id === "seo" && (
                    <p className="mt-4 text-xs leading-6 text-white/50">{copy.seoHelper}</p>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>

      {/* Full-bleed ticker — compositor-only transform, paused off-screen & on reduced motion */}
      <div
        ref={marqueeRef}
        aria-hidden="true"
        dir="ltr"
        className="relative mt-16 overflow-hidden border-t border-white/10 py-5 md:mt-24"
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
                  <span className="whitespace-nowrap px-5 font-mono text-xs uppercase tracking-[0.16em] text-white/55">
                    {item}
                  </span>
                  <span className="size-1.5 shrink-0 bg-cobalt-tint" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
