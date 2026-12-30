"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import { BRAND } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    label: "وصول سريع",
    brief: "موجز المشروع",
    whatsapp: "واتساب",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    label: "Quick access",
    brief: "Project brief",
    whatsapp: "WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

/**
 * Mobile-only action bar that slides in after the hero. On desktop the page
 * navigation already covers these actions, so nothing floats over content.
 */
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

  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <nav
      aria-label={copy.label}
      className={cn(
        "on-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-obsidian/95 backdrop-blur-md transition-transform duration-300 ease-out lg:hidden",
        visible ? "translate-y-0" : "translate-y-full"
      )}
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex items-center gap-2 px-4 py-2.5">
        <Link
          href={localeHref(lang, "/#brief")}
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white transition-colors hover:border-white"
        >
          <FileText className="size-4 shrink-0" aria-hidden="true" />
          {copy.brief}
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-cobalt px-4 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
        >
          <WhatsAppIcon className="size-4 shrink-0" />
          {copy.whatsapp}
        </a>
      </div>
    </nav>
  );
}
