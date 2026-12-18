"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { HANDWRITTEN_CLIP_VISIBLE } from "@/lib/handwrittenClip";

type RevealRole = "line" | "title" | "text" | "items" | "buttons" | "photo" | "handwritten";

/** Start time (seconds) for each role. */
const SLOT_START_TIMES: Record<RevealRole, number> = {
  line: 0,
  title: 0.25,
  text: 0.55,
  items: 0.85,
  buttons: 1.15,
  photo: 1.3,
  handwritten: 1.6,
};

/**
 * Plays a once-only entrance for whichever of these pieces exist inside the
 * returned scope ref, triggered when the scope scrolls into view (not on
 * page load, unlike `useFirstScreenReveal`):
 * - a divider (`data-reveal="line"`) draws left to right (`scaleX`, needs
 *   `origin-left scale-x-0` in the server-rendered markup)
 * - heading words (`data-reveal-word`, via `AnimatedWords`) stagger in
 * - body text / buttons (`data-reveal="text" | "buttons"`) fade up
 * - list/card items: tag the shared container `data-reveal="items"` — each
 *   direct child (already `opacity-0` in the markup) staggers in one after
 *   another; a scope can contain more than one such container. Opacity only
 *   (no `y`/transform) — a card like `WorkCard` has its own hover/focus
 *   `scale` transform, and any inline `transform` GSAP leaves behind (even a
 *   no-op `translate(0,0)`) permanently outranks that CSS `:hover` rule,
 *   silently breaking the hover effect once the reveal completes.
 * - a photo's pixel grid (`data-reveal-pixel`, via `PixelGrid`) dissolves away
 * - `data-reveal="handwritten"` (a signature or other short `font-marck`
 *   script text): wipes left-to-right via `clip-path` instead of fading, as
 *   if being written in the moment — needs `inline-block` and the hidden
 *   state `style={{ clipPath: HANDWRITTEN_CLIP_HIDDEN }}` (from
 *   `@/lib/handwrittenClip`) in the server markup.
 *
 * Each element's own tween lasts 0.5–0.8s. Everything must already be hidden
 * in the server-rendered markup so nothing flashes before it scrolls into
 * view. Plays once per element and never reverses (`once: true`), so
 * scrolling back up — or returning to the page later — always shows the
 * final, revealed state; anything already on screen on load reveals
 * immediately without needing a scroll.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const line = root.querySelectorAll('[data-reveal="line"]');
      const words = root.querySelectorAll("[data-reveal-word]");
      const text = root.querySelectorAll('[data-reveal="text"]');
      const buttons = root.querySelectorAll('[data-reveal="buttons"]');
      const itemGroups = root.querySelectorAll('[data-reveal="items"]');
      const pixels = root.querySelectorAll("[data-reveal-pixel]");
      const handwritten = root.querySelectorAll('[data-reveal="handwritten"]');

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (line.length) gsap.set(line, { scaleX: 1 });
        if (words.length) gsap.set(words, { opacity: 1, y: 0 });
        if (text.length) gsap.set(text, { opacity: 1, y: 0 });
        if (buttons.length) gsap.set(buttons, { opacity: 1, y: 0 });
        itemGroups.forEach((group) => gsap.set(group.children, { opacity: 1 }));
        if (pixels.length) gsap.set(pixels, { opacity: 0 });
        if (handwritten.length) gsap.set(handwritten, { clipPath: HANDWRITTEN_CLIP_VISIBLE });
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: { trigger: root, start: "top 85%", once: true },
      });

      if (line.length) tl.to(line, { scaleX: 1, duration: 0.6, ease: "power2.inOut" }, SLOT_START_TIMES.line);
      if (words.length) {
        tl.to(words, { opacity: 1, y: 0, duration: 0.6, stagger: { amount: 0.4 } }, SLOT_START_TIMES.title);
      }
      if (text.length) tl.to(text, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, SLOT_START_TIMES.text);
      itemGroups.forEach((group, groupIndex) => {
        tl.to(
          group.children,
          { opacity: 1, duration: 0.6, stagger: 0.12 },
          SLOT_START_TIMES.items + groupIndex * 0.15,
        );
      });
      if (buttons.length) {
        tl.to(buttons, { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, SLOT_START_TIMES.buttons);
      }
      if (pixels.length) {
        // Opacity, not `display: none` — a compositor-only change, so the
        // tile's box never changes geometry and can't register as a layout
        // shift (CLS), unlike toggling `display`.
        tl.to(
          pixels,
          { opacity: 0, duration: 0, stagger: { amount: 0.6, from: "random" } },
          SLOT_START_TIMES.photo,
        );
      }
      if (handwritten.length) {
        tl.to(handwritten, { clipPath: HANDWRITTEN_CLIP_VISIBLE, duration: 1, ease: "power1.inOut" }, SLOT_START_TIMES.handwritten);
      }
    },
    { scope },
  );

  return scope;
}
