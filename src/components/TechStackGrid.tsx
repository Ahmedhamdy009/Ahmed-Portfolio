"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Code2,
  Cpu,
  Gauge,
  Lock,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

const PILLARS = {
  ar: [
    {
      icon: Code2,
      metric: "Clean",
      metricLabel: "كود مخصص",
      title: "هيكلة برمجية نظيفة",
      desc: "قوالب مخصصة وحقول ACF Pro بدون إضافات زائدة تبطئ الموقع أو تصعّب صيانته.",
    },
    {
      icon: Gauge,
      metric: "95+",
      metricLabel: "هدف PageSpeed",
      title: "تحسين Core Web Vitals",
      desc: "ضبط الصور والتخزين المؤقت وتقليل الأصول غير الضرورية للوصول لسرعة فائقة.",
    },
    {
      icon: ShieldCheck,
      metric: "SSL",
      metricLabel: "أمان وتحصين",
      title: "ممارسات أمان دفاعية",
      desc: "تقليل سطح الهجوم، ترويسات حماية، وتهيئة بيئة نظيفة سهلة النسخ والاستعادة.",
    },
    {
      icon: Sliders,
      metric: "100%",
      metricLabel: "تحكم العميل",
      title: "إدارة سهلة بعد التسليم",
      desc: "لوحة تحكم واضحة تتيح تعديل كل محتوى الموقع بثقة مع فيديو شرح عملي.",
    },
  ],
  en: [
    {
      icon: Code2,
      metric: "Clean",
      metricLabel: "Custom code",
      title: "Maintainable architecture",
      desc: "Custom themes and ACF Pro structures with zero plugin bloat slowing things down.",
    },
    {
      icon: Gauge,
      metric: "95+",
      metricLabel: "PageSpeed target",
      title: "Core Web Vitals tuning",
      desc: "Optimized images, caching systems, and lean assets built for fast real-world loads.",
    },
    {
      icon: ShieldCheck,
      metric: "SSL",
      metricLabel: "Hardening",
      title: "Defense-in-depth mindset",
      desc: "Minimal attack surface, clean headers, and versioned workflows ready for safe backups.",
    },
    {
      icon: Sliders,
      metric: "100%",
      metricLabel: "Client control",
      title: "Easy handover & editing",
      desc: "Clear dashboard controls so you can update content confidently, backed by a walkthrough video.",
    },
  ],
} as const;

const COPY = {
  ar: {
    eyebrow: "الركائز الهندسية والمكدس التقني",
    titleLead: "أدوات ومعايير تحمي",
    titleHighlight: "سرعة واستقرار",
    titleEnd: "موقعك",
    desc: "من الواجهات الأمامية الحديثة إلى ووردبريس وACF Pro وتحسين الأداء ومحركات البحث — المكدس التقني الكامل (25 مهارة وأداة).",
    allTab: "الكل",
    matrixTitle: "المهارات والأدوات التقنية المعتمدة",
    matrixCount: "25 أداة ومهارة",
    footer1: "التزام بمعايير الوصولية WCAG وتوافق كامل مع كل الشاشات",
    footer2: "تهيئة Schema.org وJSON-LD وهيكلة دلالية لمحركات البحث",
  },
  en: {
    eyebrow: "Engineering pillars & toolkit",
    titleLead: "Standards that protect",
    titleHighlight: "speed & stability",
    titleEnd: "on every build",
    desc: "From modern frontend engineering to WordPress, ACF Pro, performance tuning, and technical SEO — all 25 skills and tools organized clearly.",
    allTab: "All",
    matrixTitle: "Full technical toolkit",
    matrixCount: "25 skills & tools",
    footer1: "WCAG-conscious interfaces & full responsiveness across screens",
    footer2: "Schema.org, JSON-LD & semantic HTML built in from day one",
  },
} as const;

/**
 * Dark obsidian engineering pillars + filterable 25-skill matrix
 * (modeled directly on Kayan InfrastructureSectionV4 structure).
 */
export default function TechStackGrid() {
  const lang = useLang();
  const copy = COPY[lang];
  const pillars = PILLARS[lang];
  const [activeGroup, setActiveGroup] = useState<string>("all");

  const visibleSkills = useMemo(() => {
    if (activeGroup === "all") {
      return SKILL_GROUPS.flatMap((g) => g.skills.map((skill) => ({ skill, group: g.title[lang] })));
    }
    const found = SKILL_GROUPS.find((g) => g.id === activeGroup);
    return found ? found.skills.map((skill) => ({ skill, group: found.title[lang] })) : [];
  }, [activeGroup, lang]);

  return (
    <section
      id="stack"
      className="on-dark bg-fine-noise relative scroll-mt-24 overflow-hidden border-y border-white/10 bg-obsidian py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 end-1/4 size-[460px] rounded-full bg-cobalt/14 blur-[150px]"
      />

      <div className="shell relative z-10 space-y-12">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="mb-3 flex items-center gap-2 text-xs font-extrabold text-cobalt-soft">
            <Cpu className="size-4 text-cobalt-sky" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 className="text-3xl font-black leading-[1.18] sm:text-5xl">
            {copy.titleLead} <span className="text-cobalt-sky">{copy.titleHighlight}</span>{" "}
            {copy.titleEnd}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/75 sm:text-lg">{copy.desc}</p>
        </div>

        {/* 4 Engineering Pillar Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-carbon p-6 transition-all hover:border-cobalt-sky/60"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-cobalt/18 text-cobalt-sky transition-colors group-hover:bg-cobalt group-hover:text-white">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <div className="text-end">
                      <p dir="ltr" className="font-mono text-base font-black leading-none text-white">
                        {p.metric}
                      </p>
                      <p className="mt-1 text-[10px] text-white/60">{p.metricLabel}</p>
                    </div>
                  </div>
                  <h3 className="mb-1.5 text-base font-extrabold text-white">{p.title}</h3>
                  <p className="text-xs leading-relaxed text-white/70 sm:text-sm">{p.desc}</p>
                </div>
                <div className="h-[2px] w-10 rounded-full bg-cobalt transition-all duration-500 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Filterable 25-Skill Matrix */}
        <div className="space-y-5">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-lg font-extrabold text-white">{copy.matrixTitle}</h3>
              <p className="mt-0.5 font-mono text-xs text-cobalt-soft">{copy.matrixCount}</p>
            </div>
            <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1">
              <button
                type="button"
                aria-pressed={activeGroup === "all"}
                onClick={() => setActiveGroup("all")}
                className={cn(
                  "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors",
                  activeGroup === "all" ? "bg-cobalt text-white" : "text-white/75 hover:text-white"
                )}
              >
                {copy.allTab}
              </button>
              {SKILL_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={activeGroup === g.id}
                  onClick={() => setActiveGroup(g.id)}
                  className={cn(
                    "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-colors",
                    activeGroup === g.id ? "bg-cobalt text-white" : "text-white/75 hover:text-white"
                  )}
                >
                  {g.title[lang]}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {visibleSkills.map(({ skill, group }) => (
              <div
                key={`${group}-${skill}`}
                className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-cobalt-sky/60 hover:bg-white/[0.06]"
              >
                <span dir="ltr" className="font-mono text-xs font-bold text-white sm:text-[13px]">
                  {skill}
                </span>
                <span className="text-[10px] font-medium text-white/60">{group}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3.5 text-xs text-white/80">
            <span className="inline-flex items-center gap-2 font-semibold">
              <Lock className="size-4 text-cobalt-sky" aria-hidden="true" />
              {copy.footer1}
            </span>
            <span className="inline-flex items-center gap-2 font-semibold">
              <CheckCircle2 className="size-4 text-emerald-400" aria-hidden="true" />
              {copy.footer2}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
