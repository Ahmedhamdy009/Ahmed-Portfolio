import type { Metadata } from "next";
import HomeView from "@/views/HomeView";
import { pageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Ahmed Hamdy (AH.) — WordPress & Frontend Developer building fast, responsive, SEO-ready websites and stores with WooCommerce and Elementor Pro.";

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
