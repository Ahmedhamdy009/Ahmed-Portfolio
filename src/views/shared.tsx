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
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {item.href && !last ? (
                <Link href={item.href} className="rounded-sm transition-colors hover:text-ink">
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={cn(last && "max-w-[16rem] truncate font-medium text-ink sm:max-w-md")}
                >
                  {item.label}
                </span>
              )}
              {!last && (
                <span aria-hidden="true" className="text-muted/50">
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
    <section aria-labelledby={`cta-${lang}`} className="relative overflow-hidden bg-obsidian text-white">
      <div aria-hidden="true" className="obsidian-grid pointer-events-none absolute inset-0 opacity-70" />

      <div className="shell relative grid gap-8 py-16 md:py-20 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 text-xs font-medium text-white/55">
            <span className="size-2 shrink-0 bg-white/50" aria-hidden="true" />
            {copy.kicker}
          </p>
          <h2
            id={`cta-${lang}`}
            className={cn(
              "mt-4 text-3xl font-bold leading-[1.2] md:text-[2.6rem] md:leading-[1.15]",
              lang === "en" && "tracking-[-0.025em]"
            )}
          >
            {copy.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-8 text-white/60 md:text-base">{copy.desc}</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch xl:flex-row xl:items-center xl:justify-end">
          <Link
            href={localeHref(lang, "/#brief")}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm font-semibold text-obsidian transition-colors hover:bg-cobalt-tint"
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
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:border-white/50"
          >
            <WhatsAppIcon className="size-4" />
            {copy.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
