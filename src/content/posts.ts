import type { BlogPost } from "./types";

/**
 * BLOG — dependency-free, data-driven posts.
 *
 * Posts are authored as ordered content blocks (heading / paragraph / code /
 * list) so there is no MDX runtime to ship — keeping the bundle tiny while the
 * architecture is fully ready for regular writing.
 *
 * To publish: add a post object and set `draft: false`. Drafts are excluded from
 * production listings automatically.
 */
export const posts: BlogPost[] = [
  {
    slug: "building-a-fast-portfolio",
    title: "Notes on building a genuinely fast portfolio",
    description:
      "Why this site is data-driven, how it stays at the top of the Lighthouse scale, and the trade-offs behind every animation.",
    date: "2026-07-29",
    readingTimeMinutes: 4,
    tags: ["engineering", "performance", "next.js"],
    // Example post kept as a draft so the blog ships empty until real writing lands.
    // TODO: flip `draft` to false (and edit freely) to publish your first post.
    draft: true,
    body: [
      { type: "paragraph", text: "This portfolio treats performance as a feature, not an afterthought. Every section renders from a typed data source, and every animation is GPU-cheap and respects prefers-reduced-motion." },
      { type: "heading", text: "Data in, UI out" },
      { type: "paragraph", text: "Adding a project means adding one object to a file. Components map over data and never hardcode content, so the site scales from a handful of entries to a hundred without edits." },
      { type: "heading", text: "Cheap motion only" },
      { type: "list", items: ["Transforms and opacity only — never layout properties", "IntersectionObserver reveals, not scroll listeners", "Everything collapses to instant when reduced motion is requested"] },
    ],
  },
];

export const publishedPosts = (): BlogPost[] =>
  posts
    .filter((p) => !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  posts.find((p) => p.slug === slug && !p.draft);
