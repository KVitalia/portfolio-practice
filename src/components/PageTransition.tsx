"use client";

import { useEffect, useState, ViewTransition, type ReactNode } from "react";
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
 *
 * The `<ViewTransition>` wrapper itself is only mounted once the page has
 * already hydrated (`enableTransitions`, flipped by an effect after first
 * paint) rather than from the very first server-rendered markup. Without
 * this, `<ViewTransition>` also treats the root layout's initial `<Suspense
 * fallback={null}>` reveal (fallback → real content, on first load) as a
 * transition pair and calls `document.startViewTransition()` for it —
 * which throws `InvalidStateError` this early in the page lifecycle and
 * leaves every GSAP first-screen/scroll reveal underneath permanently stuck
 * at its hidden `opacity: 0` state, since their effects never get to run.
 * Enabling the wrapper only after mount confines the real view transition
 * to actual client-side route changes, which is all this was ever meant to
 * animate.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [enableTransitions, setEnableTransitions] = useState(false);

  useEffect(() => {
    // Deliberately flips state from an effect, once, after mount — see the
    // doc comment above for why `<ViewTransition>` can't just be there from
    // the start.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnableTransitions(true);
  }, []);

  if (!enableTransitions) {
    return <>{children}</>;
  }

  return (
    <ViewTransition key={pathname} name="page-content" share="auto" enter="auto" default="none">
      {children}
    </ViewTransition>
  );
}
