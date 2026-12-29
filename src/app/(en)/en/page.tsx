import type { Metadata } from "next";
import HomeView from "@/views/HomeView";
import { pageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Ahmed Hamdy (AH.) — WordPress & Frontend Developer. Fast, responsive, SEO-ready websites and online stores built with WordPress, WooCommerce, Elementor Pro, and Core Web Vitals optimisation.";

export const metadata: Metadata = pageMetadata({
  lang: "en",
  title: "Ahmed Hamdy — WordPress & Frontend Developer",
  fullTitle: "Ahmed Hamdy — WordPress & Frontend Developer",
  description: DESCRIPTION,
  arPath: "/",
  enPath: "/en/",
});

export default function EnglishHomePage() {
  return <HomeView />;
}
