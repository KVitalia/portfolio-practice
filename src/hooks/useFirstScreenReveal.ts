"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { HANDWRITTEN_CLIP_VISIBLE } from "@/lib/handwrittenClip";

export type FirstScreenRevealRole = "label" | "title" | "text" | "buttons" | "photo" | "handwritten";

const DEFAULT_ORDER: FirstScreenRevealRole[] = ["label", "title", "text", "buttons", "photo"];

/** Start time (seconds) for each position in `order` — fixed regardless of
 * which role lands there, so reordering roles never changes the overall
 * speed or the ~1.5s time budget. A 6th slot is only reached when `order`
 * explicitly adds a `"handwritten"` element on top of the usual 5. */
const SLOT_START_TIMES = [0, 0.15, 0.55, 0.85, 0.95, 1.1];

/**
 * Plays the first-screen entrance (by default: label, title words, text,
 * buttons, photo, finishing within ~1.5s) for whichever of those pieces
 * exist inside the returned scope ref. Pass `order` to reorder which role
 * appears at which point in the sequence — each role keeps its own timing
 * (simple fade for label/text/buttons, word-stagger for title, pixel-dissolve
 * for photo), only its position changes. Tag elements with `data-reveal=
 * "label" | "text" | "buttons"`, wrap a title in `AnimatedWords` (its words
 * carry `data-reveal-word`), and render a `PixelGrid` over a photo (its tiles
 * carry `data-reveal-pixel`). Elements must already be hidden in the
 * server-rendered markup (`opacity-0 translate-y-4`; a photo stays covered by
 * its pixel grid, which renders as plain visible tiles) so nothing flashes
 * visible before this runs.
 *
 * `data-reveal="handwritten"` is a distinct, slower reveal for a short piece
 * of `font-marck` script text (a signature, a handwritten-style greeting):
 * instead of fading, it wipes left-to-right via `clip-path` (`inline-block`
 * on the element, inline `style={{ clipPath: HANDWRITTEN_CLIP_HIDDEN }}` as
 * its hidden server-rendered state — see `useScrollReveal.ts`), reading as
 * if it were being written in the moment rather than just appearing. Not in
 * `DEFAULT_ORDER` — opt in by adding it explicitly to a page's `order` array
 * (typically last).
 */
export function useFirstScreenReveal<T extends HTMLElement = HTMLDivElement>(
  order: FirstScreenRevealRole[] = DEFAULT_ORDER,
) {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const groups: Record<FirstScreenRevealRole, NodeListOf<Element>> = {
        label: root.querySelectorAll('[data-reveal="label"]'),
        title: root.querySelectorAll("[data-reveal-word]"),
        text: root.querySelectorAll('[data-reveal="text"]'),
        buttons: root.querySelectorAll('[data-reveal="buttons"]'),
        photo: root.querySelectorAll("[data-reveal-pixel]"),
        handwritten: root.querySelectorAll('[data-reveal="handwritten"]'),
      };

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (groups.label.length) gsap.set(groups.label, { opacity: 1, y: 0 });
        if (groups.title.length) gsap.set(groups.title, { opacity: 1, y: 0 });
        if (groups.text.length) gsap.set(groups.text, { opacity: 1, y: 0 });
        if (groups.buttons.length) gsap.set(groups.buttons, { opacity: 1, y: 0 });
        if (groups.photo.length) gsap.set(groups.photo, { opacity: 0 });
        if (groups.handwritten.length) gsap.set(groups.handwritten, { clipPath: HANDWRITTEN_CLIP_VISIBLE });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      order.forEach((role, index) => {
        const elements = groups[role];
        if (elements.length === 0) return;
        const at = SLOT_START_TIMES[index] ?? SLOT_START_TIMES[SLOT_START_TIMES.length - 1];

        switch (role) {
          case "label":
            // When there's more than one label element (e.g. a heading plus
            // a subtitle), they reveal one after another rather than together.
            tl.to(elements, { opacity: 1, y: 0, duration: 0.3, stagger: 0.15 }, at);
            break;
          case "title":
            tl.to(elements, { opacity: 1, y: 0, duration: 0.4, stagger: { amount: 0.3 } }, at);
            break;
          case "text":
            tl.to(elements, { opacity: 1, y: 0, duration: 0.35 }, at);
            break;
          case "buttons":
            tl.to(elements, { opacity: 1, y: 0, duration: 0.3, stagger: 0.08 }, at);
            break;
          case "photo":
            // Mirrors Osmo's pixelated-image-reveal: each tile pops to
            // `opacity: 0` instantly, but their start times are staggered
            // in random order, so the mosaic dissolves into the photo. Uses
            // opacity rather than `display: none` so the tile's box never
            // changes geometry — a compositor-only change that can't
            // register as a layout shift (CLS), unlike toggling `display`.
            tl.to(elements, { opacity: 0, duration: 0, stagger: { amount: 0.3, from: "random" } }, at);
            break;
          case "handwritten":
            tl.to(elements, { clipPath: HANDWRITTEN_CLIP_VISIBLE, duration: 1, ease: "power1.inOut" }, at);
            break;
        }
      });
    },
    { scope },
  );

  return scope;
}
