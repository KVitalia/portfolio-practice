"use client";

import type { ReactNode } from "react";
import { useCardGridReveal } from "@/hooks/useCardGridReveal";

type CardGridRevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Thin client wrapper around a grid of cards (e.g. `WorkCard` instances) —
 * see `useCardGridReveal`. Each direct child needs its own `opacity-0` in
 * the server-rendered markup.
 */
export function CardGridReveal({ children, className }: CardGridRevealProps) {
  const scope = useCardGridReveal<HTMLDivElement>();

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
