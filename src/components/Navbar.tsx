"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Globe, Search } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, switchLangHref } from "@/lib/utils";

const COPY = {
  ar: {
    navLabel: "التنقل الرئيسي",
    homeLabel: "أحمد حمدي — الرئيسية",
    cmdLabel: "بحث سريع",
    cta: "ابدأ مشروعاً",
    switchLabel: "Switch to English",
    switchShort: "EN",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    menuLabel: "قائمة التنقل",
    email: "البريد الإلكتروني",
    wa: "واتساب",
  },
  en: {
    navLabel: "Primary navigation",
    homeLabel: "Ahmed Hamdy — home",
    cmdLabel: "Search",
    cta: "Start a project",
    switchLabel: "التبديل للعربية",
    switchShort: "AR",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuLabel: "Navigation menu",
    email: "Email",
    wa: "WhatsApp",
  },
} as const;

export default function Navbar() {
  const lang = useLang();
  const pathname = usePathname();
  const copy = COPY[lang];

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const current = pathname.replace(/\/+$/g, "") || "/";
  const isHomeRoute = current === "/" || current === "/ar" || current === "/en";

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHomeRoute || typeof IntersectionObserver === "undefined") {
      setActiveSection(null);
      return;
    }
    const ids = ["services", "process"];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActiveSection(ids.find((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );
    for (const el of els) observer.observe(el);
    return () => observer.disconnect();
  }, [isHomeRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href.includes("#")) return isHomeRoute && activeSection === href.split("#")[1];
    if (href === "/") return isHomeRoute && !activeSection;
    const target = localeHref(lang, href).replace(/\/+$/g, "") || "/";
    if (href === "/projects") {
      return current === target || current.startsWith("/project/") || current.startsWith("/en/project/");
    }
    return current === target || current.startsWith(`${target}/`);
  };

  const targetLang = lang === "ar" ? "en" : "ar";
  const switchHref = switchLangHref(pathname);
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:top-5">
        <div
          className={cn(
            "pointer-events-auto mx-auto flex h-14 max-w-4xl items-center justify-between gap-2 rounded-full border px-2 transition-[background-color,border-color,box-shadow] duration-500 studio-ease sm:px-2.5",
            scrolled
              ? "border-white/[0.11] bg-carbon/90 shadow-[0_16px_48px_-16px_rgba(0,0,0,0.8)] backdrop-blur-2xl"
              : "border-white/[0.08] bg-carbon/70 backdrop-blur-xl"
          )}
        >
          {/* Wordmark — flat, quiet, zero gradient tile */}
          <Link
            href={localeHref(lang, "/")}
            aria-label={copy.homeLabel}
            className="flex shrink-0 items-center gap-2 rounded-full ps-3 pe-2 text-sm font-semibold tracking-tight text-ink transition-opacity hover:opacity-80"
          >
            <span dir="ltr" className="font-mono text-sm font-semibold text-ink">
              AH<span className="text-cobalt-sky">.</span>
            </span>
          </Link>

          {/* Quiet Center Nav */}
          <nav aria-label={copy.navLabel} className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.key}
                  href={localeHref(lang, link.href)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-200",
                    active ? "text-ink" : "text-secondary hover:text-ink"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-island-pill"
                      aria-hidden="true"
                      className="absolute inset-0 z-0 rounded-full bg-white/[0.08] ring-1 ring-white/[0.07]"
                      transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                    />
                  )}
                  <span className="relative z-10">{link.label[lang]}</span>
                </Link>
              );
            })}
          </nav>

          {/* Quiet Right Controls */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("ah:open-cmd"))}
              aria-label={copy.cmdLabel}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-white/[0.06] hover:text-ink"
            >
              <Search className="size-4" strokeWidth={1.5} aria-hidden="true" />
              <kbd
                dir="ltr"
                className="hidden rounded-md border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-secondary md:inline"
              >
                ⌘K
              </kbd>
            </button>

            <Link
              href={switchHref}
              hrefLang={targetLang}
              lang={targetLang}
              aria-label={copy.switchLabel}
              className="inline-flex h-9 items-center gap-1 rounded-full px-2.5 font-mono text-[11px] font-medium text-secondary transition-colors hover:bg-white/[0.06] hover:text-ink"
            >
              <Globe className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              <span dir="ltr">{copy.switchShort}</span>
            </Link>

            {/* Primary Button-in-Button Off-White Pill */}
            <Link
              href={localeHref(lang, "/#brief")}
              className="group hidden h-9 items-center gap-2 rounded-full bg-ink pe-1 ps-4 text-[13px] font-medium text-obsidian transition-transform duration-300 studio-ease active:scale-[0.98] sm:inline-flex"
            >
              <span>{copy.cta}</span>
              <span className="flex size-7 items-center justify-center rounded-full bg-obsidian/10 transition-transform duration-300 studio-ease group-hover:scale-105">
                <ForwardArrow
                  className={cn(
                    "size-3.5 transition-transform duration-300 studio-ease",
                    lang === "ar" ? "group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"
                  )}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
            </Link>

            {/* Morphing Hamburger Button (Mobile) */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? copy.menuClose : copy.menuOpen}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-overlay"
              className="relative inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] text-ink transition-colors hover:bg-white/[0.06] lg:hidden"
            >
              <span className="sr-only">{mobileOpen ? copy.menuClose : copy.menuOpen}</span>
              <span
                className={cn(
                  "absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 studio-ease",
                  mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-[3.5px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 studio-ease",
                  mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-[3.5px]"
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Glass Mobile Overlay with Staggered Reveal */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={copy.menuLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-obsidian/94 px-6 pb-28 pt-28 backdrop-blur-3xl lg:hidden"
          >
            <nav aria-label={copy.navLabel} className="space-y-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.key}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.05 * idx,
                    ease: [0.32, 0.72, 0, 1],
                  }}
                >
                  <Link
                    href={localeHref(lang, link.href)}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center justify-between border-b border-white/[0.07] py-4 text-2xl font-medium transition-colors",
                      isActive(link.href) ? "text-ink" : "text-secondary hover:text-ink"
                    )}
                  >
                    <span>{link.label[lang]}</span>
                    <ForwardArrow className="size-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5 text-sm">
              <a
                href={`mailto:${BRAND.email}`}
                dir="ltr"
                className="font-mono text-xs text-secondary hover:text-ink"
              >
                {BRAND.email}
              </a>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-ink"
              >
                <WhatsAppIcon className="size-4 text-emerald" />
                {copy.wa}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
