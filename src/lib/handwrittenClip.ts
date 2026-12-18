/**
 * Shared `clip-path: inset()` values for the `data-reveal="handwritten"` wipe
 * (see `useFirstScreenReveal`/`useScrollReveal`). Only the right edge
 * animates (100% → 0%, left-to-right); top/bottom/left carry a negative
 * inset so the clip region extends past the element's own box — a cursive
 * `font-marck` glyph's flourish (e.g. a capital "H"'s loop) can paint
 * outside its nominal box, and a plain `inset(0 ... 0 0)` would clip it even
 * at full reveal. Used both for the hidden server-rendered state (right:
 * 100%) and the hook's final/reduced-motion state (right: 0%), so the two
 * never drift out of sync.
 */
export const HANDWRITTEN_CLIP_HIDDEN = "inset(-25% 100% -25% -15%)";
export const HANDWRITTEN_CLIP_VISIBLE = "inset(-25% 0% -25% -15%)";
