import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PROJECTS,
  getNextProject,
  getPrevProject,
  getProject,
  projectImageUnoptimized,
} from "@/data/portfolio-data";
import { pageMetadata } from "@/lib/seo";
import CaseStudyView from "@/views/CaseStudyView";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    lang: "ar",
    title: `${project.name} — ${project.tagline.ar}`,
    description: project.summary.ar,
    arPath: `/project/${project.slug}`,
    enPath: `/en/project/${project.slug}`,
    // SVG placeholders are skipped in favour of the default OG image.
    images: projectImageUnoptimized(project.image) ? undefined : [project.image],
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <CaseStudyView
      project={project}
      prev={getPrevProject(project.slug)}
      next={getNextProject(project.slug)}
      lang="ar"
    />
  );
}
