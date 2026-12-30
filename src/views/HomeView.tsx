import HeroShowcase from "@/components/HeroShowcase";
import MetricsBand from "@/components/MetricsBand";
import ServicesStage from "@/components/ServicesStage";
import PortfolioGallery from "@/components/PortfolioGallery";
import ProjectBriefBuilder from "@/components/ProjectBriefBuilder";
import ProcessTimeline from "@/components/ProcessTimeline";
import TechStackGrid from "@/components/TechStackGrid";
import BlogStrip from "@/components/BlogStrip";
import ContactSection from "@/components/ContactSection";

/**
 * Monolith Graphite homepage cadence (alternating #09090b / #111116 bands):
 * Lit Hero + Browser Showcase -> Portrait & Metrics -> Scannable Services ->
 * Browser-Framed Portfolio + Editorial Lead -> Scope Studio Window ->
 * Double-Bezel Process Stepper -> Skill Matrix -> Technical Journal -> Contact.
 */
export default function HomeView() {
  return (
    <>
      <HeroShowcase />
      <MetricsBand />
      <ServicesStage />
      <PortfolioGallery variant="home" />
      <ProjectBriefBuilder />
      <ProcessTimeline />
      <TechStackGrid />
      <BlogStrip />
      <ContactSection />
    </>
  );
}
