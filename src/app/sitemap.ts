import type { MetadataRoute } from "next";
import { site, publishedPosts } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const now = new Date();

  const routes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/lab`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];

  const posts = publishedPosts();
  if (posts.length > 0) {
    routes.push({ url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.6 });
    for (const post of posts) {
      routes.push({
        url: `${base}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }
  }

  return routes;
}
