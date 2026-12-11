import Link from "next/link";
import { Container, ButtonLink } from "@/components/primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow mb-4 text-accent">{"// ERR_404 :: ROUTE_UNDEFINED"}</p>
      <h1 className="font-display text-5xl font-bold uppercase sm:text-7xl">Route Not Found</h1>
      <p className="mt-4 max-w-md text-base text-muted">
        The requested node does not exist in this portfolio graph. Return to the main architecture index.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <ButtonLink href="/" icon="arrow-right">
          Return Home
        </ButtonLink>
        <ButtonLink href="/#archive" variant="secondary">
          Open Archive
        </ButtonLink>
      </div>
      <Link href="/lab" className="mt-6 font-mono text-xs uppercase tracking-wider text-subtle hover:text-accent">
        or enter /lab 3D Facility →
      </Link>
    </Container>
  );
}
