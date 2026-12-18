"use client";

import type { ReactNode } from "react";
import { useFirstScreenReveal, type FirstScreenRevealRole } from "@/hooks/useFirstScreenReveal";

type FirstScreenRevealProps = {
  children: ReactNode;
  className?: string;
  /** Order roles appear in; defaults to label, title, text, buttons, photo (see `useFirstScreenReveal`). */
  order?: FirstScreenRevealRole[];
};

/**
 * Thin client wrapper that plays the first-screen reveal (see
 * `useFirstScreenReveal`) for the section content passed as `children`,
 * which can stay Server Component content — only this wrapper opts into
 * `"use client"`. Tag the elements to animate with `data-reveal="label" |
 * "text" | "buttons" | "photo"`, and wrap a title in `AnimatedWords`.
 */
export function FirstScreenReveal({ children, className, order }: FirstScreenRevealProps) {
  const scope = useFirstScreenReveal<HTMLDivElement>(order);

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
