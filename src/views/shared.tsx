import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BRAND, type Lang } from "@/data/portfolio-data";
import { WhatsAppIcon } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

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
                <Link href={item.href} className="transition-colors hover:text-ink">
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={last ? "page" : undefined}
                  className={cn("max-w-[16rem] truncate sm:max-w-md", last && "text-ink")}
                >
                  {item.label}
                </span>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

const CTA_COPY = {
  ar: {
    title: "عندك مشروع في ذهنك؟",
    desc: "ابنِ موجز نطاق خلال دقيقة أو تواصل مباشرة عبر واتساب.",
    brief: "ابدأ موجز المشروع",
    whatsapp: "واتساب",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    title: "Have a project in mind?",
    desc: "Build a scope brief in under a minute or reach out on WhatsApp.",
    brief: "Build project brief",
    whatsapp: "WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

export function PageCta({ lang }: { lang: Lang }) {
  const copy = CTA_COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const waHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <section aria-labelledby={`cta-${lang}`} className="border-t border-white/[0.07] bg-carbon py-20 lg:py-24">
      <div className="shell flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <h2 id={`cta-${lang}`} className="text-3xl font-semibold text-ink sm:text-4xl">
            {copy.title}
          </h2>
          <p className="mt-3 max-w-xl text-base text-secondary">{copy.desc}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={localeHref(lang, "/#brief")}
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink pe-1.5 ps-6 text-sm font-medium text-obsidian"
          >
            <span>{copy.brief}</span>
            <span className="flex size-9 items-center justify-center rounded-full bg-obsidian/10">
              <ForwardArrow className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/[0.12] px-6 text-sm font-medium text-ink transition-colors hover:bg-white/[0.05]"
          >
            <WhatsAppIcon className="size-4 text-emerald" />
            {copy.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
