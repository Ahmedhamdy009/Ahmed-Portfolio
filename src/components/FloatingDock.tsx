"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Home, Layers, LayoutGrid, type LucideIcon } from "lucide-react";
import { BRAND } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    label: "وصول سريع",
    home: "الرئيسية",
    projects: "المشاريع",
    services: "الخدمات",
    brief: "موجز المشروع",
    whatsapp: "واتساب",
    waMessage: "مرحباً أحمد، أرغب في مناقشة مشروع جديد.",
  },
  en: {
    label: "Quick access",
    home: "Home",
    projects: "Projects",
    services: "Services",
    brief: "Project brief",
    whatsapp: "WhatsApp",
    waMessage: "Hi Ahmed, I'd like to discuss a new project.",
  },
} as const;

interface DockItem {
  key: string;
  href: string;
  label: string;
  icon: LucideIcon;
  external?: boolean;
  primary?: boolean;
  active?: boolean;
}

export default function FloatingDock() {
  const lang = useLang();
  const pathname = usePathname();
  const copy = COPY[lang];

  const current = pathname.replace(/\/+$/g, "") || "/";
  const homePath = localeHref(lang, "/").replace(/\/+$/g, "") || "/";
  const projectsPath = localeHref(lang, "/projects").replace(/\/+$/g, "") || "/";

  const items: DockItem[] = [
    {
      key: "home",
      href: localeHref(lang, "/"),
      label: copy.home,
      icon: Home,
      active: current === homePath || (lang === "ar" && current === "/ar"),
    },
    {
      key: "projects",
      href: localeHref(lang, "/projects"),
      label: copy.projects,
      icon: LayoutGrid,
      active:
        current === projectsPath ||
        current.startsWith("/project/") ||
        current.startsWith("/en/project/"),
    },
    {
      key: "services",
      href: localeHref(lang, "/#services"),
      label: copy.services,
      icon: Layers,
    },
    {
      key: "brief",
      href: localeHref(lang, "/#brief"),
      label: copy.brief,
      icon: FileText,
    },
  ];

  const whatsappHref = `${BRAND.whatsapp.url}?text=${encodeURIComponent(copy.waMessage)}`;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 lg:bottom-5">
      <nav
        aria-label={copy.label}
        className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-white/10 bg-obsidian/95 p-1.5 text-white shadow-[0_18px_44px_-16px_rgba(14,17,22,0.6)] backdrop-blur-md"
      >
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-label={item.label}
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "inline-flex h-10 items-center gap-2 rounded-full px-3 text-[13px] font-medium transition-colors",
                item.active
                  ? "bg-white/10 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="size-[18px] shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          );
        })}

        <span className="mx-1 h-6 w-px bg-white/10" aria-hidden="true" />

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={copy.whatsapp}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-cobalt px-3.5 text-[13px] font-semibold text-white transition-colors hover:bg-cobalt-hover"
        >
          <WhatsAppIcon className="size-[18px] shrink-0" />
          <span className="hidden sm:inline">{copy.whatsapp}</span>
        </a>
      </nav>
    </div>
  );
}
