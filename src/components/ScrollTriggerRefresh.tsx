"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Recalculates every ScrollTrigger's position on each client-side route
 * change. Header/Footer persist across navigation (shared root layout) and
 * never unmount, so their ScrollTriggers (see `useScrollReveal`) are never
 * re-created either — but each page has a different height, so a trigger
 * created against one page's layout can land at the wrong scroll offset on
 * another. Rendered once, with no output, in the root layout.
 */
export function ScrollTriggerRefresh() {
  const pathname = usePathname();

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
