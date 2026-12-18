---
name: site-animations
description: "This project's own animation conventions — where the code lives, which 'use client' boundary to use, the exact GSAP reveal system (first-screen, scroll reveal, card grids), that hover/focus/click microinteractions are Tailwind-only (never GSAP), that page-to-page transitions go through React's ViewTransition (GSAP never touches them), the duration budget (500-800ms for an appearance, 150-300ms for a microinteraction), and how prefers-reduced-motion is handled everywhere. Complements the generic gsap-core/gsap-react/gsap-scrolltrigger/gsap-plugins skills — those teach GSAP itself; this one teaches how THIS site already uses it, so new animation work stays consistent with what's already built instead of reinventing it differently each session. Load this whenever you're about to add, change, or debug any animation, transition, hover/focus/active state, or scroll-triggered reveal in this repo — including things that don't look like 'animation' at first, like a new section, a new list/grid of cards, or a new page."
---

# This site's animation system

Read this before touching any animation in this repo. It won't teach you GSAP or View Transitions themselves — for that, load `gsap-core`/`gsap-react`/`gsap-scrolltrigger`/`gsap-plugins` or Next's own view-transitions guide. This skill is about the choices *this project* already made, so a new session doesn't reinvent them differently. For the full prose version of all of this (and anything that's drifted since this skill was written), [CLAUDE.md](../../../CLAUDE.md)'s "Animations" section is the live source of truth — if the two disagree, trust CLAUDE.md and update this skill.

## The one rule that overrides all the others

**After navigating to another page and back, every element that was already revealed must still be visible.** An animation system is allowed to delay something appearing; it is never allowed to leave something permanently transparent, scaled down, or covered. If you're adding a new reveal anywhere, this is the test it has to pass — not just "does it animate in," but "does it *stay* visible no matter how the visitor moves around the site afterward." See "Why things used to go invisible" below for the two concrete ways this broke in practice and how each is now prevented.

## Where the code lives, and the `"use client"` boundary

- [src/lib/gsap.ts](../../../src/lib/gsap.ts) is the *only* place that imports from `gsap` / `@gsap/react` directly and calls `gsap.registerPlugin(...)`. Every other file imports `gsap`/`useGSAP`/`ScrollTrigger` from there, never from the packages themselves — that's what guarantees registration happens exactly once.
- Reveal logic lives in **hooks** under `src/hooks/` (`useFirstScreenReveal`, `useScrollReveal`, `useCardGridReveal`). Each one is `"use client"` and returns a `scope` ref.
- Each hook has a matching thin **wrapper component** in `src/components/` (`FirstScreenReveal`, `ScrollReveal`, `CardGridReveal`) that's *only* `"use client"` + the ref + `children`. Nothing else.
- Sections stay **Server Components** by default. To animate part of one, wrap just that part in the matching wrapper — don't add `"use client"` to the section itself. If a section is *already* a Client Component for an unrelated reason (e.g. `Contacts` needs `useActionState`, `ContactChannels` needs `useState` for a copy button), skip the wrapper and call the hook directly inside it instead — one `"use client"` boundary is enough, don't nest another.
- `PageTransition` and `ScrollTriggerRefresh` are small client components rendered once in the root layout ([src/app/(site)/layout.tsx](../../../src/app/(site)/layout.tsx)) — see their own sections below.

This split exists so the Server Component tree stays as large as possible (data fetching, no client JS) while the animated slice is as small as possible (just the ref + children).

## Reveal roles: the `data-reveal` vocabulary

Every reveal hook looks for the same small set of tags inside its scope, and every element that will be targeted must already carry its **hidden/covered state as a plain class in the server-rendered markup** — `opacity-0 translate-y-4` for a fading/sliding element, `origin-left scale-x-0` for a divider, nothing special for a photo (see PixelGrid below). This is what makes "no flash before the reveal" possible: the browser's very first paint already shows the hidden state, so there's nothing to flash past. Never rely on JS to *hide* something that starts visible — only ever to reveal something that starts hidden.

| Tag | What it marks | How it animates |
|---|---|---|
| `data-reveal="label"` | A short caption/heading next to the main title | fades + slides up |
| `data-reveal-word` (via `AnimatedWords`) | One word of a title, pre-split server-side | fades + slides up, staggered word by word |
| `data-reveal="text"` | A paragraph | fades + slides up |
| `data-reveal="buttons"` | A button or button-styled link | fades + slides up |
| `data-reveal="line"` | A decorative divider | `scaleX` 0→1 ("drawn" left to right) |
| `data-reveal="items"` on a container | A short list/row (its direct children are the items) | children fade (+ slide, *unless* a child has its own hover transform — see the CardGridReveal row below) in sequence, all keyed to the container's own position |
| `data-reveal-pixel` (via `PixelGrid`) | One tile of a photo's cover mosaic | pops to `display:none`, staggered in random order, dissolving the mosaic into the photo underneath |
| `data-reveal="handwritten"` | A short `font-marck` script line (a signature, a handwritten-style greeting) | wipes left-to-right via `clip-path` instead of fading — reads as if being written in the moment. Opt-in only (not in either hook's default order); needs `inline-block` and the hidden state `style={{ clipPath: HANDWRITTEN_CLIP_HIDDEN }}` (from `@/lib/handwrittenClip`) in the server markup, since there's no Tailwind token for an arbitrary clip-path inset. Only the right edge of the inset animates (100%→0%) — top/bottom/left carry a negative inset so a script font's flourish (e.g. a cursive capital's loop) painting outside its own box isn't clipped even at full reveal |

`AnimatedWords` (splits a title into per-word spans) and `PixelGrid` (renders the mosaic overlay as a sibling after the `<Image>`, inside its `relative overflow-hidden` container) are presentational, server-safe components — they don't need `"use client"` themselves, only the reveal hook that later animates their output does.

## The three reveal systems, and which one to use

**`useFirstScreenReveal` / `FirstScreenReveal`** — a page's very first screen, triggered once on mount (page load), not by scrolling. Reveals whichever of label → title (by word) → text → buttons → photo exist, *in that order by default*, each within its own timeline slot. A page can reorder this (e.g. About puts title before its label) by passing `order={[...]}` — the slot *positions* stay fixed regardless of which role lands in them, so reordering never changes the overall pacing.

**`useScrollReveal` / `ScrollReveal`** — everything else: a section whose own container crosses `start: "top 85%"` while scrolling, `once: true`. Reveals divider line → heading words → text → a *short* list's items → buttons → photo, all off one shared timeline tied to the container's position. Good for anything small enough that it's realistically all on screen together (a 2-6 item list, a short paragraph block).

**`useCardGridReveal` / `CardGridReveal`** — specifically for a grid of cards (`WorkCard` instances). Uses `ScrollTrigger.batch()` so **each card gets its own trigger**, grouped with whichever other cards cross the threshold around the same moment. Use this instead of `useScrollReveal`'s `items` role whenever the list is a *card grid that can run long* (the `/work` list, in particular) — with a single shared trigger, a long grid would reveal rows that aren't even on screen yet the moment its top edge appears; batched triggers mean a row only reveals once you've actually scrolled to it.

Rule of thumb: short, always-together list → `ScrollReveal`'s `items`. A grid of cards, especially one that could grow → `CardGridReveal`.

## Microinteractions are Tailwind, never GSAP

Hover, keyboard-focus, and click/press feedback (`Button`'s press, `WorkCard`'s hover-lift, `FormField`'s border-color change) are plain Tailwind state variants (`hover:`, `focus-visible:`, `active:`) with a `transition`/`transition-colors`/`transition-transform` utility — no `useGSAP`, no JS. Two reasons this matters enough to be a rule rather than a style preference:

1. **An inline style from GSAP always beats a CSS `:hover` rule**, regardless of which one looks like it should "win." If a GSAP tween ever touches `opacity`/`y`/`transform` on an element that *also* has its own `hover:scale-*` or similar, the inline style GSAP leaves behind (even a no-op `translate(0,0)`) permanently blocks that hover effect from ever rendering again. This already happened once with `WorkCard`'s grid reveal — see "Why things used to go invisible" below. So: an element with its own CSS hover/focus/active transform (today, just `WorkCard`) must only ever be animated on `opacity` by a reveal hook, never `y`/`x`/`rotation`/`scale`.
2. Keeping microinteractions as plain CSS means `motion-safe:` (see Reduced motion below) is a one-word fix instead of a JS branch.

## Page-to-page transitions: `ViewTransition`, and GSAP never touches it

Navigating between pages crossfades via React's `<ViewTransition>` component ([src/components/PageTransition.tsx](../../../src/components/PageTransition.tsx)), wrapped around `{children}` in the root layout, keyed by `usePathname()` so each route change is a distinct exit/enter pair. This is deliberately **not** a GSAP timeline:

- Route navigation is a transition in Next's/React's own sense, and `<ViewTransition>` hooks into the browser's native View Transitions API for exactly this case — there's no DOM to measure, no scroll position, nothing GSAP would add value on.
- Keeping it separate means a page's own GSAP reveals (first-screen, scroll) and the crossfade can't fight each other or double-animate the same element.

Only `share="auto"`/`enter="auto"` (the browser's plain default fade) are used — no directional slides, no shared-element morphing between routes. If a future screen genuinely needs one of those, read Next's view-transitions guide first (`node_modules/next/dist/docs/01-app/02-guides/view-transitions.md` in this repo) rather than guessing at the API.

`usePathname()` inside `PageTransition` (and inside `Navigation`'s active-link highlight) needs its own `Suspense` boundary under this project's `cacheComponents` config, for an unrelated reason covered in CLAUDE.md and worth knowing about if a page transition or nav highlight ever silently stops updating on a dynamic route.

## Reduced motion, enforced at every layer

A visitor with `prefers-reduced-motion: reduce` gets **no scroll-linked movement and no scaling**, but keeps plain opacity/color fades — including the page crossfade. This is deliberately not "the same animation but shorter": it's a different code path per layer, because "shorter" still means something is moving.

- **Every GSAP reveal hook** (`useFirstScreenReveal`, `useScrollReveal`, `useCardGridReveal`) checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` *before* building any timeline, and if it's set, calls `gsap.set()` straight to the final state and returns — no `ScrollTrigger` is ever created. Not "plays instantly," literally never wired up, so there's no scroll-linked motion to even skip.
- **Microinteractions**: a `scale` transform that isn't GSAP-driven uses Tailwind's `motion-safe:` variant (`motion-safe:hover:scale-105`, not a bare `hover:scale-105`) so the rule doesn't exist in the stylesheet at all under reduced motion, rather than trying to out-specificity it with a `motion-reduce:` override. Color-only feedback (brightness, background, border-color) stays ungated — a color change isn't the kind of motion this preference is about.
- **The page crossfade**: the reduced-motion rule in [globals.css](../../../src/app/globals.css) only zeroes `::view-transition-group` (the positional/size interpolation) — `::view-transition-old`/`-new` (the opacity fade itself) keeps animating, because a plain fade isn't the motion this preference is about either.

When you add a new reveal or interaction, ask which bucket it's in — "moves/scales something" (needs a reduced-motion branch) vs. "just changes a color/opacity in place" (doesn't) — rather than reflexively gating everything.

## Durations

- An **appearance** (anything revealing via `FirstScreenReveal`/`ScrollReveal`/`CardGridReveal`) runs **500-800ms** per element. In the current code that's `duration: 0.6` almost everywhere — close enough to the middle of the range that there's rarely a reason to deviate; stagger offsets stack on top of this but each individual element's own tween stays in this window.
- A **microinteraction** (hover, focus, active) runs **150-300ms**. Tailwind's default `transition`/`transition-colors` duration is already 150ms; `WorkCard`'s hover-lift uses an explicit `duration-200`. Don't reach for `duration-500`-and-up on something that's supposed to read as immediate feedback.

## Why things used to go invisible (and how that's prevented now)

Two real bugs, both fixed, both worth knowing so a future change doesn't reintroduce them:

1. **Persistent layout, stale trigger position.** `Header`/`Footer` live in the root layout and never unmount across client-side navigation — but each page has a different height, so a `ScrollTrigger` created against one page's layout could land at the wrong scroll offset (or never fire) on a different page, leaving footer content stuck hidden. Fixed by [ScrollTriggerRefresh.tsx](../../../src/components/ScrollTriggerRefresh.tsx): rendered once in the root layout, it calls `ScrollTrigger.refresh()` on every route change. If you add another reveal to something that lives in the persistent layout (as opposed to page content that remounts per route), this is why it still works — don't remove it.
2. **An inline `transform` blocking a CSS hover rule.** Covered above under "Microinteractions" — a `y`-animated reveal on `WorkCard` silently broke its hover-lift. The fix was changing the reveal to animate `opacity` only; the rule going forward is in that section.

Neither of these looks like "an element is transparent" when you're staring at the code — they show up as a real user scrolling back to a once-visited page, or hovering a card, and something just doesn't respond. If you're debugging a "stuck invisible" report, these two are the first things to check.
