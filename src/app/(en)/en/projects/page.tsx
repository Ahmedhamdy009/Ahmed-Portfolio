import type { Metadata } from "next";
import ProjectsView from "@/views/ProjectsView";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Projects — Selected Work",
  description:
    "Explore Ahmed Hamdy's projects: WooCommerce stores, bilingual property portals, and restaurant platforms — each with a full case study.",
  arPath: "/projects",
  enPath: "/en/projects",
});

export default function EnglishProjectsPage() {
  return <ProjectsView lang="en" />;
}
