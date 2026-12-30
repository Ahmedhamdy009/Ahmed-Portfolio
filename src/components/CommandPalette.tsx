"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Copy,
  FileText,
  FolderOpen,
  Globe,
  Mail,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { BLOG_POSTS, BRAND, PROJECTS, SERVICES } from "@/data/portfolio-data";
import { WhatsAppIcon, useLang } from "@/components/MotionPrimitives";
import { cn, localeHref, switchLangHref } from "@/lib/utils";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  meta: string;
  icon: "project" | "service" | "article" | "brief" | "email" | "whatsapp" | "lang" | "copy";
  run: () => void;
}

const COPY = {
  ar: {
    placeholder: "ابحث عن مشروع أو خدمة أو مقال أو إجراء سريع…",
    empty: "لا توجد نتائج مطابقة.",
    close: "إغلاق",
    groups: {
      quick: "إجراءات سريعة",
      projects: "المشاريع (07)",
      services: "الخدمات (08)",
      blog: "المقالات (02)",
    },
    quick: {
      brief: "بناء موجز مشروع جديد",
      briefMeta: "تحديد النطاق",
      lang: "التبديل إلى الإنجليزية",
      langMeta: "EN",
      copyEmail: "نسخ البريد الإلكتروني",
      copiedEmail: "تم نسخ البريد",
      email: "إرسال بريد مباشر",
      whatsapp: "فتح محادثة واتساب",
    },
    hintMove: "تنقل",
    hintOpen: "فتح",
    hintClose: "إغلاق",
    dialogLabel: "لوحة الأوامر السريعة",
  },
  en: {
    placeholder: "Jump to a project, service, article, or quick action…",
    empty: "No matching commands.",
    close: "Close",
    groups: {
      quick: "Quick actions",
      projects: "Projects (07)",
      services: "Services (08)",
      blog: "Articles (02)",
    },
    quick: {
      brief: "Open project brief builder",
      briefMeta: "Scope only",
      lang: "Switch to Arabic (RTL)",
      langMeta: "AR",
      copyEmail: "Copy email address",
      copiedEmail: "Email copied",
      email: "Send direct email",
      whatsapp: "Chat on WhatsApp",
    },
    hintMove: "Navigate",
    hintOpen: "Open",
    hintClose: "Esc",
    dialogLabel: "Quick command palette",
  },
} as const;

export default function CommandPalette() {
  const lang = useLang();
  const router = useRouter();
  const pathname = usePathname();
  const copy = COPY[lang];

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [toast, setToast] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("ah:open-cmd", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("ah:open-cmd", onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelectedIndex(0);
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const go = (href: string) => {
      setOpen(false);
      router.push(href);
    };

    const quick: CommandItem[] = [
      {
        id: "act-brief",
        group: copy.groups.quick,
        label: copy.quick.brief,
        meta: copy.quick.briefMeta,
        icon: "brief",
        run: () => go(localeHref(lang, "/#brief")),
      },
      {
        id: "act-lang",
        group: copy.groups.quick,
        label: copy.quick.lang,
        meta: copy.quick.langMeta,
        icon: "lang",
        run: () => go(switchLangHref(pathname)),
      },
      {
        id: "act-copy-email",
        group: copy.groups.quick,
        label: copy.quick.copyEmail,
        meta: BRAND.email,
        icon: "copy",
        run: () => {
          navigator.clipboard?.writeText(BRAND.email).catch(() => {});
          setToast(copy.quick.copiedEmail);
          window.setTimeout(() => {
            setToast("");
            setOpen(false);
          }, 700);
        },
      },
      {
        id: "act-email",
        group: copy.groups.quick,
        label: copy.quick.email,
        meta: BRAND.email,
        icon: "email",
        run: () => {
          window.location.href = `mailto:${BRAND.email}`;
          setOpen(false);
        },
      },
      {
        id: "act-wa",
        group: copy.groups.quick,
        label: copy.quick.whatsapp,
        meta: BRAND.whatsapp.display,
        icon: "whatsapp",
        run: () => {
          window.open(BRAND.whatsapp.url, "_blank", "noopener,noreferrer");
          setOpen(false);
        },
      },
    ];

    const projects: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: copy.groups.projects,
      label: p.name,
      meta: `${p.tagline[lang]}${p.metrics.score ? ` · ${p.metrics.score}` : ""}`,
      icon: "project",
      run: () => go(localeHref(lang, `/project/${p.slug}`)),
    }));

    const services: CommandItem[] = SERVICES.map((s) => ({
      id: `srv-${s.id}`,
      group: copy.groups.services,
      label: s.title[lang],
      meta: s.title.en,
      icon: "service",
      run: () => {
        setOpen(false);
        const onHome = pathname === "/" || pathname === "/ar/" || pathname === "/ar" || pathname === "/en/" || pathname === "/en";
        if (onHome) {
          window.dispatchEvent(new CustomEvent("ah:open-service", { detail: s.id }));
          document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
        } else {
          router.push(`${localeHref(lang, "/")}?service=${s.id}#services`);
        }
      },
    }));

    const blog: CommandItem[] = BLOG_POSTS.map((post) => ({
      id: `blog-${post.slug}`,
      group: copy.groups.blog,
      label: post.title[lang],
      meta: post.readingTime[lang],
      icon: "article",
      run: () => go(localeHref(lang, `/blog/${post.slug}`)),
    }));

    return [...quick, ...projects, ...services, ...blog];
  }, [copy, lang, pathname, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (event.key === "Enter" && filtered[selectedIndex]) {
      event.preventDefault();
      filtered[selectedIndex].run();
    }
  }

  function renderIcon(kind: CommandItem["icon"]) {
    switch (kind) {
      case "project":
        return <FolderOpen className="size-4 text-cobalt-sky" aria-hidden="true" />;
      case "service":
        return <Code2 className="size-4 text-cobalt-soft" aria-hidden="true" />;
      case "article":
        return <BookOpen className="size-4 text-emerald-400" aria-hidden="true" />;
      case "brief":
        return <FileText className="size-4 text-cobalt-sky" aria-hidden="true" />;
      case "email":
        return <Mail className="size-4 text-white/80" aria-hidden="true" />;
      case "copy":
        return <Copy className="size-4 text-white/80" aria-hidden="true" />;
      case "whatsapp":
        return <WhatsAppIcon className="size-4 text-emerald-400" />;
      case "lang":
        return <Globe className="size-4 text-cobalt-sky" aria-hidden="true" />;
    }
  }

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const ForwardArrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={copy.dialogLabel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="on-dark fixed inset-0 z-[100] flex items-start justify-center bg-obsidian/75 px-4 pt-[10vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-carbon/95 text-white shadow-[0_32px_100px_-20px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
          >
            {/* Input */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="size-5 shrink-0 text-cobalt-sky" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={copy.placeholder}
                className="flex-1 bg-transparent text-sm text-white placeholder:text-white/50 focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={copy.close}
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg border border-white/10 text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {toast ? (
                <div className="flex items-center justify-center gap-2 py-10 text-sm font-bold text-emerald-300">
                  <Sparkles className="size-4" aria-hidden="true" />
                  {toast}
                </div>
              ) : filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-white/60">{copy.empty}</p>
              ) : (
                groups.map(([groupName, groupItems]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <p className="px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">
                      {groupName}
                    </p>
                    <ul role="listbox">
                      {groupItems.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const active = globalIdx === selectedIndex;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={active}
                              onMouseEnter={() => setSelectedIndex(globalIdx)}
                              onClick={item.run}
                              className={cn(
                                "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-start transition-colors",
                                active ? "bg-cobalt/25 text-white" : "text-white/85 hover:bg-white/[0.06]"
                              )}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                                  {renderIcon(item.icon)}
                                </span>
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-bold">{item.label}</p>
                                  <p dir="ltr" className="truncate font-mono text-[11px] text-white/60">
                                    {item.meta}
                                  </p>
                                </div>
                              </div>
                              <ForwardArrow
                                className={cn(
                                  "size-4 shrink-0 transition-opacity",
                                  active ? "text-cobalt-sky opacity-100" : "opacity-0"
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-white/10 bg-black/40 px-4 py-2 text-[11px] text-white/55">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px]">
                    ↑↓
                  </kbd>
                  {copy.hintMove}
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px]">
                    ↵
                  </kbd>
                  {copy.hintOpen}
                </span>
              </div>
              <span className="inline-flex items-center gap-1">
                <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[10px]">
                  Esc
                </kbd>
                {copy.hintClose}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
