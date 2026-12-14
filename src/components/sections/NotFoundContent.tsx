import Link from "next/link";

/** Shared 404 body, used by both the segment-level and the global not-found pages. */
export function NotFoundContent() {
  return (
    <section className="w-full px-6 md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col items-center gap-8 py-section text-center">
        <p className="text-display text-ink">404</p>
        <p className="text-lead text-ink-muted">This page could not be found.</p>
        <Link
          href="/"
          className="text-body text-accent underline decoration-dotted underline-offset-4 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Back to homepage
        </Link>
      </div>
    </section>
  );
}
