import type { Metadata } from "next";
import ProjectsView from "@/views/ProjectsView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "ar",
  title: "المشاريع — سبعة أعمال مختارة",
  description:
    "استعرض مشاريع أحمد حمدي: متاجر WooCommerce، بوابات عقارية ثنائية اللغة، ومنصات مطاعم — مع دراسة حالة كاملة لكل مشروع.",
  arPath: "/projects",
  enPath: "/en/projects",
});

export default function ProjectsPage() {
  return <ProjectsView lang="ar" />;
}
