"use client";

import {
  Code2,
  Cpu,
  Gauge,
  Layers,
  Search,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio-data";
import SpotlightCard from "@/components/SpotlightCard";
import { useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const GROUP_ICONS: Record<string, LucideIcon> = {
  frontend: Code2,
  wordpress: Layers,
  performance: Gauge,
  seo: Search,
  workflow: Wrench,
};

const COPY = {
  ar: {
    eyebrow: "المكدس التقني ومعايير الجودة",
    title: "25 مهارة وأداة موزّعة في خريطة معمارية واحدة",
    desc: "كل مجموعة مصممة للتكامل مع الأخرى — من بناء الواجهة الدلالية إلى تحسين Core Web Vitals والنسخ الآمن والنشر.",
    vitalsLabel: "معيار الأداء المستهدف",
    vitalsNote: "هدف Google PageSpeed 95+ · 0 حشو إضافات · 100% تحكم للعميل",
    vitalsTarget: "هدف 95+",
  },
  en: {
    eyebrow: "Architecture & toolkit",
    title: "25 skills & tools organized in one engineering bento",
    desc: "Every layer works together — from semantic frontends and custom WordPress themes to Core Web Vitals tuning and CI/CD workflows.",
    vitalsLabel: "Target performance baseline",
    vitalsNote: "95+ Google PageSpeed Target · 0 Plugin Bloat · 100% Client Control",
    vitalsTarget: "95+ Target",
  },
} as const;

/**
 * Grouped Bento Architecture Matrix (all 5 skill groups visible simultaneously
 * with pointer-tracking spotlight cards + explicit target baseline card).
 */
export default function TechStackGrid() {
  const lang = useLang();
  const copy = COPY[lang];

  return (
    <section
      id="stack"
      className="on-dark bg-studio-dark scroll-mt-24 border-y border-white/10 py-20 text-white sm:py-24"
    >
      <div className="shell">
        <header className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cobalt-sky/30 bg-cobalt-sky/10 px-3 py-1 font-mono text-[11px] font-bold text-cobalt-sky">
              <Cpu className="size-3.5" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h2 className="text-3xl font-black leading-[1.16] text-white sm:text-5xl">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/70 sm:text-base">{copy.desc}</p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Code2;
            return (
              <SpotlightCard
                key={group.id}
                className={cn(
                  "bento-ring rounded-3xl border border-white/10 bg-carbon/90 p-6 transition-colors hover:border-cobalt-sky/40",
                  group.id === "frontend" && "lg:col-span-2"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-cobalt/20 text-cobalt-sky">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-black text-white">{group.title[lang]}</h3>
                  </div>
                  <span dir="ltr" className="font-mono text-[11px] font-bold text-white/55">
                    {group.index}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      dir="ltr"
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-semibold text-white/90 transition-colors hover:border-cobalt-sky/50 hover:text-cobalt-sky"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            );
          })}

          {/* Performance & Accessibility Target Card */}
          <SpotlightCard className="bento-ring flex flex-col justify-between rounded-3xl border border-emerald/25 bg-gradient-to-br from-[#071a16] to-carbon p-6 md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-300">
                <ShieldCheck className="size-4" aria-hidden="true" />
                {copy.vitalsLabel}
              </span>
              <span dir="ltr" className="rounded-full bg-emerald/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                {copy.vitalsTarget}
              </span>
            </div>
            <div className="mt-5">
              <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[95%] rounded-full bg-gradient-to-l from-emerald to-cobalt-sky" />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/75">{copy.vitalsNote}</p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
