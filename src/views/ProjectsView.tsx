import { PROJECTS, PROJECT_FILTERS, type Lang } from "@/data/portfolio-data";
import PortfolioGallery from "@/components/PortfolioGallery";
import { Breadcrumbs, PageCta } from "@/views/shared";
import { cn, localeHref, pad2 } from "@/lib/utils";

const COPY = {
  ar: {
    home: "الرئيسية",
    current: "المشاريع",
    eyebrow: "سابقة الأعمال",
    title: "أرشيف المشاريع ودراسات الحالة",
    desc: "سبعة مشاريع متكاملة بين متاجر WooCommerce وبوابات عقارية ومنصات مطاعم — صفِّ الأعمال حسب الفئة وافتح المعاينة أو دراسة الحالة الكاملة.",
  },
  en: {
    home: "Home",
    current: "Projects",
    eyebrow: "Portfolio archive",
    title: "All Projects & Case Studies",
    desc: "Seven delivered builds across WooCommerce stores, property portals, and restaurant platforms — filter by category, preview live, or read the full case study.",
  },
} as const;

export default function ProjectsView({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const categoryCount = PROJECT_FILTERS.length - 1;
  const meta = `${pad2(PROJECTS.length)} PROJECTS / ${pad2(categoryCount)} CATEGORIES`;

  return (
    <>
      <div className="on-dark bg-arch-dark bg-fine-noise relative overflow-hidden border-b border-white/10 text-white">
        <div className="shell relative pb-12 pt-28 md:pb-16 md:pt-32">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.current },
            ]}
          />

          <header className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="inline-flex items-center gap-2 rounded-full border border-cobalt-sky/30 bg-cobalt/15 px-3.5 py-1 text-xs font-bold text-cobalt-soft">
                <span className="size-1.5 rounded-full bg-cobalt-sky" aria-hidden="true" />
                {copy.eyebrow}
              </p>
              <span dir="ltr" className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                {meta}
              </span>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end">
              <h1
                className={cn(
                  "text-4xl font-black leading-[1.15] text-white sm:text-5xl lg:col-span-7 lg:text-6xl",
                  lang === "en" && "tracking-[-0.03em]"
                )}
              >
                {copy.title}
              </h1>
              <p className="max-w-lg text-base leading-relaxed text-white/75 lg:col-span-5 lg:justify-self-end">
                {copy.desc}
              </p>
            </div>
          </header>
        </div>
      </div>

      <PortfolioGallery variant="archive" />
      <PageCta lang={lang} />
    </>
  );
}
