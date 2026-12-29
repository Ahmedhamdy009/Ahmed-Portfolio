"use client";

import { SKILL_COUNT, SKILL_GROUPS } from "@/data/portfolio-data";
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
    itemsLabel: "أداة",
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

/** Desktop layout: 6+6 on the first row, then 4+5+3 to fill the 12-col grid. */
const GROUP_ORDER = ["frontend", "wordpress", "performance", "workflow", "seo"] as const;
const DESKTOP_SPAN: Record<(typeof GROUP_ORDER)[number], string> = {
  frontend: "lg:col-span-6",
  wordpress: "lg:col-span-6",
  performance: "lg:col-span-4",
  workflow: "lg:col-span-5",
  seo: "lg:col-span-3",
};

const ORDERED_GROUPS = GROUP_ORDER.map((id) => SKILL_GROUPS.find((group) => group.id === id)).filter(
  (group): group is NonNullable<typeof group> => Boolean(group)
);

export default function TechStackGrid() {
  const lang = useLang();
  const copy = COPY[lang];

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="section-pad relative scroll-mt-20 overflow-hidden bg-obsidian text-white"
    >
      <div aria-hidden="true" className="obsidian-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="shell relative">
        <header className="border-t border-white/15 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold text-white" dir="ltr">
                {copy.index}
              </span>
              <span className="h-px w-8 bg-white/25" aria-hidden="true" />
              <span className="text-xs font-medium text-white/60">{copy.eyebrow}</span>
            </div>
            <span className="font-mono text-[11px] text-white/40" dir="ltr">
              {copy.meta}
            </span>
          </div>

          <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2
              id="stack-title"
              className={cn(
                "text-3xl font-bold leading-[1.2] text-white md:text-[2.6rem] md:leading-[1.15]",
                lang === "en" && "tracking-[-0.025em]"
              )}
            >
              {copy.title}
            </h2>
            <p className="max-w-md text-sm leading-7 text-white/60 md:text-base md:leading-8">{copy.desc}</p>
          </div>
        </header>

        <Reveal className="mt-10 lg:mt-14">
          <div className="grid gap-px overflow-hidden rounded-lg border border-dark-border bg-dark-border md:grid-cols-2 lg:grid-cols-12">
            {ORDERED_GROUPS.map((group) => {
              const twoColumns = group.skills.length >= 4;
              return (
                <article
                  key={group.id}
                  className={cn("relative bg-obsidian p-6 sm:p-8", DESKTOP_SPAN[group.id as (typeof GROUP_ORDER)[number]])}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="font-mono text-[11px] font-medium tracking-[0.12em] text-white/45"
                      dir="ltr"
                    >
                      {group.index}
                    </span>
                    <span className="font-mono text-[11px] text-white/35" dir="ltr">
                      {pad2(group.skills.length)} {lang === "ar" ? "عنصر" : "ITEMS"}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white md:text-[1.35rem]">
                    {group.title[lang]}
                  </h3>

                  <ul className={cn("mt-5", twoColumns && "grid gap-x-7 sm:grid-cols-2")}>
                    {group.skills.map((skill, itemIndex) => (
                      <li
                        key={skill}
                        className="flex items-baseline gap-2.5 border-b border-white/[0.07] py-2.5"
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

        <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-white/35" dir="ltr">
          <span>{pad2(SKILL_GROUPS.length)} GROUPS</span>
          <span aria-hidden="true">/</span>
          <span>{pad2(SKILL_COUNT)} SKILLS</span>
        </p>
      </div>
    </section>
  );
}
