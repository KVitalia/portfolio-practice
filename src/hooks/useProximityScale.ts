"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const RADIUS = 160;
const MAX_SCALE = 1.4;

/**
 * Scales up whichever `[data-proximity-icon]` elements inside the returned
 * scope ref are closest to the pointer, on every pointer move over the
 * scope — not a scroll reveal, a persistent hover-style interaction, so it
 * runs alongside (not instead of) a `useScrollReveal` on the same scope.
 * Skips attaching any listener under `prefers-reduced-motion: reduce`,
 * leaving icons at their static scale.
 * Tweens `scaleX`/`scaleY` separately rather than the `scale` shorthand —
 * `quickTo` can't build a reset function for `scale` (GSAP warns "scale not
 * eligible for reset. Try splitting into individual properties").
 */
export function useProximityScale<T extends HTMLElement = HTMLDivElement>() {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const icons = Array.from(root.querySelectorAll<HTMLElement>("[data-proximity-icon]"));
      if (!icons.length) return;

      const setters = icons.map((icon) => {
        const setScaleX = gsap.quickTo(icon, "scaleX", { duration: 0.35, ease: "power2.out" });
        const setScaleY = gsap.quickTo(icon, "scaleY", { duration: 0.35, ease: "power2.out" });
        return (scale: number) => {
          setScaleX(scale);
          setScaleY(scale);
        };
      });

      const handlePointerMove = (event: PointerEvent) => {
        icons.forEach((icon, index) => {
          const rect = icon.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const distance = Math.hypot(event.clientX - cx, event.clientY - cy);
          const scale = gsap.utils.clamp(1, MAX_SCALE, gsap.utils.mapRange(0, RADIUS, MAX_SCALE, 1, distance));
          setters[index](scale);
        });
      };

      const handlePointerLeave = () => {
        setters.forEach((set) => set(1));
      };

      root.addEventListener("pointermove", handlePointerMove);
      root.addEventListener("pointerleave", handlePointerLeave);

      return () => {
        root.removeEventListener("pointermove", handlePointerMove);
        root.removeEventListener("pointerleave", handlePointerLeave);
      };
    },
    { scope },
  );

  return scope;
}
