import type { MetadataRoute } from "next";
import { BRAND } from "@/data/portfolio-data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${BRAND.name.ar} — ${BRAND.mark}`,
    short_name: BRAND.mark,
    description: `${BRAND.name.en} — ${BRAND.role.en}`,
    start_url: "/",
    display: "standalone",
    background_color: "#09090B",
    theme_color: "#09090B",
    lang: "ar",
    dir: "rtl",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
