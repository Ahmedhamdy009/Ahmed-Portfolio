"use client";

import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import { BRAND } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    label: "وصول سريع",
    brief: "موجز المشروع",
    email: "بريد",
    whatsapp: "واتساب",
    waAria: "تواصل مع أحمد حمدي عبر واتساب",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    label: "Quick access",
    brief: "Brief",
    email: "Email",
    whatsapp: "WhatsApp",
    waAria: "Chat with Ahmed Hamdy on WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

/**
 * Dual quick-action dock:
 * - Desktop: single sleek emerald WhatsApp circular floating action button.
 * - Mobile: full-width dark glass 3-button bottom bar with iOS safe-area inset.
 */
export default function FloatingDock() {
  const lang = useLang();
  const copy = COPY[lang];
  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <>
      <div className="fixed bottom-6 end-5 z-40 hidden lg:flex">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.waAria}
          title={copy.waAria}
          className="flex size-14 items-center justify-center rounded-full border border-white/15 bg-emerald-dark text-white shadow-[0_12px_30px_-6px_rgba(4,120,87,0.7)] transition-all hover:scale-105 hover:bg-emerald"
        >
          <WhatsAppIcon className="size-6" />
        </a>
      </div>

      <nav
        aria-label={copy.label}
        className="on-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-obsidian/95 px-3 pt-2 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "calc(8px + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          <Link
            href={localeHref(lang, "/#brief")}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-cobalt px-2 py-2.5 text-xs font-extrabold text-white"
          >
            <FileText className="size-3.5 shrink-0" aria-hidden="true" />
            {copy.brief}
          </Link>
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-2 py-2.5 text-xs font-extrabold text-obsidian"
          >
            <Mail className="size-3.5 shrink-0 text-cobalt" aria-hidden="true" />
            {copy.email}
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-dark px-2 py-2.5 text-xs font-extrabold text-white"
          >
            <WhatsAppIcon className="size-3.5 shrink-0" />
            {copy.whatsapp}
          </a>
        </div>
      </nav>
    </>
  );
}
