"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Gauge,
  LayoutTemplate,
  Mail,
  MonitorSmartphone,
  PenTool,
  RefreshCw,
  Search,
  ShoppingBag,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  BRAND,
  SERVICE_BRIEF_PRESETS,
  SERVICES,
  type Service,
  type ServiceIcon,
} from "@/data/portfolio-data";
import SpotlightCard from "@/components/SpotlightCard";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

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

// Asymmetric 12-column Bento spans for visual hierarchy (4 + 4 + 4 / 6 + 6 / 4 + 4 + 4)
const BENTO_SPAN: Record<string, string> = {
  "custom-wordpress": "lg:col-span-6",
  woocommerce: "lg:col-span-6",
  elementor: "lg:col-span-4",
  performance: "lg:col-span-4",
  seo: "lg:col-span-4",
  redesign: "lg:col-span-4",
  figma: "lg:col-span-4",
  frontend: "lg:col-span-4",
};

const COPY = {
  ar: {
    eyebrow: "القدرات والخدمات",
    title: "ثماني خدمات هندسية في شبكة تفاعلية",
    desc: "اضغط على أي بطاقة لفتح التفاصيل الكاملة والتقنيات المطبّقة وخيارات الطلب المباشر.",
    inspect: "التفاصيل",
    close: "إغلاق",
    appliedTags: "التقنيات والمهارات المرتبطة",
    requestBtn: "تعبئة موجز المشروع بهذه الخدمة",
    waBtn: "مناقشة عبر واتساب",
    emailBtn: "إرسال بريد",
    waTemplate: (title: string) => `مرحباً أحمد، أرغب في الاستفسار عن خدمة: ${title}`,
  },
  en: {
    eyebrow: "Capabilities & services",
    title: "Eight engineering capabilities, interactively mapped",
    desc: "Select any card to open the detail drawer with full scope, applied technologies, and direct brief prefill.",
    inspect: "Inspect",
    close: "Close",
    appliedTags: "Applied technologies & skills",
    requestBtn: "Pre-fill brief with this service",
    waBtn: "Discuss on WhatsApp",
    emailBtn: "Email",
    waTemplate: (title: string) => `Hi Ahmed, I'd like to ask about: ${title}`,
  },
} as const;

function ServiceMiniVisual({ id }: { id: string }) {
  if (id === "performance") {
    return (
      <div aria-hidden="true" className="mt-5 space-y-2 rounded-xl border border-hairline bg-canvas p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] font-bold">
          <span className="text-muted">PageSpeed Target</span>
          <span className="text-emerald-ink">95+</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-paper">
          <div className="h-full w-[96%] rounded-full bg-emerald" />
        </div>
      </div>
    );
  }
  if (id === "seo") {
    return (
      <pre
        aria-hidden="true"
        dir="ltr"
        className="mt-5 overflow-hidden rounded-xl border border-hairline bg-obsidian p-3 font-mono text-[10px] leading-5 text-cobalt-soft"
      >
        {`{ "@type": "Person",\n  "knowsAbout": "Core Web Vitals" }`}
      </pre>
    );
  }
  if (id === "elementor") {
    return (
      <div aria-hidden="true" className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl border border-hairline bg-canvas p-2.5">
        <div className="col-span-3 h-4 rounded bg-cobalt/20" />
        <div className="col-span-2 h-8 rounded bg-white ring-1 ring-hairline" />
        <div className="h-8 rounded bg-obsidian/85" />
      </div>
    );
  }
  return null;
}

/**
 * Interactive Asymmetric Bento Capability Grid + Slide-Over Service Detail Drawer.
 * Zero resemblance to Kayan's split 5/7 dark panel.
 */
export default function ServicesStage() {
  const lang = useLang();
  const copy = COPY[lang];
  const [selected, setSelected] = useState<Service | null>(null);
  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const CornerArrow = lang === "ar" ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const openById = (id: string | null) => {
      if (!id) return;
      const found = SERVICES.find((s) => s.id === id);
      if (found) setSelected(found);
    };
    openById(new URLSearchParams(window.location.search).get("service"));
    const onOpen = (e: Event) => openById((e as CustomEvent<string>).detail);
    window.addEventListener("ah:open-service", onOpen);
    return () => window.removeEventListener("ah:open-service", onOpen);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  function buildBriefHref(serviceId: string) {
    const preset = SERVICE_BRIEF_PRESETS[serviceId];
    if (!preset) return localeHref(lang, "/#brief");
    const params = new URLSearchParams({
      type: preset.type,
      scopes: preset.scopes.join(","),
    });
    return `${localeHref(lang, "/")}?${params.toString()}#brief`;
  }

  function handleRequest(serviceId: string) {
    setSelected(null);
    const preset = SERVICE_BRIEF_PRESETS[serviceId];
    if (preset) {
      window.dispatchEvent(new CustomEvent("ah:brief-select", { detail: preset }));
    }
  }

  return (
    <section
      id="services"
      className="scroll-mt-24 border-b border-hairline bg-canvas py-20 sm:py-24"
    >
      <div className="shell">
        <header className="mb-12 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-cobalt/20 bg-cobalt-tint/60 px-3 py-1 font-mono text-[11px] font-bold text-cobalt-deep">
              <span className="size-1.5 rounded-full bg-cobalt" aria-hidden="true" />
              {copy.eyebrow}
            </p>
            <h2
              className={cn(
                "text-3xl font-black leading-[1.16] text-ink sm:text-5xl",
                lang === "en" && "tracking-[-0.03em]"
              )}
            >
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">{copy.desc}</p>
        </header>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {SERVICES.map((srv) => {
            const Icon = SERVICE_ICONS[srv.icon];
            const isHeroTile = srv.id === "custom-wordpress" || srv.id === "woocommerce";
            return (
              <SpotlightCard
                key={srv.id}
                tone={isHeroTile ? "dark" : "light"}
                className={cn(
                  "rounded-3xl border transition-all duration-300 hover:-translate-y-1",
                  BENTO_SPAN[srv.id] ?? "lg:col-span-4",
                  isHeroTile
                    ? "on-dark border-white/10 bg-obsidian text-white shadow-xl"
                    : "border-hairline-strong bg-white text-ink shadow-xs hover:border-cobalt/45 hover:shadow-lg"
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelected(srv)}
                  className="group flex h-full w-full cursor-pointer flex-col justify-between p-6 text-start sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          "flex size-12 items-center justify-center rounded-2xl transition-colors",
                          isHeroTile
                            ? "bg-cobalt text-white shadow-lg shadow-cobalt/40"
                            : "bg-canvas text-cobalt group-hover:bg-cobalt group-hover:text-white"
                        )}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span
                        dir="ltr"
                        className={cn(
                          "font-mono text-xs font-bold",
                          isHeroTile ? "text-cobalt-sky" : "text-muted"
                        )}
                      >
                        {srv.index}
                      </span>
                    </div>

                    <h3
                      className={cn(
                        "mt-5 font-black leading-snug",
                        isHeroTile ? "text-2xl text-white sm:text-3xl" : "text-xl text-ink"
                      )}
                    >
                      {srv.title[lang]}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-sm leading-relaxed",
                        isHeroTile ? "text-white/75" : "text-muted"
                      )}
                    >
                      {isHeroTile ? srv.description[lang] : srv.summary[lang]}
                    </p>

                    <ServiceMiniVisual id={srv.id} />
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t pt-4 border-current/10">
                    <div className="flex flex-wrap gap-1.5">
                      {srv.tags.slice(0, isHeroTile ? 3 : 2).map((tag) => (
                        <span
                          key={tag}
                          dir="ltr"
                          className={cn(
                            "rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold",
                            isHeroTile
                              ? "border border-white/15 bg-white/[0.06] text-white/85"
                              : "bg-canvas text-ink"
                          )}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 text-xs font-extrabold",
                        isHeroTile ? "text-cobalt-sky" : "text-cobalt"
                      )}
                    >
                      {copy.inspect}
                      <CornerArrow className="size-3.5 transition-transform group-hover:scale-110" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Slide-Over Service Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title[lang]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="on-dark fixed inset-0 z-[85] flex justify-end bg-obsidian/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ x: lang === "ar" ? "-100%" : "100%" }}
              animate={{ x: 0 }}
              exit={{ x: lang === "ar" ? "-100%" : "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto border-s border-white/12 bg-carbon p-6 text-white shadow-2xl sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <span dir="ltr" className="font-mono text-xs font-bold text-cobalt-sky">
                    SERVICE {selected.index} / 08
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label={copy.close}
                    className="inline-flex size-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white/80 hover:border-white hover:text-white"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </div>

                {(() => {
                  const DrawerIcon = SERVICE_ICONS[selected.icon];
                  return (
                    <div className="mt-6 flex size-14 items-center justify-center rounded-2xl bg-cobalt text-white shadow-lg shadow-cobalt/40">
                      <DrawerIcon className="size-7" aria-hidden="true" />
                    </div>
                  );
                })()}

                <h3 className="mt-5 text-2xl font-black text-white sm:text-3xl">
                  {selected.title[lang]}
                </h3>
                <p dir="ltr" className="mt-1 font-mono text-xs font-semibold text-cobalt-soft">
                  {selected.title.en}
                </p>

                <p className="mt-5 text-base leading-relaxed text-white/80">
                  {selected.description[lang]}
                </p>

                <div className="mt-7">
                  <p className="mb-3 text-xs font-bold text-white/60">{copy.appliedTags}</p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {selected.tags.map((tag) => (
                      <div
                        key={tag}
                        className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white/90"
                      >
                        <CheckCircle2 className="size-4 shrink-0 text-cobalt-sky" aria-hidden="true" />
                        <span dir="ltr" className="font-mono text-xs font-semibold">
                          {tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-white/10 pt-5">
                <Link
                  href={buildBriefHref(selected.id)}
                  onClick={() => handleRequest(selected.id)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-5 py-3.5 text-sm font-extrabold text-white transition-colors hover:bg-cobalt-deep"
                >
                  {copy.requestBtn}
                  <ForwardArrow className="size-4" aria-hidden="true" />
                </Link>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`${BRAND.whatsapp.url}?text=${encodeURIComponent(
                      copy.waTemplate(selected.title[lang])
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-dark py-3 text-xs font-bold text-white transition-colors hover:bg-emerald"
                  >
                    <WhatsAppIcon className="size-4" />
                    {copy.waBtn}
                  </a>
                  <a
                    href={`mailto:${BRAND.email}?subject=${encodeURIComponent(selected.title[lang])}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 py-3 text-xs font-bold text-white/85 transition-colors hover:border-white hover:text-white"
                  >
                    <Mail className="size-4 text-cobalt-sky" aria-hidden="true" />
                    {copy.emailBtn}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
