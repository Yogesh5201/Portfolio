import type { MetadataRoute } from "next";
import { site } from "@/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Engineering Portfolio`,
    short_name: site.name,
    description: site.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#070809",
    theme_color: "#070809",
    icons: [
      { src: "/app-icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
