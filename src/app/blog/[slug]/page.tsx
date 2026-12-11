import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, publishedPosts, site } from "@/content";
import type { PostBlock } from "@/content/types";
import { Container } from "@/components/primitives";
import { Icon } from "@/components/icons";
import { formatDate } from "@/lib/utils";

type Params = { params: { slug: string } };

/** Pre-render every published post at build time (SSG). */
export function generateStaticParams() {
  return publishedPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [site.name],
      url: `${site.url.replace(/\/$/, "")}/blog/${post.slug}`,
    },
  };
}

export default function BlogPostPage({ params }: Params) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <article className="py-20 sm:py-28">
      <Container className="max-w-prose">
        <Link href="/blog" className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-foreground">
          <Icon name="arrow-right" width={14} height={14} className="rotate-180" /> All writing
        </Link>

        <header className="mt-6">
          <p className="font-mono text-xs text-subtle">
            {formatDate(post.date)} · {post.readingTimeMinutes} min read
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight">{post.title}</h1>
          <p className="mt-4 text-lg text-muted">{post.description}</p>
        </header>

        <div className="mt-10 space-y-6">
          {post.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      </Container>
    </article>
  );
}

/** Renders one content block. Kept intentionally small and dependency-free. */
function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case "heading":
      return <h2 className="pt-4 font-display text-2xl font-semibold">{block.text}</h2>;
    case "paragraph":
      return <p className="text-lg leading-relaxed text-muted">{block.text}</p>;
    case "list":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item} className="flex gap-2 text-lg text-muted">
              <Icon name="check" width={18} height={18} className="mt-1.5 shrink-0 text-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre className="overflow-x-auto rounded-xl border border-border bg-elevated p-4 font-mono text-sm">
          <code>{block.code}</code>
        </pre>
      );
    default:
      return null;
  }
}
