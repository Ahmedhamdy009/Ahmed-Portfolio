import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BRAND, type Lang } from "@/data/portfolio-data";
import { WhatsAppIcon } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Breadcrumbs                                                               */
/* -------------------------------------------------------------------------- */

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, lang }: { items: Crumb[]; lang: Lang }) {
  const label = lang === "ar" ? "مسار التنقل" : "Breadcrumb";

  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-2">
              {item.href && !last ? (
                <Link
                  href={item.href}
                  className="rounded-sm transition-colors hover:text-ink hover:underline hover:underline-offset-4"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={cn(
                    "max-w-[16rem] truncate sm:max-w-md",
                    last && "font-medium text-ink"
                  )}
                >
                  {item.label}
                </span>
              )}
              {!last && (
                <span aria-hidden="true" className="text-muted/40">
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

/* -------------------------------------------------------------------------- */
/*  Closing call-to-action band (shared by inner pages)                        */
/* -------------------------------------------------------------------------- */

const CTA_COPY = {
  ar: {
    kicker: "الخطوة التالية",
    title: "عندك مشروع في ذهنك؟",
    desc: "ابنِ موجزًا من ثلاث خطوات خلال دقيقة، أو أرسل رسالة مباشرة — نبدأ بفهم النطاق ثم نرسم الطريق.",
    brief: "ابنِ موجز مشروعك",
    whatsapp: "تحدث عبر واتساب",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    kicker: "Next step",
    title: "Have a project in mind?",
    desc: "Build a three-step brief in under a minute, or send a message directly — we start by understanding the scope, then map the route.",
    brief: "Build your project brief",
    whatsapp: "Chat on WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

export function PageCta({ lang }: { lang: Lang }) {
  const copy = CTA_COPY[lang];
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const arrowNudge = lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5";
  const waHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <section
      aria-labelledby={`cta-${lang}`}
      className="grain on-dark relative overflow-hidden bg-cobalt text-white"
    >
      <span
        aria-hidden="true"
        dir="ltr"
        className="stroke-white pointer-events-none absolute -bottom-[0.2em] -end-[0.02em] hidden select-none font-sans text-[24vw] font-bold leading-none lg:block"
      >
        AH.
      </span>

      <div className="shell relative grid gap-8 py-16 md:py-24 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="min-w-0 lg:col-span-7">
          <p className="flex items-center gap-2.5 text-sm font-semibold text-white/85">
            <span className="size-2.5 shrink-0 bg-white" aria-hidden="true" />
            {copy.kicker}
          </p>
          <h2
            id={`cta-${lang}`}
            className={cn(
              "mt-4 text-4xl font-bold leading-[1.12] md:text-5xl lg:text-[3.75rem] lg:leading-[1.08]",
              lang === "en" && "tracking-[-0.04em]"
            )}
          >
            {copy.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-8 text-white/75">{copy.desc}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch xl:flex-row xl:items-center xl:justify-end">
          <Link
            href={localeHref(lang, "/#brief")}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-cobalt transition-colors hover:bg-canvas"
          >
            {copy.brief}
            <Arrow
              className={cn("size-4 shrink-0 transition-transform duration-300", arrowNudge)}
              aria-hidden="true"
            />
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
          >
            <WhatsAppIcon className="size-4" />
            {copy.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
