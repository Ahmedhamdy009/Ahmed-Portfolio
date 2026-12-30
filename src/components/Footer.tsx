"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { BRAND, NAV_LINKS, SERVICES } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { localeHref, switchLangHref } from "@/lib/utils";

const COPY = {
  ar: {
    explore: "روابط",
    services: "الخدمات",
    contact: "التواصل",
    switchLang: "English",
    rights: "© 2026 أحمد حمدي",
    top: "للأعلى",
  },
  en: {
    explore: "Links",
    services: "Services",
    contact: "Contact",
    switchLang: "العربية",
    rights: "© 2026 Ahmed Hamdy",
    top: "Top",
  },
} as const;

export default function Footer() {
  const lang = useLang();
  const pathname = usePathname();
  const copy = COPY[lang];

  return (
    <footer className="border-t border-white/[0.08] bg-[#060608] text-secondary">
      <div className="shell pb-28 pt-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 border-b border-white/[0.07] pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href={localeHref(lang, "/")} dir="ltr" className="font-mono text-base font-semibold text-ink">
              AH<span className="text-cobalt-sky">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-secondary">
              {BRAND.role[lang]}
            </p>
            <a
              href={`mailto:${BRAND.email}`}
              dir="ltr"
              className="mt-4 inline-block font-mono text-xs text-muted transition-colors hover:text-ink"
            >
              {BRAND.email}
            </a>
          </div>

          <nav aria-label={copy.explore} className="lg:col-span-2">
            <h2 className="text-xs font-medium text-muted">{copy.explore}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  <Link href={localeHref(lang, link.href)} className="transition-colors hover:text-ink">
                    {link.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={copy.services} className="lg:col-span-4">
            <h2 className="text-xs font-medium text-muted">{copy.services}</h2>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`${localeHref(lang, "/")}?service=${service.id}#services`}
                    onClick={() =>
                      window.dispatchEvent(new CustomEvent("ah:open-service", { detail: service.id }))
                    }
                    className="transition-colors hover:text-ink"
                  >
                    {service.title[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-3 lg:col-span-2 lg:items-end">
            <Link
              href={switchLangHref(pathname)}
              hrefLang={lang === "ar" ? "en" : "ar"}
              className="rounded-full border border-white/[0.1] px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-white/[0.06]"
            >
              {copy.switchLang}
            </Link>
            <a
              href="#main"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] px-4 py-1.5 text-xs font-medium text-secondary transition-colors hover:text-ink"
            >
              <ArrowUp className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              {copy.top}
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-muted sm:flex-row">
          <p>{copy.rights}</p>
          <ul className="flex flex-wrap items-center justify-center gap-5">
            {BRAND.socials.map((s) => (
              <li key={s.key}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
