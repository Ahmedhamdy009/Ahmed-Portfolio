"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Code2,
  ExternalLink,
  Gauge,
  Globe,
  LayoutTemplate,
  Mail,
  Menu,
  MonitorSmartphone,
  PenTool,
  RefreshCw,
  Search,
  ShoppingBag,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  BRAND,
  NAV_LINKS,
  PROJECTS,
  SERVICES,
  type ServiceIcon,
} from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, switchLangHref } from "@/lib/utils";

const SERVICE_ICONS: Record<ServiceIcon, LucideIcon> = {
  code: Code2,
  cart: ShoppingBag,
  layout: LayoutTemplate,
  refresh: RefreshCw,
  gauge: Gauge,
  search: Search,
  pen: PenTool,
  devices: MonitorSmartphone,
};

const CORE_IDS = new Set(["custom-wordpress", "woocommerce", "elementor", "frontend"]);
const SPOTLIGHT = PROJECTS[0]; // One-Shop — real WebP screenshot & live URL

const COPY = {
  ar: {
    utilityTag: "تطوير WordPress وWooCommerce وواجهات أمامية عالية الأداء",
    utilityWa: "واتساب مباشر",
    navLabel: "التنقل الرئيسي",
    homeLabel: "أحمد حمدي — الصفحة الرئيسية",
    roleLine: "WordPress & Frontend",
    cta: "ابدأ مشروعك",
    switchLabel: "التبديل إلى الإنجليزية",
    switchShort: "EN",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    menuLabel: "قائمة التنقل",
    colDev: "التطوير والبرمجة",
    colGrowth: "الأداء والتصميم والتحسين",
    spotlightLabel: "من أبرز الأعمال الحية",
    livePreview: "معاينة حية",
    allProjects: "كل المشاريع (07)",
    megaFooter: "تبحث عن خطة واضحة لمشروعك؟ ابنِ موجزك خلال دقيقة أو تواصل مباشرة.",
    megaFooterCta: "استعراض كل الخدمات",
    mobileServices: "الخدمات الثماني",
    emailBtn: "بريد مباشر",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    utilityTag: "High-performance WordPress, WooCommerce & Frontend Engineering",
    utilityWa: "Direct WhatsApp",
    navLabel: "Primary navigation",
    homeLabel: "Ahmed Hamdy — home",
    roleLine: "WordPress & Frontend",
    cta: "Start a project",
    switchLabel: "Switch to Arabic",
    switchShort: "AR",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuLabel: "Navigation menu",
    colDev: "Development & Build",
    colGrowth: "Performance, Design & SEO",
    spotlightLabel: "Featured Live Project",
    livePreview: "Live site",
    allProjects: "All projects (07)",
    megaFooter: "Planning a new build? Prepare your scope brief in under a minute or reach out directly.",
    megaFooterCta: "Explore all services",
    mobileServices: "All 8 services",
    emailBtn: "Email",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

export default function Navbar() {
  const lang = useLang();
  const pathname = usePathname();
  const copy = COPY[lang];

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const megaTriggerRef = useRef<HTMLAnchorElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const suppressFocusOpenRef = useRef(false);

  const current = pathname.replace(/\/+$/g, "") || "/";
  const isHomeRoute = current === "/" || current === "/ar" || current === "/en";

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (megaOpen) {
          suppressFocusOpenRef.current = true;
          setMegaOpen(false);
          megaTriggerRef.current?.focus();
          window.requestAnimationFrame(() => {
            suppressFocusOpenRef.current = false;
          });
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileTriggerRef.current?.focus();
        }
      }
      if (mobileOpen && event.key === "Tab" && menuRef.current) {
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
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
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

  function openService(serviceId: string) {
    setMegaOpen(false);
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("ah:open-service", { detail: serviceId }));
  }

  const coreServices = SERVICES.filter((s) => CORE_IDS.has(s.id));
  const growthServices = SERVICES.filter((s) => !CORE_IDS.has(s.id));
  const targetLang = lang === "ar" ? "en" : "ar";
  const switchHref = switchLangHref(pathname);
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <header
      className={cn(
        "on-dark fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/12 bg-obsidian/95 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          : "border-b border-white/[0.06] bg-obsidian/82 backdrop-blur-md"
      )}
    >
      {/* Slim Executive Utility Bar */}
      <div className="hidden border-b border-white/[0.08] bg-black/55 lg:block">
        <div className="shell-wide flex h-8 items-center justify-between text-xs text-white/80">
          <div className="flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-cobalt-sky" aria-hidden="true" />
            <span className="font-medium">{copy.utilityTag}</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${BRAND.email}`}
              dir="ltr"
              className="font-mono text-white/75 transition-colors hover:text-white"
            >
              {BRAND.email}
            </a>
            <span className="text-white/25" aria-hidden="true">|</span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
            >
              <WhatsAppIcon className="size-3.5" />
              {copy.utilityWa}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="shell-wide relative flex h-[72px] items-center justify-between gap-3 lg:h-[76px]">
        <Link
          href={localeHref(lang, "/")}
          aria-label={copy.homeLabel}
          className="group flex shrink-0 items-center gap-3 rounded-xl"
        >
          <span
            dir="ltr"
            className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-cobalt to-cobalt-deep text-sm font-extrabold text-white shadow-[0_10px_25px_-8px_rgba(37,99,235,0.75)] transition-transform duration-300 group-hover:scale-105"
          >
            AH<span className="text-cobalt-soft">.</span>
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-[15px] font-extrabold text-white">{BRAND.name[lang]}</span>
            <span dir="ltr" className="mt-1 font-mono text-[10px] tracking-[0.12em] text-cobalt-soft">
              {copy.roleLine}
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label={copy.navLabel} className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);

            if (link.key === "services") {
              return (
                <div
                  key={link.key}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                  onFocus={() => {
                    if (!suppressFocusOpenRef.current) setMegaOpen(true);
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                      setMegaOpen(false);
                    }
                  }}
                >
                  <Link
                    ref={megaTriggerRef}
                    href={localeHref(lang, link.href)}
                    aria-haspopup="true"
                    aria-expanded={megaOpen}
                    aria-controls="services-mega-menu"
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all",
                      megaOpen || active
                        ? "bg-white/10 text-white"
                        : "text-white/80 hover:bg-white/[0.06] hover:text-white"
                    )}
                  >
                    <span>{link.label[lang]}</span>
                    <ChevronDown
                      className={cn(
                        "size-4 text-cobalt-sky transition-transform duration-200",
                        megaOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </Link>

                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        id="services-mega-menu"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="fixed left-1/2 top-[108px] z-50 w-[min(1080px,calc(100vw-2rem))] -translate-x-1/2 pt-2"
                      >
                        <div className="grid grid-cols-12 overflow-hidden rounded-2xl border border-white/12 bg-carbon/98 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.92)] backdrop-blur-2xl">
                          {/* Col 1 */}
                          <div className="col-span-4 border-e border-white/[0.08] p-5">
                            <div className="mb-3 flex items-center justify-between px-2">
                              <span className="text-[11px] font-bold text-cobalt-soft">{copy.colDev}</span>
                              <span dir="ltr" className="font-mono text-[10px] text-white/55">04</span>
                            </div>
                            <div className="space-y-1">
                              {coreServices.map((srv) => {
                                const Icon = SERVICE_ICONS[srv.icon];
                                return (
                                  <Link
                                    key={srv.id}
                                    href={`${localeHref(lang, "/")}?service=${srv.id}#services`}
                                    onClick={() => openService(srv.id)}
                                    className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-white/10 hover:bg-white/[0.06]"
                                  >
                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-cobalt-soft transition-colors group-hover:bg-cobalt group-hover:text-white">
                                      <Icon className="size-4" aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="truncate text-sm font-bold text-white transition-colors group-hover:text-cobalt-soft">
                                        {srv.title[lang]}
                                      </p>
                                      <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-white/60">
                                        {srv.summary[lang]}
                                      </p>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>

                          {/* Col 2 */}
                          <div className="col-span-4 border-e border-white/[0.08] p-5">
                            <div className="mb-3 flex items-center justify-between px-2">
                              <span className="text-[11px] font-bold text-cobalt-soft">{copy.colGrowth}</span>
                              <span dir="ltr" className="font-mono text-[10px] text-white/55">04</span>
                            </div>
                            <div className="space-y-1">
                              {growthServices.map((srv) => {
                                const Icon = SERVICE_ICONS[srv.icon];
                                return (
                                  <Link
                                    key={srv.id}
                                    href={`${localeHref(lang, "/")}?service=${srv.id}#services`}
                                    onClick={() => openService(srv.id)}
                                    className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-all hover:border-white/10 hover:bg-white/[0.06]"
                                  >
                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-cobalt-soft transition-colors group-hover:bg-cobalt group-hover:text-white">
                                      <Icon className="size-4" aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0 flex-1">
                                      <p className="truncate text-sm font-bold text-white transition-colors group-hover:text-cobalt-soft">
                                        {srv.title[lang]}
                                      </p>
                                      <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-white/60">
                                        {srv.summary[lang]}
                                      </p>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>

                          {/* Col 3: Real project spotlight */}
                          <div className="col-span-4 flex flex-col justify-between bg-gradient-to-b from-graphite to-obsidian p-5">
                            <div>
                              <span className="mb-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-cobalt-soft">
                                <Sparkles className="size-3.5" aria-hidden="true" />
                                {copy.spotlightLabel}
                              </span>
                              <div className="mb-3 overflow-hidden rounded-xl border border-white/12 bg-black">
                                <Image
                                  src={SPOTLIGHT.image}
                                  alt={SPOTLIGHT.imageAlt[lang]}
                                  width={640}
                                  height={400}
                                  className="aspect-[16/10] w-full object-cover"
                                />
                              </div>
                              <div className="flex items-center justify-between gap-2">
                                <p dir="ltr" className="text-sm font-extrabold text-white">
                                  {SPOTLIGHT.name}
                                </p>
                                <span
                                  dir="ltr"
                                  className="rounded-full bg-emerald/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300"
                                >
                                  {SPOTLIGHT.metrics.score} · {SPOTLIGHT.metrics.load}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] leading-relaxed text-white/65">
                                {SPOTLIGHT.tagline[lang]}
                              </p>
                            </div>

                            <div className="mt-4 space-y-2 border-t border-white/10 pt-3">
                              <div className="flex gap-2">
                                {SPOTLIGHT.liveUrl && (
                                  <a
                                    href={SPOTLIGHT.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-white/10 py-2 text-[11px] font-bold text-white transition-colors hover:bg-white/20"
                                  >
                                    <ExternalLink className="size-3" aria-hidden="true" />
                                    {copy.livePreview}
                                  </a>
                                )}
                                <Link
                                  href={localeHref(lang, "/projects")}
                                  onClick={() => setMegaOpen(false)}
                                  className="inline-flex flex-1 items-center justify-center rounded-lg bg-white py-2 text-[11px] font-extrabold text-obsidian transition-colors hover:bg-cobalt-tint"
                                >
                                  {copy.allProjects}
                                </Link>
                              </div>
                              <Link
                                href={localeHref(lang, `/project/${SPOTLIGHT.slug}`)}
                                onClick={() => setMegaOpen(false)}
                                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-cobalt py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-cobalt-deep"
                              >
                                {copy.cta}
                                <ForwardArrow className="size-3.5" aria-hidden="true" />
                              </Link>
                            </div>
                          </div>

                          {/* Mega footer bar */}
                          <div className="col-span-12 flex items-center justify-between border-t border-white/[0.08] bg-black/55 px-6 py-3 text-xs">
                            <span className="text-white/65">{copy.megaFooter}</span>
                            <Link
                              href={localeHref(lang, "/#services")}
                              onClick={() => setMegaOpen(false)}
                              className="inline-flex items-center gap-1.5 font-bold text-cobalt-soft transition-colors hover:text-white"
                            >
                              {copy.megaFooterCta}
                              <ForwardArrow className="size-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={link.key}
                href={localeHref(lang, link.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-xl px-3.5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors",
                  active
                    ? "bg-white/10 text-white"
                    : "text-white/80 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                {link.label[lang]}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={switchHref}
            hrefLang={targetLang}
            lang={targetLang}
            aria-label={copy.switchLabel}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 font-mono text-[11px] font-bold tracking-[0.06em] text-white transition-colors hover:border-cobalt-sky hover:bg-white/10"
          >
            <Globe className="size-3.5 text-cobalt-soft" aria-hidden="true" />
            <span dir="ltr">{copy.switchShort}</span>
          </Link>

          <Link
            href={localeHref(lang, "/#brief")}
            className="hidden h-10 items-center gap-2 rounded-xl bg-cobalt px-4 text-sm font-extrabold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.65)] transition-all hover:-translate-y-0.5 hover:bg-cobalt-deep sm:inline-flex"
          >
            <span>{copy.cta}</span>
            <ForwardArrow className="size-4" aria-hidden="true" />
          </Link>

          <button
            ref={mobileTriggerRef}
            type="button"
            aria-label={mobileOpen ? copy.menuClose : copy.menuOpen}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={menuRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={copy.menuLabel}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-obsidian lg:hidden"
          >
            <div className="max-h-[calc(100vh-4.5rem)] space-y-2 overflow-y-auto px-4 py-5 pb-24">
              <div className="mb-3 flex justify-end">
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    mobileTriggerRef.current?.focus();
                  }}
                  aria-label={copy.menuClose}
                  className="inline-flex size-9 items-center justify-center rounded-lg border border-white/15 text-white/80 hover:text-white"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.key}
                  href={localeHref(lang, link.href)}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-xl border px-4 py-3 text-base font-bold transition-colors",
                    isActive(link.href)
                      ? "border-cobalt/50 bg-cobalt/15 text-white"
                      : "border-transparent text-white/90 hover:border-white/10 hover:bg-white/5"
                  )}
                >
                  {link.label[lang]}
                </Link>
              ))}

              <div className="mt-3 border-t border-white/10 pt-3">
                <p className="mb-2 px-4 text-xs font-bold text-cobalt-soft">{copy.mobileServices}</p>
                <div className="grid grid-cols-1 gap-1">
                  {SERVICES.map((srv) => (
                    <Link
                      key={srv.id}
                      href={`${localeHref(lang, "/")}?service=${srv.id}#services`}
                      onClick={() => openService(srv.id)}
                      className="flex items-center justify-between rounded-lg px-4 py-2.5 text-sm text-white/75 transition-colors hover:bg-white/5 hover:text-white"
                    >
                      <span>{srv.title[lang]}</span>
                      <ForwardArrow className="size-3.5 text-cobalt-sky" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cobalt py-3 text-sm font-bold text-white"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {copy.emailBtn}
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-dark py-3 text-sm font-bold text-white transition-colors hover:bg-emerald"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
