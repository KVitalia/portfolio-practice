"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Reveals a grid of cards (e.g. `WorkCard`) a row at a time as the grid
 * scrolls into view, instead of the whole grid firing at once when its
 * container first crosses the viewport threshold (see `useScrollReveal`'s
 * `items` role, used for shorter lists). Uses `ScrollTrigger.batch()` so
 * each direct child of the returned scope gets its own trigger, grouped
 * with whichever other cards enter the viewport around the same moment —
 * so on a long grid, later rows reveal as you actually scroll to them.
 *
 * Animates opacity only, never `y`/transform: a card like `WorkCard` has
 * its own hover/focus `scale` transform, and any inline `transform` GSAP
 * leaves behind (even a no-op one) permanently outranks that CSS `:hover`
 * rule, silently breaking the hover effect once a reveal completes.
 *
 * Cards must already be `opacity-0` in the server-rendered markup so
 * nothing flashes before they scroll into view. Each card reveals once and
 * never reverses, so scrolling back up always shows the final, revealed
 * state; any row already on screen at load reveals immediately.
 */
export function useCardGridReveal<T extends HTMLElement = HTMLDivElement>() {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const cards = Array.from(root.children);
      if (cards.length === 0) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(cards, { opacity: 1 });
        return;
      }

      ScrollTrigger.batch(cards, {
        start: "top 90%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, duration: 0.6, stagger: 0.12, ease: "power2.out" }),
      });
    },
    { scope },
  );

  return scope;
}
