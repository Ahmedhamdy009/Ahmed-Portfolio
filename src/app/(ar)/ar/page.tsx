import type { Metadata } from "next";
import HomeView from "@/views/HomeView";
import { pageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "أحمد حمدي (AH.) — مطور ووردبريس وواجهات أمامية. أبني مواقع ومتاجر سريعة ومتجاوبة ومهيأة لمحركات البحث باستخدام WordPress وWooCommerce وElementor Pro.";

// `/ar/` is the explicit Arabic home. Its canonical points to `/` so the two
// URLs never compete in search results.
export const metadata: Metadata = pageMetadata({
  lang: "ar",
  title: "أحمد حمدي — مطور ووردبريس وواجهات أمامية",
  fullTitle: "أحمد حمدي — مطور ووردبريس وواجهات أمامية",
  description: DESCRIPTION,
  arPath: "/",
  enPath: "/en/",
});

export default function ArabicHomePage() {
  return <HomeView />;
}
