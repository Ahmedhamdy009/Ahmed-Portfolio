"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Briefcase, FileText, Home, Layers, Mail, Search } from "lucide-react";
import { BRAND } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    label: "شريط الأوامر السريع",
    home: "الرئيسية",
    work: "المشاريع",
    services: "الخدمات",
    search: "بحث",
    brief: "الموجز",
    email: "بريد",
    wa: "واتساب",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    label: "Quick dock",
    home: "Home",
    work: "Work",
    services: "Services",
    search: "Search",
    brief: "Brief",
    email: "Email",
    wa: "WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

export default function FloatingDock() {
  const lang = useLang();
  const copy = COPY[lang];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <>
      <nav
        aria-label={copy.label}
        className={cn(
          "fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 transition-[transform,opacity] duration-500 studio-ease lg:block",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        )}
      >
        <div className="flex items-center gap-1 rounded-full border border-white/[0.1] bg-carbon/90 p-1.5 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
          <Link
            href={localeHref(lang, "/")}
            aria-label={copy.home}
            title={copy.home}
            className="flex size-9 items-center justify-center rounded-full text-secondary transition-colors hover:bg-white/[0.08] hover:text-ink"
          >
            <Home className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link
            href={localeHref(lang, "/projects")}
            aria-label={copy.work}
            title={copy.work}
            className="flex size-9 items-center justify-center rounded-full text-secondary transition-colors hover:bg-white/[0.08] hover:text-ink"
          >
            <Briefcase className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link
            href={localeHref(lang, "/#services")}
            aria-label={copy.services}
            title={copy.services}
            className="flex size-9 items-center justify-center rounded-full text-secondary transition-colors hover:bg-white/[0.08] hover:text-ink"
          >
            <Layers className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>

          <span className="mx-1 h-4 w-px bg-white/[0.1]" aria-hidden="true" />

          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("ah:open-cmd"))}
            aria-label={copy.search}
            title={copy.search}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium text-secondary transition-colors hover:bg-white/[0.08] hover:text-ink"
          >
            <Search className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span dir="ltr" className="font-mono text-[10px]">⌘K</span>
          </button>

          <Link
            href={localeHref(lang, "/#brief")}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-3.5 text-xs font-medium text-obsidian transition-opacity hover:opacity-90"
          >
            {copy.brief}
          </Link>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.wa}
            title={copy.wa}
            className="flex size-9 items-center justify-center rounded-full text-emerald transition-colors hover:bg-white/[0.08]"
          >
            <WhatsAppIcon className="size-4" />
          </a>
        </div>
      </nav>

      <nav
        aria-label={copy.label}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-obsidian/92 px-4 pt-2.5 backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "calc(10px + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <Link
            href={localeHref(lang, "/#brief")}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-ink px-3 text-xs font-medium text-obsidian"
          >
            <FileText className="size-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            {copy.brief}
          </Link>
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 text-xs font-medium text-ink"
          >
            <Mail className="size-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            {copy.email}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.04] px-3 text-xs font-medium text-emerald"
          >
            <WhatsAppIcon className="size-3.5 shrink-0" />
            {copy.wa}
          </a>
        </div>
      </nav>
    </>
  );
}
