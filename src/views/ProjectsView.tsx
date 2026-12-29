import { PROJECTS, PROJECT_FILTERS, type Lang } from "@/data/portfolio-data";
import PortfolioGallery from "@/components/PortfolioGallery";
import { PageCta, Breadcrumbs } from "@/views/shared";
import { cn, localeHref, pad2 } from "@/lib/utils";

const COPY = {
  ar: {
    home: "الرئيسية",
    current: "المشاريع",
    eyebrow: "المشاريع",
    title: "أرشيف المشاريع",
    desc: "سبعة مشاريع مسلَّمة بين متاجر WooCommerce وبوابات عقارية ومنصات مطاعم. صفِّ الأعمال حسب الفئة، ثم افتح دراسة الحالة الكاملة لكل مشروع.",
  },
  en: {
    home: "Home",
    current: "Projects",
    eyebrow: "Projects",
    title: "Projects Archive",
    desc: "Seven delivered projects across WooCommerce stores, property portals, and restaurant platforms. Filter the work by category, then open the full case study for each project.",
  },
} as const;

export default function ProjectsView({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const categoryCount = PROJECT_FILTERS.length - 1;
  const meta = `${pad2(PROJECTS.length)} PROJECTS / ${pad2(categoryCount)} CATEGORIES`;

  return (
    <>
      <div className="relative overflow-hidden border-b border-hairline">
        <div aria-hidden="true" className="paper-dots pointer-events-none absolute inset-0 opacity-40" />

        <div className="shell relative pb-4 pt-8 md:pt-12">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.current },
            ]}
          />

          <header className="mt-8 border-t border-hairline-strong pt-6 md:mt-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-cobalt" dir="ltr">
                  ARCHIVE
                </span>
                <span className="h-px w-8 bg-cobalt" aria-hidden="true" />
                <span className="text-xs font-medium text-muted">{copy.eyebrow}</span>
              </div>
              <span className="font-mono text-[11px] text-muted" dir="ltr">
                {meta}
              </span>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
              <h1
                className={cn(
                  "text-4xl font-bold leading-[1.15] text-ink sm:text-5xl lg:col-span-7 lg:text-6xl",
                  lang === "en" ? "tracking-[-0.035em]" : "lg:leading-[1.15]"
                )}
              >
                {copy.title}
              </h1>
              <p className="max-w-xl text-base leading-8 text-muted lg:col-span-5 lg:justify-self-end lg:text-lg lg:leading-9">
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
