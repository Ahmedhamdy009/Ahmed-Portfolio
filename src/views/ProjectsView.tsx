import { type Lang } from "@/data/portfolio-data";
import PortfolioGallery from "@/components/PortfolioGallery";
import { Breadcrumbs, PageCta } from "@/views/shared";
import { localeHref } from "@/lib/utils";

const COPY = {
  ar: {
    home: "الرئيسية",
    current: "المشاريع",
    title: "أرشيف الأعمال",
    desc: "سبعة مشاريع مسلَّمة بين متاجر WooCommerce وبوابات عقارية ومنصات مطاعم.",
  },
  en: {
    home: "Home",
    current: "Projects",
    title: "Projects archive",
    desc: "Seven delivered builds across WooCommerce stores, property portals, and restaurant platforms.",
  },
} as const;

export default function ProjectsView({ lang }: { lang: Lang }) {
  const copy = COPY[lang];

  return (
    <>
      <div className="bg-obsidian pb-4 pt-28 md:pt-36">
        <div className="shell">
          <Breadcrumbs
            lang={lang}
            items={[
              { label: copy.home, href: localeHref(lang, "/") },
              { label: copy.current },
            ]}
          />
          <h1 className="mt-6 text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-secondary sm:text-lg">{copy.desc}</p>
        </div>
      </div>

      <PortfolioGallery variant="archive" />
      <PageCta lang={lang} />
    </>
  );
}
