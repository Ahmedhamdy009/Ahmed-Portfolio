import HeroShowcase from "@/components/HeroShowcase";
import MetricsBand from "@/components/MetricsBand";
import PortfolioGallery from "@/components/PortfolioGallery";
import ServicesStage from "@/components/ServicesStage";
import ProcessTimeline from "@/components/ProcessTimeline";
import TechStackGrid from "@/components/TechStackGrid";
import ProjectBriefBuilder from "@/components/ProjectBriefBuilder";
import ContactSection from "@/components/ContactSection";

/**
 * Homepage composition. Each section resolves its own language from the
 * route through `LangProvider`, so `/` and `/ar/` render Arabic and `/en/`
 * renders English from the same tree.
 */
export default function HomeView() {
  return (
    <>
      <HeroShowcase />
      <MetricsBand />
      <PortfolioGallery variant="home" />
      <ServicesStage />
      <ProcessTimeline />
      <TechStackGrid />
      <ProjectBriefBuilder />
      <ContactSection />
    </>
  );
}
