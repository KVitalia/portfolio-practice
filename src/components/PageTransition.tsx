"use client";

import { ViewTransition, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * Crossfades page content on every navigation. Keying by pathname makes
 * React treat the previous and next page as a distinct exit/enter pair (see
 * Next's view-transitions guide, "Crossfade content within the same route" —
 * generalized here to every route change) rather than an in-place update;
 * `share="auto"`/`enter="auto"` ask for the plain default fade, no
 * directional slides or shared-element morphing. Route navigations are
 * transitions in Next.js, so this activates automatically — no config
 * needed. Where a browser doesn't support the View Transitions API, content
 * just swaps instantly, same as without this wrapper.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <ViewTransition key={pathname} name="page-content" share="auto" enter="auto" default="none">
      {children}
    </ViewTransition>
  );
}
