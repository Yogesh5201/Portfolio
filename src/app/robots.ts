import type { MetadataRoute } from "next";
import { site } from "@/content";

/** Generates /robots.txt with a pointer to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  const base = site.url.replace(/\/$/, "");
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
