import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BRAND, type Lang } from "@/data/portfolio-data";
import { WhatsAppIcon } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  lang,
  tone = "dark",
}: {
  items: Crumb[];
  lang: Lang;
  tone?: "dark" | "light";
}) {
  const label = lang === "ar" ? "مسار التنقل" : "Breadcrumb";
  const dark = tone === "dark";

  return (
    <nav aria-label={label}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs",
          dark ? "text-white/65" : "text-muted"
        )}
      >
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-2">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-sm transition-colors hover:underline hover:underline-offset-4",
                    dark ? "hover:text-white" : "hover:text-ink"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={cn(
                    "max-w-[16rem] truncate sm:max-w-md",
                    last && (dark ? "font-semibold text-white" : "font-semibold text-ink")
                  )}
                >
                  {item.label}
                </span>
              )}
              {!last && (
                <span aria-hidden="true" className={dark ? "text-white/35" : "text-muted/40"}>
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const CTA_COPY = {
  ar: {
    kicker: "الخطوة التالية",
    title: "هل لديك مشروع جاهز للتنفيذ؟",
    desc: "ابنِ موجز نطاق من ثلاث خطوات خلال دقيقة، أو راسلني مباشرة عبر واتساب لمناقشة التفاصيل.",
    brief: "ابنِ موجز مشروعك",
    whatsapp: "تحدث عبر واتساب",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    kicker: "Next step",
    title: "Ready to start your project?",
    desc: "Build a three-step scope brief in under a minute, or message me directly on WhatsApp to talk through the details.",
    brief: "Build your project brief",
    whatsapp: "Chat on WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

export function PageCta({ lang }: { lang: Lang }) {
  const copy = CTA_COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const waHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <section
      aria-labelledby={`cta-${lang}`}
      className="on-dark relative overflow-hidden bg-gradient-to-br from-cobalt-deep via-cobalt to-[#1e3a8a] text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 end-[-6rem] size-96 rounded-full bg-white/10 blur-[100px]"
      />

      <div className="shell relative grid gap-8 py-16 md:py-20 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-7">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold text-white">
            <span className="size-1.5 rounded-full bg-white" aria-hidden="true" />
            {copy.kicker}
          </p>
          <h2
            id={`cta-${lang}`}
            className={cn(
              "mt-4 text-3xl font-black leading-tight sm:text-5xl",
              lang === "en" && "tracking-[-0.03em]"
            )}
          >
            {copy.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">{copy.desc}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <Link
            href={localeHref(lang, "/#brief")}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-extrabold text-obsidian shadow-lg transition-colors hover:bg-cobalt-tint"
          >
            {copy.brief}
            <ForwardArrow className="size-4 shrink-0" aria-hidden="true" />
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-emerald-dark px-6 text-sm font-bold text-white shadow-lg transition-colors hover:bg-emerald"
          >
            <WhatsAppIcon className="size-4" />
            {copy.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
