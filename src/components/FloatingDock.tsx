"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  FileText,
  Home,
  Layers,
  Mail,
  Search,
} from "lucide-react";
import { BRAND } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    label: "شريط الأوامر السريع",
    home: "الرئيسية",
    work: "الأعمال",
    services: "الخدمات",
    search: "بحث ⌘K",
    brief: "الموجز",
    email: "بريد",
    wa: "واتساب",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    label: "Quick command dock",
    home: "Home",
    work: "Work",
    services: "Services",
    search: "Search ⌘K",
    brief: "Brief",
    email: "Email",
    wa: "WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

/**
 * macOS-inspired floating glass bottom dock on desktop (appears smoothly after hero)
 * + compact 3-action bottom bar on mobile.
 */
export default function FloatingDock() {
  const lang = useLang();
  const copy = COPY[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <>
      {/* Desktop macOS-Style Floating Center Dock */}
      <nav
        aria-label={copy.label}
        className={cn(
          "on-dark fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 transition-all duration-300 lg:block",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        )}
      >
        <div className="flex items-center gap-1 rounded-2xl border border-white/15 bg-carbon/88 p-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur-2xl">
          <Link
            href={localeHref(lang, "/")}
            title={copy.home}
            aria-label={copy.home}
            className="flex size-10 items-center justify-center rounded-xl text-white/75 transition-all hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
          >
            <Home className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href={localeHref(lang, "/projects")}
            title={copy.work}
            aria-label={copy.work}
            className="flex size-10 items-center justify-center rounded-xl text-white/75 transition-all hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
          >
            <Briefcase className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href={localeHref(lang, "/#services")}
            title={copy.services}
            aria-label={copy.services}
            className="flex size-10 items-center justify-center rounded-xl text-white/75 transition-all hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
          >
            <Layers className="size-4" aria-hidden="true" />
          </Link>

          <span className="mx-1 h-5 w-px bg-white/15" aria-hidden="true" />

          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("ah:open-cmd"))}
            title={copy.search}
            aria-label={copy.search}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-white/[0.06] px-3 text-xs font-bold text-white/90 transition-all hover:bg-cobalt hover:text-white"
          >
            <Search className="size-3.5 text-cobalt-sky" aria-hidden="true" />
            <span dir="ltr" className="font-mono text-[10px]">⌘K</span>
          </button>

          <Link
            href={localeHref(lang, "/#brief")}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white px-3.5 text-xs font-extrabold text-obsidian transition-colors hover:bg-cobalt-tint"
          >
            <FileText className="size-3.5" aria-hidden="true" />
            {copy.brief}
          </Link>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            title={copy.wa}
            aria-label={copy.wa}
            className="flex size-10 items-center justify-center rounded-xl bg-emerald-dark text-white transition-all hover:-translate-y-0.5 hover:bg-emerald"
          >
            <WhatsAppIcon className="size-4" />
          </a>
        </div>
      </nav>

      {/* Mobile Compact Bottom Dock */}
      <nav
        aria-label={copy.label}
        className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/12 bg-obsidian/94 px-3 pt-2 backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "calc(8px + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <Link
            href={localeHref(lang, "/#brief")}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-white px-2 text-xs font-extrabold text-obsidian"
          >
            <FileText className="size-3.5 shrink-0" aria-hidden="true" />
            {copy.brief}
          </Link>
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-2 text-xs font-bold text-white"
          >
            <Mail className="size-3.5 shrink-0 text-cobalt-sky" aria-hidden="true" />
            {copy.email}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-emerald-dark px-2 text-xs font-extrabold text-white"
          >
            <WhatsAppIcon className="size-3.5 shrink-0" />
            {copy.wa}
          </a>
        </div>
      </nav>
    </>
  );
}
