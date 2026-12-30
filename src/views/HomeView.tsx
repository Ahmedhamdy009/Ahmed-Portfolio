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
 * Flagship homepage cadence matching the dark/light executive architecture:
 * Dark Hero + KPI -> Ticker & Stack Marquee -> Split Services Stage ->
 * Browser-Framed Portfolio -> Dark Brief Builder -> Scroll-Linked Process ->
 * Dark Pillars & 25-Skill Matrix -> Technical Blog Strip -> Dark Contact.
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
