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
    projects: "كل المشاريع",
    blog: "المدونة",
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
    projects: "All projects",
    blog: "Blog",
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
    <footer className="relative overflow-hidden bg-obsidian text-white">
      <div aria-hidden="true" className="obsidian-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="shell relative grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-12 lg:gap-8">
        <div className="md:col-span-2 lg:col-span-4">
          <Link
            href={localeHref(lang, "/")}
            className="inline-flex items-baseline text-3xl font-bold leading-none tracking-tight text-white"
            dir="ltr"
          >
            AH<span className="text-white/40">.</span>
          </Link>
          <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-white/45" dir="ltr">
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
          <h2 className="text-sm font-semibold text-white/90">{copy.explore}</h2>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((link) => (
              <li key={link.key}>
                <Link
                  href={localeHref(lang, link.href)}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {link.label[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={copy.services} className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-white/90">{copy.services}</h2>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.map((service) => (
              <li key={service.id}>
                <Link
                  href={localeHref(lang, "/#services")}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {service.title[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-sm font-semibold text-white/90">{copy.contact}</h2>
          <ul className="mt-4 space-y-3.5">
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

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={switchLangHref(pathname)}
              hrefLang={lang === "ar" ? "en" : "ar"}
              className="inline-flex h-9 items-center rounded-md border border-white/15 px-3 text-xs font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              {copy.switchLang}
            </Link>
            <a
              href="#main"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-white/15 px-3 text-xs font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
            >
              <ArrowUp className="size-3.5" aria-hidden="true" />
              {copy.top}
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-dark-border">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.rights}</p>
          <p className="font-mono" dir="ltr">
            AH. — WORDPRESS &amp; FRONTEND DEVELOPER
          </p>
        </div>
      </div>
    </footer>
  );
}
