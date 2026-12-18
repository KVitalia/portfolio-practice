@AGENTS.md

## Project & Stack

Portfolio site. Next.js (App Router), TypeScript, Tailwind v4 (tokens via `@theme`), Storybook for component docs.

## Working with Git

- All work happens on the `main` branch; do not create new branches until I specifically ask you to.
- Pushing to `main` publishes the site (Vercel deploys every push to `main`), so always ask before pushing.

## Colors

All defined in `@theme` in [src/app/globals.css](src/app/globals.css). Use only these — no hex/rgb, no Tailwind palette classes.

- `canvas` (`bg-canvas`) — page background.
- `surface` (`bg-surface`, `text-surface`) — cards, fields, and text drawn on an accent fill.
- `line` (`border-line`) — decorative lines/card borders only; doesn't meet 3:1, never use for a functional border.
- `accent` (`bg-accent`, `text-accent`, `border-accent`) — fills, accent text/links, active-nav underline.
- `accent-logo` (`text-accent-logo`) — large/bold brand wordmark only; passes 3:1 for large text, not 4.5:1 for body text.
- `ink` (`text-ink`, `border-ink`, `outline-ink`) — body text, focus outline.
- `ink-muted` (`text-ink-muted`, `border-ink-muted`) — secondary text, outline-button/field border (≥3:1).
- `danger` (`text-danger`, `border-danger`) — error state (border, icon, error text).

## Typography

- Text scale: `text-caption`, `text-body`, `text-lead`, `text-heading`, `text-display` — each pairs size with its own line-height/letter-spacing/weight, defined in `@theme`.
- Fonts: `font-sans` (Wix Madefor Text, body/UI), `font-istok` (Istok Web, used for the logo wordmark), and `font-marck` (Marck Script, accent subtitles — e.g. the Services list item titles — paired with the existing `text-heading` size step plus `font-normal`, since Marck Script only ships weight 400), all set up in [src/app/fonts.ts](src/app/fonts.ts).

## Spacing, Radii & Proportions

- Spacing inside components: only the steps that equal 8/12/16/24/32px — Tailwind `2`/`3`/`4`/`6`/`8` (e.g. `p-2`, `gap-4`, `px-6`). No arbitrary values.
- Page layout tokens (page composition only, not components — components stay on the 8/12/16/24/32 steps): `--container-page` (`max-w-page`, 1240px) caps the shared content width; `--spacing-section` (`gap-section`/`py-section`/`pb-section`, 100px) sets the vertical gap between page sections (`Header`/`Hero`/`About`/`Works`/`Services`/`Contacts`/`Footer`, split between [src/app/(site)/layout.tsx](src/app/(site)/layout.tsx) (`Header`/`Footer`, common to every site page) and [src/app/(site)/page.tsx](src/app/(site)/page.tsx) (the rest, homepage-only)). The same token also separates a page's own title from its body content when both live inside one section component (e.g. the `/work` and `/about` page titles vs. the content below them in [WorksList.tsx](src/components/sections/WorksList.tsx)/[AboutIntro.tsx](src/components/sections/AboutIntro.tsx)) — that gap reads as page-level rhythm, not component-internal spacing.
- Radii: `rounded-control` (buttons, fields), `rounded-card` (cards). Currently `0px` — the layout uses right angles everywhere.
- Image proportions: `aspect-hero`, `aspect-band`, `aspect-portrait`, `aspect-cover`, `aspect-figure` (3:4 tall portrait crop, e.g. the About photo).
- Max widths: `max-w-field` (560px) caps a control's width on desktop while still shrinking to fill a narrower mobile container. `max-w-card` (400px) caps a card's width so several fit side by side in a row; shrinks the same way.
- See the "Foundations/Tokens" page in Storybook ([src/stories/Tokens.mdx](src/stories/Tokens.mdx)) for a visual reference.

## Components

Each has a Storybook story (Controls panel) and a docs page under **Components** in the Storybook sidebar.

- **Button** — [src/components/Button.tsx](src/components/Button.tsx), story: [src/components/Button.stories.tsx](src/components/Button.stories.tsx). Props: `variant` (`main` | `secondary` | `link`), `size` (`normal` | `large`), `disabled`, `disabledReason`. `main` is accent-filled for the one primary action in a view; `secondary` is an outline button (`accent` border) for actions beside it; `link` is a lower-emphasis, underlined `accent`-text button with a trailing chevron, for an action like "see more" — not for a real link to another page (use `<a>` for that). States: default, `hover:brightness-95`/`hover:bg-surface`, `focus-visible` with an `ink` outline, and disabled via `aria-disabled` (stays focusable) with `disabledReason` shown under it via `aria-describedby`.
- **FormField** — [src/components/FormField.tsx](src/components/FormField.tsx), story: [src/components/FormField.stories.tsx](src/components/FormField.stories.tsx). Props: `label` (caption, always above the field), `type` (`text` | `email` | `tel`, ignored when `multiline`), `multiline` (taller `<textarea>` instead of `<input>`, for name/address/phone vs. a longer message), `placeholder`, `defaultValue`, `error`, `errorText`, `disabled`, `id` (overrides the auto-generated id — e.g. for linking from an error summary), `autoComplete` (passes straight through to the underlying `<input>`/`<textarea>`). Capped at `max-w-field` (560px), still fills a narrower mobile container. States: default (`ink-muted` border, not `line`), `hover:border-ink`, `focus-visible` with an `ink` outline, `error` (border/icon/`errorText` turn `danger`, shown via `aria-describedby`; a visually-hidden "Error: " prefix precedes `errorText` for screen readers), and disabled via `aria-disabled` (stays focusable, rejects typing/paste).
- **WorkCard** — [src/components/WorkCard.tsx](src/components/WorkCard.tsx), story: [src/components/WorkCard.stories.tsx](src/components/WorkCard.stories.tsx). Props: `number`, `title`, `summary`, `image` (imported from `src/assets`, not `public`), `imageAlt`, plus `href`/anchor props — the whole card is one `<a>`. All content is always visible (number/title at `text-lead`, cover picture at `aspect-cover`, summary). States: default (`line` border) and combined hover/focus (`scale-105`; `focus-visible` adds an `ink` outline, border stays `line`). Capped at `max-w-card` (400px) — wrap several in a `flex flex-wrap` or `grid` container with a `gap-*` token. Title stays at `text-lead` (not larger) so rows stay the same height.
- **Navigation** — [src/components/Navigation.tsx](src/components/Navigation.tsx), story: [src/components/Navigation.stories.tsx](src/components/Navigation.stories.tsx). Props: `items` (`{ label, href }[]`, rendered via `next/link`). No `activeHref` prop — the current page is read from `usePathname` (`next/navigation`) inside the component: an item is active (`aria-current="page"` plus `accent`-underlined text) only when its `href` has no `#` fragment and matches the pathname exactly, so same-page section anchors (`/#works`, `/#services`) are never marked current. Items align to the right, leaving room for a logo on the left. From `lg` (1024px) up it's a plain horizontal row — states: default `ink-muted`, `hover:text-ink`, `focus-visible` with an `ink` outline. Below `lg` it collapses into a disclosure toggle button (W3C APG disclosure pattern: accessible name "Menu", `aria-expanded`/`aria-controls`, no `role="menu"`/`role="menuitem"`); the opened menu is an absolutely positioned, right-aligned panel over a dimmed/blurred page background. The closed menu list stays in the DOM (so `aria-controls` always resolves) but is hidden via the `hidden` utility class, keeping its items out of the Tab order. It closes via Escape (returning focus to the toggle button), picking an item (including the current page's), a pathname change, or the toggle button again. While open, Tab loops between the toggle button and the menu's links rather than leaking into page content hidden underneath the overlay. The toggle button and each item in the open menu have a ≥44×44px tap target, sized via padding steps rather than by enlarging the icon.
- Page sections ([Header](src/components/sections/Header.tsx), [Hero](src/components/sections/Hero.tsx), [About](src/components/sections/About.tsx), [Works](src/components/sections/Works.tsx), [Services](src/components/sections/Services.tsx), [Contacts](src/components/sections/Contacts.tsx), [Footer](src/components/sections/Footer.tsx)) compose the above components; `Header`/`Footer` render in [src/app/(site)/layout.tsx](src/app/(site)/layout.tsx) (every site page), the rest on [src/app/(site)/page.tsx](src/app/(site)/page.tsx) (homepage only) — they are page layout, not reusable design-system components, so they don't get their own Storybook story.
- Same for the About page's sections ([AboutIntro](src/components/sections/AboutIntro.tsx), [AboutExperience](src/components/sections/AboutExperience.tsx), [AboutFacts](src/components/sections/AboutFacts.tsx), [AboutCta](src/components/sections/AboutCta.tsx)), rendered on [src/app/(site)/about/page.tsx](src/app/(site)/about/page.tsx) — see [docs/about.md](docs/about.md) for their ids, content, and responsive behavior.
- Same for the Works pages' sections ([WorksList](src/components/sections/WorksList.tsx) on [src/app/(site)/work/page.tsx](src/app/(site)/work/page.tsx); [WorkCase](src/components/sections/WorkCase.tsx) on [src/app/(site)/work/[slug]/page.tsx](src/app/(site)/work/[slug]/page.tsx)) — see [docs/work.md](docs/work.md) for their ids, content, and responsive behavior.

## Animations

- GSAP (`gsap` + `@gsap/react`) is the animation library — scroll-triggered reveals (blocks appearing on scroll, staggered `WorkCard` entrances) and any future motion.
- [src/lib/gsap.ts](src/lib/gsap.ts) is the single setup point: it registers the `useGSAP` and `ScrollTrigger` plugins once. Always import `gsap`/`useGSAP`/`ScrollTrigger` from there, never straight from `gsap`/`@gsap/react` — that way registration can't be skipped or duplicated.
- GSAP only runs client-side. Sections are Server Components by default (see Components above), so actual animation code lives in a small `"use client"` piece — either a thin client wrapper around the part of a section that animates, or a reusable hook in `src/hooks/` (e.g. a scroll-reveal hook) called from inside one. The surrounding section stays a Server Component; only the animated piece opts into `"use client"`.
- Use the `useGSAP()` hook (not raw `useEffect`) with a `scope` ref, so selectors stay scoped to the animated element and cleanup (reverting tweens/ScrollTriggers) happens automatically on unmount.
- First-screen entrance (homepage Hero, About/Contact/Works page intros, a work case's top block): [useFirstScreenReveal.ts](src/hooks/useFirstScreenReveal.ts), applied via the [FirstScreenReveal](src/components/FirstScreenReveal.tsx) wrapper. It reveals whichever of label → title (by word) → text → buttons → photo exist, in that order, within ~1.5s. A title goes through [AnimatedWords](src/components/AnimatedWords.tsx) (splits it into per-word spans); a photo gets a [PixelGrid](src/components/PixelGrid.tsx) overlay (Osmo-style mosaic tiles) rendered as a sibling after the `<Image>` inside its `relative overflow-hidden` container. Everything that animates is already in its hidden/covered state in the server-rendered markup (`opacity-0 translate-y-4`, or — for a photo — the tile grid itself, which is just visible by default) so nothing flashes before the reveal runs. Respects `prefers-reduced-motion` (skips straight to the end state).
- Every other section on every page (homepage About/Works/Services/Contacts/Footer; About page's Experience/Facts/Cta; Contact page's Channels/Form; the Works list grid; a work case's "Other works" grid): [useScrollReveal.ts](src/hooks/useScrollReveal.ts), applied via the [ScrollReveal](src/components/ScrollReveal.tsx) wrapper (or the hook directly in a section that's already `"use client"`, e.g. `Contacts`/`ContactChannels`). Triggered by scroll (`ScrollTrigger`, `start: "top 85%", once: true`) instead of page load, so it reveals whichever of divider line → heading (by word) → text → list/card items → buttons → photo exist, each element's own tween lasting 0.5–0.8s. Same hidden-in-SSR-markup convention as the first-screen system, plus two more roles: `data-reveal="line"` (a divider, `origin-left scale-x-0` in the markup, animates `scaleX` to 1 — "drawn" left to right) and `data-reveal="items"` on a list/grid's container (each direct child — e.g. a `WorkCard` — needs its own `opacity-0` and staggers in; a scope can hold more than one such container, e.g. Footer's two link lists). `once: true` means a revealed element stays visible permanently, even scrolling back up past it; anything already on screen at load reveals immediately with no scroll needed. A form's conditionally-mounted content (validation errors, the success message) is deliberately left untagged — it mounts after the scroll reveal already fired, so giving it a hidden initial state would leave it permanently invisible.
- An `items` group animates `opacity` only, never `y`/transform — a card like `WorkCard` has its own hover/focus `scale` transform (see WorkCard below), and any inline `transform` GSAP leaves behind (even a no-op one) permanently outranks that CSS `:hover` rule, since an inline style always wins over a stylesheet rule regardless of pseudo-class. Don't animate `y`/`x`/`rotation`/`scale` on an element that has its own CSS hover/focus transform.
- [ScrollTriggerRefresh](src/components/ScrollTriggerRefresh.tsx) (rendered once, Suspense-wrapped, in the root layout) calls `ScrollTrigger.refresh()` on every route change. `Header`/`Footer` are part of the root layout and never unmount across client-side navigation, so their ScrollTriggers aren't re-created either — but each page has a different height, so a trigger created against one page's layout can otherwise land at the wrong scroll offset (or never fire) on another page.
- `usePathname()` (the active-link highlight in `Navigation`, read inside `Header`) needs care under `cacheComponents`: it can resolve to a stale cached value (fix: re-sync via a `useEffect`, see `Navigation`'s `activePathname` state) and, on a dynamic route whose param isn't covered by `generateStaticParams` (e.g. a work case page), it suspends — any component calling it needs a `Suspense` boundary above it or the highlight silently never resolves there (`Header` wraps `Navigation` in one). See Next's `usePathname` docs ("Cache Components" / "Avoid hydration mismatch" sections) for the full writeup.

## Rules

- Colors, text sizes, radii, and image proportions only from `@theme` tokens — no hex/rgb, no Tailwind standard-palette classes (`bg-blue-600`, `text-white`, `text-sm`).
- Arbitrary bracket values are prohibited (`p-[13px]`, `h-[150px]`, `text-[#...]`) — if a token doesn't fit, that's a sign a token is missing, not a reason to reach for brackets.
- Spacing inside components only at 8/12/16/24/32px (Tailwind `2`/`3`/`4`/`6`/`8`); content width and the gap between page sections go only through the `--container-page`/`--spacing-section` layout tokens — see Spacing above.
- Don't add new colors to `@theme`; use the existing set above. Don't build a new one-off component when an existing Button/FormField/WorkCard/Navigation covers the need — extend the existing component's props instead.
- Contrast: regular text in working states ≥4.5:1; non-text elements (borders, focus outlines) ≥3:1. Check actual token pairs, not assumptions — e.g. `accent-logo` passes 3:1 but not 4.5:1, so it's large/bold text only.
- Unfilled borders (outline buttons, fields) use `ink-muted`, not `line` — `line` is decorative only and doesn't meet 3:1.
- Every interactive element implements default, hover, and focus states, plus disabled where applicable; a form field also implements an error state.
- Disabled interactive elements use `aria-disabled` (stay focusable, with an `aria-describedby` explanation), not the native `disabled` attribute.
- Images are imported from `src/assets` (not placed in `public`) and passed as props, as `WorkCard`/`Hero` do.
- Every component gets one Storybook story (Controls panel covering its variants/states) and a docs page — no separate stories per state. After changing a component, update its story and docs page in the same change.
- Copy and layout must accommodate English, Dutch, Spanish, and Ukrainian (see the site plan).
- Breakpoints: unprefixed is 375px, `md:` is 768px, `lg:` is 1024px, `xl:` is 1440px (Tailwind's `xl:` applies from 1280px up). Don't use `sm:` or `2xl:`.
- Each homepage section lives in `src/components/sections/` as its own component — it's page layout, not a design-system component, so it doesn't get a Storybook story.
- Header and footer — only in [src/app/(site)/layout.tsx](src/app/(site)/layout.tsx), pages do not repeat them.
- The site's pages live under the `(site)` route group ([src/app/(site)/](src/app/(site)/)) so they can have their own root layout; the group folder is invisible in the URL, so page addresses are unaffected (`/`, `/about`, `/contact`).

## Contact Form

- Server Action: [src/components/sections/contactFormAction.ts](src/components/sections/contactFormAction.ts), used by [src/components/sections/Contacts.tsx](src/components/sections/Contacts.tsx).
- After field validation and the honeypot check pass, the action sends the message via Resend (`resend.emails.send()`), with the Resend client created inside the action, not at module scope.
- The Resend API key lives in the `RESEND_API_KEY` env var — set in `.env.local` for local dev and in the Vercel project's environment variables for production. Never read `.env*` files or print the key; it's already set.
- Any failure (missing key, thrown exception, or an error in the Resend response) is handled the same way: the action returns `sendError: true`, the form keeps the visitor's entered values, and the UI shows "Your request didn't go through. Try sending it again, or write to vital24@gmail.com" above the form. The actual error is logged with `console.error` on the server only (no key in the log).

## CMS (Keystatic)

- Config: [keystatic.config.ts](keystatic.config.ts) at the project root — defines the `work` collection and its fields. Currently in local mode (`storage: { kind: "local" }`), saving straight to files in this repo; switch to GitHub storage later to edit the live site directly.
- Admin UI: `/keystatic` (full-screen, its own root layout at [src/app/keystatic/layout.tsx](src/app/keystatic/layout.tsx), no header/footer/site background) and its API route at `/api/keystatic/*` ([src/app/api/keystatic/[...params]/route.ts](src/app/api/keystatic/[...params]/route.ts)). The admin page ([src/app/keystatic/[[...params]]/page.tsx](src/app/keystatic/[[...params]]/page.tsx)) renders Keystatic's own React app, which needs `"use client"` on that file — `@keystatic/next`'s `makePage` doesn't carry that directive itself.
- Because `cacheComponents` is enabled in [next.config.ts](next.config.ts), the admin layout wraps `{children}` in a `<Suspense>` with an inner async component that does `await connection()` (from `next/server`) — without it, the build fails on `/keystatic` asking for a Suspense boundary around the dynamic admin UI.
- The site itself lives under the `(site)` route group so it can keep its own separate root layout (header, footer, fonts, `bg-canvas`) without leaking into the admin UI — see the Rules section above.
- Cases (the `work` collection): each case is a folder under `src/content/work/<slug>/`, written by Keystatic. The case text field (`caseText`) is the entry's main document (Markdoc, with inline images); the rest of the fields (title, role, year, order, tags, etc.) are the entry's data.
- Case images (cover, OG image, and any image dropped into the case text) go to `public/images/work/<slug>/` — Keystatic adds the `<slug>` folder itself from the entry's slug, so the config's `directory`/`publicPath` just say `public/images/work` / `/images/work/` with no `{slug}` in them.
- The `slug` field is entered by hand (not derived from the title) and validated with a regex: lowercase Latin letters, numbers, and hyphens only. Keystatic's slug field always shows two boxes — "Slug" (what you type) and "Web address (auto-filled)" (the real folder/URL name, synced from the first) — that's a Keystatic UI constraint, not a bug.

## Links

- Site plan: [Portfolio Site — Draft Plan.md](Portfolio%20Site%20—%20Draft%20Plan.md)
- Storybook tokens reference: [src/stories/Tokens.mdx](src/stories/Tokens.mdx)
- Homepage section-by-section description (ids, content, responsive behavior, system mapping): [docs/homepage.md](docs/homepage.md)
- About me page section-by-section description (ids, content, responsive behavior, system mapping): [docs/about.md](docs/about.md)
- Works listing and case pages section-by-section description (ids, content, responsive behavior, system mapping): [docs/work.md](docs/work.md)
- Contacts page section-by-section description (ids, content, responsive behavior, system mapping): [docs/contact.md](docs/contact.md)
- Layout — header/footer, common to every page (ids, content, responsive behavior, system mapping): [docs/layout.md](docs/layout.md)
