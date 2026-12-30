"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Globe,
  Mail,
  Menu,
  Search,
  X,
} from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, switchLangHref } from "@/lib/utils";

const COPY = {
  ar: {
    navLabel: "التنقل الرئيسي",
    homeLabel: "أحمد حمدي — الصفحة الرئيسية",
    cmdLabel: "فتح البحث السريع",
    cmdShort: "بحث",
    cta: "ابدأ مشروعك",
    switchLabel: "التبديل إلى الإنجليزية",
    switchShort: "EN",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    menuLabel: "قائمة التنقل",
    email: "البريد",
    wa: "واتساب",
  },
  en: {
    navLabel: "Primary navigation",
    homeLabel: "Ahmed Hamdy — home",
    cmdLabel: "Open quick search",
    cmdShort: "Search",
    cta: "Start a project",
    switchLabel: "Switch to Arabic",
    switchShort: "AR",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuLabel: "Navigation menu",
    email: "Email",
    wa: "WhatsApp",
  },
} as const;

/**
 * Floating Centered Glass Command Island Navbar (Linear/Vercel aesthetic).
 * Zero agency utility bar; features shared-element active pill & `⌘K` trigger.
 */
export default function Navbar() {
  const lang = useLang();
  const pathname = usePathname();
  const copy = COPY[lang];

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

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
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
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
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = Array.from(
        menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href.includes("#")) {
      const hash = href.split("#")[1];
      return isHomeRoute && activeSection === hash;
    }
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
      <header className="on-dark pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
        <div
          className={cn(
            "pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 rounded-2xl border px-2.5 transition-all duration-300 sm:h-[60px] sm:px-3.5",
            scrolled
              ? "border-white/15 bg-carbon/88 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl"
              : "border-white/10 bg-carbon/70 shadow-[0_12px_40px_-22px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          )}
        >
          {/* Brand */}
          <Link
            href={localeHref(lang, "/")}
            aria-label={copy.homeLabel}
            className="group flex shrink-0 items-center gap-2.5 rounded-xl pe-2"
          >
            <span
              dir="ltr"
              className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-cobalt to-cobalt-sky text-xs font-black text-white shadow-[0_8px_20px_-6px_rgba(56,189,248,0.55)] transition-transform duration-300 group-hover:scale-105"
            >
              AH.
            </span>
            <span className="hidden text-sm font-extrabold text-white sm:inline">
              {BRAND.name[lang]}
            </span>
          </Link>

          {/* Centered Links with Shared-Element Pill */}
          <nav aria-label={copy.navLabel} className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.key}
                  href={localeHref(lang, link.href)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-xl px-3.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors",
                    active ? "text-white" : "text-white/70 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-xl border border-white/10 bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {link.label[lang]}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: ⌘K + Lang + CTA */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("ah:open-cmd"))}
              aria-label={copy.cmdLabel}
              className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 text-xs font-semibold text-white/75 transition-colors hover:border-cobalt-sky/60 hover:bg-white/[0.08] hover:text-white sm:px-3"
            >
              <Search className="size-3.5 text-cobalt-sky" aria-hidden="true" />
              <span className="hidden sm:inline">{copy.cmdShort}</span>
              <kbd
                dir="ltr"
                className="hidden rounded border border-white/15 bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-white/65 md:inline"
              >
                ⌘K
              </kbd>
            </button>

            <Link
              href={switchHref}
              hrefLang={targetLang}
              lang={targetLang}
              aria-label={copy.switchLabel}
              className="inline-flex h-9 items-center gap-1 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 font-mono text-[11px] font-bold text-white/90 transition-colors hover:border-cobalt-sky/60 hover:text-white"
            >
              <Globe className="size-3.5 text-cobalt-sky" aria-hidden="true" />
              <span dir="ltr">{copy.switchShort}</span>
            </Link>

            <Link
              href={localeHref(lang, "/#brief")}
              className="hidden h-9 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-extrabold text-obsidian transition-all hover:-translate-y-0.5 hover:bg-cobalt-tint sm:inline-flex"
            >
              {copy.cta}
              <ForwardArrow className="size-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={copy.menuOpen}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-sheet"
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white hover:bg-white/10 lg:hidden"
            >
              <Menu className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-nav-sheet"
            role="dialog"
            aria-modal="true"
            aria-label={copy.menuLabel}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="on-dark fixed inset-0 z-[70] flex flex-col bg-obsidian/98 p-5 text-white backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="flex items-center gap-2.5">
                <span
                  dir="ltr"
                  className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-cobalt to-cobalt-sky text-xs font-black text-white"
                >
                  AH.
                </span>
                <span className="font-extrabold">{BRAND.name[lang]}</span>
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  toggleRef.current?.focus();
                }}
                aria-label={copy.menuClose}
                className="inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-6 flex-1 space-y-1 overflow-y-auto">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.key}
                  href={localeHref(lang, link.href)}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-extrabold transition-colors",
                    isActive(link.href)
                      ? "bg-cobalt/20 text-white"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <span>{link.label[lang]}</span>
                  <ForwardArrow className="size-4 text-cobalt-sky" aria-hidden="true" />
                </Link>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-extrabold text-obsidian"
              >
                <Mail className="size-4 text-cobalt" aria-hidden="true" />
                {copy.email}
              </a>
              <a
                href={BRAND.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-dark py-3 text-sm font-bold text-white"
              >
                <WhatsAppIcon className="size-4" />
                {copy.wa}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
