"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Globe, Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, pad2, switchLangHref } from "@/lib/utils";

const COPY = {
  ar: {
    navLabel: "التنقل الرئيسي",
    homeLabel: "أحمد حمدي — الصفحة الرئيسية",
    roleLine: "WordPress & Frontend",
    cta: "ابدأ مشروعك",
    switchLabel: "التبديل إلى الإنجليزية",
    switchShort: "EN",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    menuLabel: "قائمة التنقل",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    navLabel: "Primary navigation",
    homeLabel: "Ahmed Hamdy — home",
    roleLine: "WordPress & Frontend",
    cta: "Start a project",
    switchLabel: "Switch to Arabic",
    switchShort: "AR",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuLabel: "Navigation menu",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

export default function Navbar() {
  const lang = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const copy = COPY[lang];

  const current = pathname.replace(/\/+$/g, "") || "/";
  const isHomeRoute = current === "/" || current === "/ar" || current === "/en";

  // Close the mobile menu after every navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active homepage section (#services / #process) for desktop nav feedback.
  useEffect(() => {
    if (!isHomeRoute || typeof IntersectionObserver === "undefined") {
      setActiveSection(null);
      return;
    }
    const ids = ["services", "process"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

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
    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isHomeRoute]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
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
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  const isActive = (href: string) => {
    if (href.includes("#")) {
      const hash = href.split("#")[1];
      return isHomeRoute && activeSection === hash;
    }
    if (href === "/") return isHomeRoute && !activeSection;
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
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-canvas transition-colors duration-300",
        scrolled ? "border-hairline bg-canvas shadow-[0_1px_0_0_rgba(15,18,24,0.04)]" : "border-transparent"
      )}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-3">
        <Link
          href={localeHref(lang, "/")}
          aria-label={copy.homeLabel}
          className="group flex shrink-0 items-center gap-3 rounded-sm"
        >
          <span
            className="flex size-10 items-center justify-center bg-cobalt text-sm font-bold leading-none text-white transition-colors duration-300 group-hover:bg-ink"
            dir="ltr"
          >
            AH
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="text-[15px] font-bold text-ink">{BRAND.name[lang]}</span>
            <span
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted"
              dir="ltr"
            >
              {copy.roleLine}
            </span>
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
                  "relative px-3.5 py-2 text-sm transition-colors",
                  active ? "font-semibold text-ink" : "font-medium text-muted hover:text-ink"
                )}
              >
                {link.label[lang]}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-1 h-0.5 bg-cobalt"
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
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-hairline-strong px-3.5 font-mono text-[11px] font-medium tracking-[0.08em] text-ink transition-colors hover:border-ink"
          >
            <Globe className="size-3.5" aria-hidden="true" />
            <span dir="ltr">{copy.switchShort}</span>
          </Link>

          <Link
            href={localeHref(lang, "/#brief")}
            className="hidden h-10 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold text-canvas transition-colors hover:bg-cobalt sm:inline-flex"
          >
            {copy.cta}
            <ForwardArrow className="size-3.5 shrink-0" aria-hidden="true" />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={copy.menuOpen}
            className="inline-flex size-10 items-center justify-center rounded-full border border-hairline-strong text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas lg:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={copy.menuLabel}
          className="on-dark fixed inset-0 z-[60] flex flex-col bg-obsidian text-white lg:hidden"
        >
          <div className="flex h-[72px] shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5 sm:px-8">
            <Link
              href={localeHref(lang, "/")}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-sm"
            >
              <span
                className="flex size-10 items-center justify-center bg-cobalt text-sm font-bold leading-none text-white"
                dir="ltr"
              >
                AH
              </span>
              <span className="text-[15px] font-bold text-white">{BRAND.name[lang]}</span>
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={closeMenu}
              aria-label={copy.menuClose}
              className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={copy.navLabel} className="flex flex-1 flex-col overflow-y-auto px-5 py-6 sm:px-8">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <li key={link.key} className="border-b border-white/10">
                    <Link
                      href={localeHref(lang, link.href)}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-4"
                    >
                      <span className="font-mono text-xs font-medium text-white/35" dir="ltr">
                        {pad2(index + 1)}
                      </span>
                      <span
                        className={cn(
                          "text-2xl font-bold transition-colors sm:text-3xl",
                          active ? "text-white" : "text-white/70 hover:text-white"
                        )}
                      >
                        {link.label[lang]}
                      </span>
                      {active && (
                        <span className="ms-auto size-2 self-center rounded-full bg-cobalt-tint" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-4">
              <Link
                href={localeHref(lang, "/#brief")}
                onClick={() => setOpen(false)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-obsidian transition-colors hover:bg-cobalt-tint"
              >
                {copy.cta}
                <ForwardArrow className="size-4 shrink-0" aria-hidden="true" />
              </Link>
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="break-all font-mono text-xs text-white/65 underline-offset-4 hover:text-white hover:underline"
                  dir="ltr"
                >
                  {BRAND.email}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-white/80 hover:text-white"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
