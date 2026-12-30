"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/components/MotionPrimitives";
import { localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    eyebrow: "خطأ 404",
    title: "الصفحة غير موجودة",
    desc: "الرابط الذي فتحته غير صحيح أو أن الصفحة نُقلت إلى عنوان آخر. يمكنك العودة إلى الرئيسية أو استعراض المشاريع.",
    home: "العودة إلى الرئيسية",
    projects: "استعراض المشاريع",
  },
  en: {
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
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="on-dark bg-arch-dark bg-fine-noise flex min-h-[72vh] items-center text-white">
      <div className="shell relative py-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-cobalt-sky/30 bg-cobalt/15 px-3.5 py-1 text-xs font-bold text-cobalt-soft">
          {copy.eyebrow}
        </span>

        <p
          aria-hidden="true"
          dir="ltr"
          className="stroke-white mt-4 select-none font-mono text-[clamp(6.5rem,22vw,14rem)] font-black leading-none tracking-[-0.06em]"
        >
          404
        </p>

        <div className="relative -mt-3 max-w-xl">
          <h1 className="text-3xl font-black text-white sm:text-5xl">{copy.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-white/75">{copy.desc}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={localeHref(lang, "/")}
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-cobalt px-6 text-sm font-extrabold text-white shadow-lg shadow-cobalt/30 transition-colors hover:bg-cobalt-deep"
            >
              {copy.home}
              <ForwardArrow className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={localeHref(lang, "/projects")}
              className="inline-flex h-12 items-center rounded-xl border border-white/20 bg-white/[0.05] px-6 text-sm font-bold text-white transition-colors hover:border-white"
            >
              {copy.projects}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
