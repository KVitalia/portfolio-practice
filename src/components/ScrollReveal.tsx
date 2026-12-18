"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Thin client wrapper that plays the scroll-triggered reveal (see
 * `useScrollReveal`) for the section content passed as `children`, which can
 * stay Server Component content — only this wrapper opts into `"use client"`.
 * Tag elements with `data-reveal="line" | "text" | "buttons" | "items"`, wrap
 * a heading in `AnimatedWords`, and render a `PixelGrid` over a photo.
 */
export function ScrollReveal({ children, className }: ScrollRevealProps) {
  const scope = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
