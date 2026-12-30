"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUp, Mail } from "lucide-react";
import { BRAND, NAV_LINKS, SERVICES } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { localeHref, switchLangHref } from "@/lib/utils";

const COPY = {
  ar: {
    tagline:
      "مطور ووردبريس وواجهات أمامية — أبني مواقع ومتاجر إلكترونية سريعة، متجاوبة، ومهيأة لمحركات البحث وسهلة الإدارة.",
    explore: "روابط أساسية",
    services: "الخدمات",
    contact: "بيانات التواصل",
    brief: "موجز المشروع",
    emailCta: "راسلني بالبريد",
    waCta: "واتساب مباشر",
    switchLang: "English version",
    rights: "© 2026 أحمد حمدي. جميع الحقوق محفوظة.",
    top: "للأعلى",
    roleLine: "WordPress & Frontend Developer",
  },
  en: {
    tagline:
      "WordPress & Frontend Developer — building fast, responsive, SEO-ready websites and stores that stay easy to manage.",
    explore: "Explore",
    services: "Services",
    contact: "Direct contact",
    brief: "Project brief",
    emailCta: "Email me",
    waCta: "WhatsApp",
    switchLang: "النسخة العربية",
    rights: "© 2026 Ahmed Hamdy. All rights reserved.",
    top: "Top",
    roleLine: "WordPress & Frontend Developer",
  },
} as const;

export default function Footer() {
  const lang = useLang();
  const pathname = usePathname();
  const copy = COPY[lang];
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const exploreLinks = [
    ...NAV_LINKS.filter((link) => link.key !== "home"),
    { key: "brief", href: "/#brief", label: { ar: copy.brief, en: copy.brief } },
    { key: "contact", href: "/#contact", label: { ar: copy.contact, en: copy.contact } },
  ];

  return (
    <footer className="on-dark border-t border-white/10 bg-obsidian text-white/80">
      <div className="shell pb-28 pt-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="space-y-5 lg:col-span-4">
            <Link
              href={localeHref(lang, "/")}
              className="inline-flex items-center gap-3"
            >
              <span
                dir="ltr"
                className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-cobalt to-cobalt-deep text-base font-extrabold text-white shadow-lg shadow-cobalt/35"
              >
                AH<span className="text-cobalt-soft">.</span>
              </span>
              <span className="flex flex-col leading-none">
                <span className="text-lg font-extrabold text-white">{BRAND.name[lang]}</span>
                <span dir="ltr" className="mt-1 font-mono text-[10px] tracking-[0.12em] text-cobalt-soft">
                  {copy.roleLine}
                </span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/70">{copy.tagline}</p>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-cobalt px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-cobalt-deep"
              >
                <Mail className="size-3.5" aria-hidden="true" />
                {copy.emailCta}
              </a>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-emerald-400/60 hover:text-emerald-300"
              >
                <WhatsAppIcon className="size-3.5" />
                {copy.waCta}
              </a>
            </div>
          </div>

          {/* Explore */}
          <nav aria-label={copy.explore} className="lg:col-span-2">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
              <span className="size-2 rounded-full bg-cobalt-sky" aria-hidden="true" />
              {copy.explore}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {exploreLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    href={localeHref(lang, link.href)}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {link.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services (deep-linked to split ServicesStage!) */}
          <nav aria-label={copy.services} className="lg:col-span-3">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
              <span className="size-2 rounded-full bg-cobalt-sky" aria-hidden="true" />
              {copy.services}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`${localeHref(lang, "/")}?service=${service.id}#services`}
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("ah:open-service", { detail: service.id })
                      )
                    }
                    className="group flex items-center justify-between text-white/70 transition-colors hover:text-white"
                  >
                    <span>{service.title[lang]}</span>
                    <ForwardArrow
                      className="size-3 text-cobalt-sky opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Direct Contact */}
          <div className="space-y-4 lg:col-span-3">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
              <span className="size-2 rounded-full bg-cobalt-sky" aria-hidden="true" />
              {copy.contact}
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 break-all font-mono text-white/85 transition-colors hover:text-cobalt-soft"
                >
                  <Mail className="size-4 shrink-0 text-cobalt-sky" aria-hidden="true" />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-flex items-center gap-2 font-mono text-white/85 transition-colors hover:text-emerald-300"
                >
                  <WhatsAppIcon className="size-4 shrink-0 text-emerald-400" />
                  {BRAND.whatsapp.display}
                </a>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Link
                href={switchLangHref(pathname)}
                hrefLang={lang === "ar" ? "en" : "ar"}
                className="inline-flex h-9 items-center rounded-xl border border-white/15 px-3.5 text-xs font-semibold text-white/85 transition-colors hover:border-cobalt-sky hover:text-white"
              >
                {copy.switchLang}
              </Link>
              <a
                href="#main"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 px-3.5 text-xs font-semibold text-white/85 transition-colors hover:border-white hover:text-white"
              >
                <ArrowUp className="size-3.5" aria-hidden="true" />
                {copy.top}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-xs text-white/65 sm:flex-row">
          <p>{copy.rights}</p>
          <ul className="flex flex-wrap items-center justify-center gap-5">
            {BRAND.socials.map((social) => (
              <li key={social.key}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
