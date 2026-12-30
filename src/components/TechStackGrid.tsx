"use client";

import { SKILL_GROUPS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "الأدوات والمهارات",
    title: "المواصفات التقنية",
    desc: "خمس مجموعات تغطي بناء الواجهات، ووردبريس، الأداء، تحسين محركات البحث، وسير العمل.",
  },
  en: {
    eyebrow: "Stack",
    title: "Technical specifications",
    desc: "Five groups covering frontend engineering, WordPress, performance, technical SEO, and delivery tooling.",
  },
} as const;

/**
 * Apple-style hairline specification table for all 25 real skills & tools.
 * Zero card clutter, instant scannability.
 */
export default function TechStackGrid() {
  const lang = useLang();
  const copy = COPY[lang];

  return (
    <section
      id="stack"
      className="scroll-mt-24 border-t border-white/[0.07] bg-obsidian py-24 lg:py-32"
    >
      <div className="shell">
        <header className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
            <h2
              className={cn(
                "mt-3 text-3xl font-semibold text-ink sm:text-4xl lg:text-[2.75rem]",
                lang === "en" && "tracking-[-0.025em]"
              )}
            >
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-secondary sm:text-base">{copy.desc}</p>
        </header>

        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-4 px-2 py-7 transition-colors hover:bg-white/[0.015] md:grid-cols-12 md:items-center md:py-8 sm:px-4"
            >
              <div className="flex items-baseline gap-3 md:col-span-4">
                <span dir="ltr" className="tnum font-mono text-xs text-muted">
                  {group.index}
                </span>
                <h3 className="text-base font-medium text-ink">{group.title[lang]}</h3>
              </div>
              <ul className="flex flex-wrap gap-2 md:col-span-8">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    dir="ltr"
                    className="rounded-lg border border-white/[0.07] bg-carbon px-3 py-1.5 font-mono text-xs text-secondary transition-colors hover:border-white/[0.16] hover:text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
