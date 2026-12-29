"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/data/portfolio-data";
import { useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, switchLangHref } from "@/lib/utils";

const COPY = {
  ar: {
    navLabel: "التنقل الرئيسي",
    homeLabel: "أحمد حمدي — الصفحة الرئيسية",
    cta: "ابدأ مشروعك",
    switchLabel: "التبديل إلى الإنجليزية",
    switchShort: "EN",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
  },
  en: {
    navLabel: "Primary navigation",
    homeLabel: "Ahmed Hamdy — home",
    cta: "Start a project",
    switchLabel: "Switch to Arabic",
    switchShort: "AR",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
} as const;

export default function Navbar() {
  const lang = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const copy = COPY[lang];

  // Close the mobile menu after every navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = pathname.replace(/\/+$/g, "") || "/";
  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    if (href === "/") return current === "/" || current === "/ar" || current === "/en";
    const target = localeHref(lang, href).replace(/\/+$/g, "") || "/";
    if (href === "/projects") {
      return (
        current === target ||
        current.startsWith("/project/") ||
        current.startsWith("/en/project/")
      );
    }
    return current === target || current.startsWith(`${target}/`);
  };

  const targetLang = lang === "ar" ? "en" : "ar";
  const switchHref = switchLangHref(pathname);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3 md:h-[68px]">
        <Link
          href={localeHref(lang, "/")}
          aria-label={copy.homeLabel}
          className="flex shrink-0 items-center gap-3 rounded-sm"
        >
          <span className="text-[22px] font-bold leading-none tracking-tight text-ink" dir="ltr">
            AH<span className="text-cobalt">.</span>
          </span>
          <span className="hidden h-6 w-px bg-hairline-strong sm:block" aria-hidden="true" />
          <span className="hidden font-mono text-[11px] tracking-[0.12em] text-muted lg:inline" dir="ltr">
            WORDPRESS &amp; FRONTEND
          </span>
        </Link>

        <nav aria-label={copy.navLabel} className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.key}
                href={localeHref(lang, link.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium transition-colors",
                  active ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {link.label[lang]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-cobalt"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={targetLang}
            lang={targetLang}
            aria-label={copy.switchLabel}
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline bg-surface px-3 font-mono text-xs font-medium text-ink transition-colors hover:border-cobalt hover:text-cobalt"
          >
            <Globe className="size-4" aria-hidden="true" />
            <span dir="ltr">{copy.switchShort}</span>
          </Link>

          <Link
            href={localeHref(lang, "/#brief")}
            className="hidden h-10 items-center rounded-md bg-cobalt px-4 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover sm:inline-flex"
          >
            {copy.cta}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? copy.menuClose : copy.menuOpen}
            className="inline-flex size-10 items-center justify-center rounded-md border border-hairline bg-surface text-ink transition-colors hover:border-hairline-strong lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-hairline bg-canvas lg:hidden">
          <nav aria-label={copy.navLabel} className="shell py-2">
            <ul>
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.key} className="border-b border-hairline last:border-b-0">
                    <Link
                      href={localeHref(lang, link.href)}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between py-3.5 text-base font-medium transition-colors",
                        active ? "text-cobalt" : "text-ink hover:text-cobalt"
                      )}
                    >
                      {link.label[lang]}
                      {active && <span className="size-1.5 rounded-full bg-cobalt" aria-hidden="true" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href={localeHref(lang, "/#brief")}
              onClick={() => setOpen(false)}
              className="mb-3 mt-4 inline-flex h-11 w-full items-center justify-center rounded-md bg-cobalt px-5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
            >
              {copy.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
