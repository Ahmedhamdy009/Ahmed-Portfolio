"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/components/MotionPrimitives";
import { localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    code: "404",
    title: "الصفحة غير موجودة",
    desc: "الرابط الذي فتحته غير صحيح أو أن الصفحة نُقلت إلى عنوان آخر.",
    home: "العودة للرئيسية",
    projects: "استعراض المشاريع",
  },
  en: {
    code: "404",
    title: "Page not found",
    desc: "The link you opened is incorrect or the page has moved.",
    home: "Back home",
    projects: "Browse projects",
  },
} as const;

export default function NotFoundView() {
  const lang = useLang();
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <section className="flex min-h-[76dvh] items-center bg-obsidian py-28">
      <div className="shell max-w-xl">
        <p dir="ltr" className="tnum font-mono text-sm text-muted">
          {copy.code}
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">{copy.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-secondary">{copy.desc}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href={localeHref(lang, "/")}
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink pe-1.5 ps-6 text-sm font-medium text-obsidian"
          >
            <span>{copy.home}</span>
            <span className="flex size-9 items-center justify-center rounded-full bg-obsidian/10">
              <ForwardArrow className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
          <Link
            href={localeHref(lang, "/projects")}
            className="inline-flex h-12 items-center rounded-full border border-white/[0.12] px-6 text-sm font-medium text-ink hover:bg-white/[0.05]"
          >
            {copy.projects}
          </Link>
        </div>
      </div>
    </section>
  );
}
