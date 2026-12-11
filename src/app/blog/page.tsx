import type { Metadata } from "next";
import Link from "next/link";
import { publishedPosts } from "@/content";
import { Container } from "@/components/primitives";
import { Reveal } from "@/components/reveal";
import { Icon } from "@/components/icons";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on engineering, performance and building products.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  const posts = publishedPosts();

  return (
    <div className="py-20 sm:py-28">
      <Container>
        <header className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">{"// writing"}</p>
          <h1 className="text-4xl font-semibold sm:text-5xl">Notes &amp; essays</h1>
          <p className="mt-4 text-lg text-muted">
            Thinking out loud about engineering, performance and the craft of building products.
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface/50 p-10 text-center">
            <p className="font-display text-lg font-semibold">First post in progress</p>
            <p className="mx-auto mt-2 max-w-md text-muted">
              I&apos;m writing my first essay now. In the meantime, take a look at the work I&apos;ve
              shipped.
            </p>
            <Link
              href="/#work"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent"
            >
              Explore projects <Icon name="arrow-right" width={16} height={16} />
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-border border-y border-border">
            {posts.map((post, i) => (
              <Reveal as="li" key={post.slug} delay={Math.min(i, 6) * 40}>
                <Link href={`/blog/${post.slug}`} className="group flex flex-col gap-2 py-8 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="max-w-2xl">
                    <h2 className="font-display text-xl font-semibold transition-colors group-hover:text-accent">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-muted">{post.description}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <li key={tag} className="font-mono text-xs text-subtle">#{tag}</li>
                      ))}
                    </ul>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-subtle">
                    {formatDate(post.date)} · {post.readingTimeMinutes} min
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </div>
  );
}
