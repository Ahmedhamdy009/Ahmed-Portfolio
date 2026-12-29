"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    meta: "ERROR / 404",
    eyebrow: "خطأ 404",
    title: "الصفحة غير موجودة",
    desc: "الرابط الذي فتحته غير صحيح أو أن الصفحة نُقلت إلى عنوان آخر. يمكنك العودة إلى الرئيسية أو استعراض المشاريع.",
    home: "العودة إلى الرئيسية",
    projects: "استعراض المشاريع",
  },
  en: {
    meta: "ERROR / 404",
    eyebrow: "Error 404",
    title: "Page not found",
    desc: "The link you opened is incorrect or the page has moved elsewhere. Head back home or browse the projects.",
    home: "Back to home",
    projects: "Browse projects",
  },
} as const;

export default function NotFoundView() {
  const lang = useLang();
  const copy = COPY[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const nudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";

  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div aria-hidden="true" className="paper-dots pointer-events-none absolute inset-0 opacity-40" />

      <div className="shell relative py-20">
        <p className="font-mono text-xs font-semibold tracking-[0.14em] text-cobalt" dir="ltr">
          {copy.meta}
        </p>
        <p
          aria-hidden="true"
          dir="ltr"
          className="mt-6 font-mono text-[clamp(5rem,18vw,11rem)] font-semibold leading-none tracking-[-0.06em] text-ink/10"
        >
          404
        </p>

        <div className="-mt-4 max-w-xl">
          <span className="text-xs font-medium text-muted">{copy.eyebrow}</span>
          <h1
            className={cn(
              "mt-2 text-4xl font-bold text-ink sm:text-5xl",
              lang === "en" && "tracking-[-0.035em]"
            )}
          >
            {copy.title}
          </h1>
          <p className="mt-4 text-base leading-8 text-muted">{copy.desc}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={localeHref(lang, "/")}
              className="group inline-flex h-12 items-center gap-2 rounded-md bg-cobalt px-6 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
            >
              {copy.home}
              <Arrow
                className={cn("size-4 shrink-0 transition-transform duration-300", nudge)}
                aria-hidden="true"
              />
            </Link>
            <Link
              href={localeHref(lang, "/projects")}
              className="inline-flex h-12 items-center rounded-md border border-hairline-strong bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              {copy.projects}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
