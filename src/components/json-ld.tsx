import { site, socials, skills } from "@/content";

/**
 * Structured data (schema.org Person) for rich results and SEO. Rendered once in
 * the root layout. Data is derived from the same content source as the UI, so it
 * never drifts out of sync.
 */
export function JsonLd() {
  const knowsAbout = Array.from(new Set(skills.flatMap((c) => c.items))).slice(0, 24);

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.seo.description,
    url: site.url,
    email: `mailto:${site.email}`,
    knowsAbout,
    sameAs: socials
      .filter((s) => s.href.startsWith("http"))
      .map((s) => s.href),
  };

  return (
    <script
      type="application/ld+json"
      // Content is fully controlled by our own data (no user input) → safe.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
