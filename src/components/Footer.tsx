"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { BRAND, NAV_LINKS, SERVICES } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { localeHref, switchLangHref } from "@/lib/utils";

const COPY = {
  ar: {
    tagline: "مطور ووردبريس وواجهات أمامية — مواقع ومتاجر إلكترونية سريعة، متجاوبة، ومهيأة لمحركات البحث.",
    explore: "استكشف",
    services: "الخدمات",
    contact: "التواصل",
    socials: "المنصات",
    brief: "موجز المشروع",
    switchLang: "English version",
    rights: "© 2026 أحمد حمدي. جميع الحقوق محفوظة.",
    top: "العودة للأعلى",
    roleLine: "WordPress & Frontend Developer",
    whatsapp: "واتساب",
  },
  en: {
    tagline: "WordPress & Frontend Developer — fast, responsive websites and stores built to be found and easy to manage.",
    explore: "Explore",
    services: "Services",
    contact: "Contact",
    socials: "Social",
    brief: "Project brief",
    switchLang: "النسخة العربية",
    rights: "© 2026 Ahmed Hamdy. All rights reserved.",
    top: "Back to top",
    roleLine: "WordPress & Frontend Developer",
    whatsapp: "WhatsApp",
  },
} as const;

export default function Footer() {
  const lang = useLang();
  const pathname = usePathname();
  const copy = COPY[lang];

  const exploreLinks = [
    ...NAV_LINKS.filter((link) => link.key !== "home"),
    { key: "brief", href: "/#brief", label: { ar: copy.brief, en: copy.brief } },
    { key: "contact", href: "/#contact", label: { ar: copy.contact, en: copy.contact } },
  ];

  return (
    <footer className="on-dark relative overflow-hidden border-t border-white/10 bg-obsidian text-white">
      <span
        aria-hidden="true"
        dir="ltr"
        className="stroke-white pointer-events-none absolute -bottom-[0.12em] end-4 hidden select-none font-sans text-[24vw] font-bold leading-none opacity-60 md:block lg:end-12"
      >
        AH.
      </span>

      <div className="shell relative z-10 grid gap-12 pb-12 pt-16 md:grid-cols-2 md:pt-20 lg:grid-cols-12 lg:gap-8">
        <div className="md:col-span-2 lg:col-span-4">
          <Link
            href={localeHref(lang, "/")}
            className="inline-flex items-baseline text-4xl font-bold leading-none tracking-tight text-white"
            dir="ltr"
          >
            AH<span className="text-cobalt-tint">.</span>
          </Link>
          <p className="mt-3 font-mono text-[11px] tracking-[0.14em] text-white/60" dir="ltr">
            {copy.roleLine.toUpperCase()}
          </p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">{copy.tagline}</p>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5">
            {BRAND.socials.map((social) => (
              <li key={social.key}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-white/65 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={copy.explore} className="lg:col-span-2">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="size-1.5 shrink-0 bg-white/60" aria-hidden="true" />
            {copy.explore}
          </h2>
          <ul className="mt-5 space-y-3">
            {exploreLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={localeHref(lang, link.href)}
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {link.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={copy.services} className="lg:col-span-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="size-1.5 shrink-0 bg-white/60" aria-hidden="true" />
            {copy.services}
          </h2>
          <ul className="mt-5 space-y-3">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  href={`${localeHref(lang, "/")}?service=${service.id}#services`}
                  onClick={() =>
                    window.dispatchEvent(new CustomEvent("ah:open-service", { detail: service.id }))
                  }
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {service.title[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="size-1.5 shrink-0 bg-white/60" aria-hidden="true" />
            {copy.contact}
          </h2>
          <ul className="mt-5 space-y-3.5">
            <li>
              <a
                href={`mailto:${BRAND.email}`}
                className="break-all font-mono text-sm text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
                dir="ltr"
              >
                {BRAND.email}
              </a>
            </li>
            <li>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-sm text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
                dir="ltr"
              >
                <WhatsAppIcon className="size-4" />
                {BRAND.whatsapp.display}
              </a>
            </li>
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <Link
              href={switchLangHref(pathname)}
              hrefLang={lang === "ar" ? "en" : "ar"}
              className="inline-flex h-9 items-center rounded-full border border-white/20 px-4 text-xs font-medium text-white/80 transition-colors hover:border-white hover:text-white"
            >
              {copy.switchLang}
            </Link>
            <a
              href="#main"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 px-4 text-xs font-medium text-white/80 transition-colors hover:border-white hover:text-white"
            >
              <ArrowUp className="size-3.5" aria-hidden="true" />
              {copy.top}
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.rights}</p>
          <p className="font-mono" dir="ltr">
            AH. — WORDPRESS &amp; FRONTEND DEVELOPER
          </p>
        </div>
      </div>
    </footer>
  );
}
