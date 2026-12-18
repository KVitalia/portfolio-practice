# Homepage — page description

*Source: lesson 7 solutions (texts + responsive spec), reconciled with [Portfolio Site — Draft Plan.md](../Portfolio%20Site%20—%20Draft%20Plan.md) and [CLAUDE.md](../CLAUDE.md). Last updated 2026-12-01. Lesson‑7 solutions take precedence over the Plan where the two disagree.*

## Part 1 — Section-by-section description

Texts are reproduced unchanged from the lesson‑7 solutions.

Header/Navigation (`nav`) and Footer (`footer`) are described in [docs/layout.md](layout.md) — they render in [src/app/layout.tsx](../src/app/layout.tsx) and are common to every page, not part of the homepage.

### 1. Hero / First screen — id: `hero`
**Content:** Headline "UX/UI design for small businesses and startup owners" + positioning paragraph ("I research how people decide to choose a small business, then structure the site around that decision, so owners turn more visitors into real clients.") + "Write Me" button (links to `#contact`). No photos — text-only hero, centered on the screen, capped at `max-w-field` (560px, ≤600px).
- **375:** Text block centered, CTA button below it, full width (matching text block).
- **768:** Text block centered, CTA button below it, at its own natural width (not stretched).
- **1024:** Same as 768 — text block centered, CTA button below it, natural width.
- **1440:** Same as 1024/768 — text block centered, CTA button below it, natural width.

### 2. About me (teaser) — id: `about`
**Content:** Heading "About me" + description (now set at `text-body`, 16px, not `text-lead`) + a "More about me" link to `/about` + handwritten signature note + photo. The longer copy (experience, facts, CTA) lives on the dedicated About page ([docs/about.md](about.md)) — this teaser keeps the short description, link, signature, and photo.

Description text:
> A well-organized UI/UX designer, I structure information so it's clear and easy to use. Simplicity and convenience guide my design choices, along with inspiration from nature's brightness.
>
> When something's unclear, let's figure it out together — your input is just as welcome as mine.

Below the description, a "More about me" link to `/about`, styled as the project's standard inline text link (`text-accent`, dotted underline — same treatment as the Footer's placeholder links, see [docs/layout.md](layout.md)), then the handwritten-style signature note "Vitalia K." set in `font-marck`/`text-heading` (`font-normal`, since Marck Script only has weight 400) and `accent`, tilted -7° (`-rotate-7`), aligned to the right of the description column. It sits in normal flow below the link, not positioned against the page, so it stays below the text at every width.

The signature animates in with the `data-reveal="handwritten"` role (see [useScrollReveal.ts](../src/hooks/useScrollReveal.ts)): instead of the usual fade, it wipes left-to-right via `clip-path` as the section scrolls into view, reading as if it were being signed in the moment rather than just appearing — it's the last thing in the section to reveal (after the heading, description, and link).

**Composition:** three columns at 1024/1440 — title left, description (+ link + signature note) in the middle, photo right. Stacked at 375/768 — title, then description (+ link + signature note), then photo.
- **375:** Stacked: title, below it description, below that photo. Full screen width.
- **768:** Same stacked order as 375.
- **1024:** Three columns: title / description / photo.
- **1440:** Same three-column layout as 1024.

### 3. Works — id: `works`
**Content:** Section heading "Works" + 3 WorkCards (number, project name, picture, summary).
- **375:** Cards stacked one under another, centered horizontally. Each card's text block is 274px wide. (Pagination chevron deferred — not needed now.)
- **768:** Same as 375 (stacked, centered).
- **1024:** Three cards in a row, each column sharing the row equally (card width scales with the viewport, capped at `max-w-card`/400px).
- **1440:** Same equal-column row as 1024 — columns are wider since the container is wider, still capped at `max-w-card`.

### 4. Services (teaser) — id: `services`
**Content:** Heading "Services" + introduction description (middle column) + list of services (right column, on the main page background — no separate card background).

Introduction description (middle column, now set at `text-body`, 16px, not `text-lead`), with **research** and **meet your goals and your clients' needs** bolded in `accent` (same treatment as the About section's description):
> I design UI/UX for websites, landing pages, and mobile apps.
>
> My process starts with **research** into your business and competitors, and into how your users behave, so I understand what will actually **meet your goals and your clients' needs**.
>
> From there, I structure everything into clear flows and bring it to life through drafts and mockups.

List of services (right column): intro line "**What I can do for you:**", then each service as a subtitle (no colon, no icon/sticker — e.g. "Websites") set in `font-marck`/`text-heading` (with `font-normal`, since Marck Script only has weight 400) and `accent`, followed by its description on the line below:
> **What I can do for you:**
>
> Websites
> clear, easy-to-navigate interfaces built on research into your business and your users
>
> Landing pages
> focused pages designed to turn visitors into customers
>
> Mobile apps
> the full user journey, from onboarding and account setup to the experience each type of user needs

**Composition:** three columns at 1024/1440 — title left, introduction description in the middle, markdown list right. Stacked at 375/768 — title, then description, then markdown list.
- **375:** Stacked: title, below it description, below that the markdown list. Full screen width.
- **768:** Same stacked order as 375.
- **1024:** Three columns: title / description / markdown list.
- **1440:** Same three-column layout as 1024.

### 5. Contact form — id: `contact`
**Content:** Heading "Get in Touch" + subheading "Tell me about the project" + email/name/message fields + submit button ("Send your request"). Below the form, a line "Other ways of communication — on the "Contacts" page" with a link to `/contact` (the dedicated Contacts page, see [docs/contact.md](contact.md)), styled as the project's standard inline text link. This line is specific to the homepage teaser — [src/components/sections/Contacts.tsx](../src/components/sections/Contacts.tsx) renders it only when passed `showContactsPageLink`, since the same component is reused unlabeled on `/contact` itself (via [ContactForm.tsx](../src/components/sections/ContactForm.tsx)), where linking back to itself wouldn't make sense.
- **375:** One column; fields and button span full screen width.
- **768:** One column; form width limited (exact value TBD).
- **1024:** Title + form in one column. Fields restricted to a % of content area (TBD). Form centered within the same max-width container used elsewhere on the page.
- **1440:** Same as 1024.

**General rules (whole page):** breakpoints scale smoothly between 375/768/1024/1440, snapping to the nearest defined one off-grid. Side margins / inter-section padding: TBD. Nav stretches full width with side margins. Max-width-container-vs-full-width for other sections: TBD, except Works cards (fixed-size at 1024/1440) and the Contact form (centered in the shared max-width container).

## Part 2 — System mapping (Plan + CLAUDE.md + Storybook)

*(left as-is for now — to revisit later)*

| # | Section | System components used | What's missing / not covered by the system |
|---|---|---|---|
| 1 | Hero | [Button.tsx](../src/components/Button.tsx) (`secondary`), raw `<h1>`/`<p>` (page layout, fine per CLAUDE) | No photos/images in this section anymore — removed along with the gradient-card/portrait composition. Text block is centered and capped at `max-w-field` (560px) at every breakpoint. |
| 2 | About me | [src/components/sections/About.tsx](../src/components/sections/About.tsx) — 3-column grid at `lg`+ (title / description / photo), stacked below `lg`; raw `<Image>`/`<h2>`/`<p>` (page layout, fine per CLAUDE); `next/link` `Link` to `/about` styled with the project's standard inline-text-link classes (reused from Footer/AboutExperience) | Photo needed a new `aspect-figure` (3:4) token — the existing aspect tokens didn't fit the tall portrait crop; added to `@theme` and documented in CLAUDE.md. Column widths/gaps are an equal `grid-cols-3` split (exact widths still TBD per the General rules note below). |
| 3 | Works | [WorkCard.tsx](../src/components/WorkCard.tsx) × 3 | The lesson‑7 spec's "274px" text-block width is an arbitrary pixel value — CLAUDE.md prohibits bracket/arbitrary values and this doesn't match any spacing or max-width token. At `lg`+ the grid divides the row into three equal `1fr` columns, so card width scales with the viewport (304px at 1024, 397px at 1440) rather than staying pixel-for-pixel fixed between breakpoints — both stay under the `max-w-card` cap, so this reads as an equal-share row, not a literal fixed-then-margin layout. |
| 4 | Services | [src/components/sections/Services.tsx](../src/components/sections/Services.tsx) — 3-column grid at `lg`+ (title / description / service list), stacked below `lg`; raw `<h2>`/`<p>` (page layout, fine per CLAUDE); new `font-marck` token reusing the existing `text-heading` size step for the service subtitles | Column widths/gaps are an equal `grid-cols-3` split (exact widths still TBD per the General rules note below). The service list column no longer has its own background — it sits on the main page background. |
| 5 | Contact form | [FormField.tsx](../src/components/FormField.tsx) × 3, [Button.tsx](../src/components/Button.tsx) (`main`, submit); `next/link` `Link` to `/contact` styled with the project's standard inline-text-link classes, gated behind a new `showContactsPageLink` prop on [Contacts.tsx](../src/components/sections/Contacts.tsx) | Matches the system well. Missing lines (e.g. response-time line) to be added later. |

## Comments

**Missing ids / missing or ambiguous behavior**
- About me / Services: the 375→768 "stacked" and 1024→1440 "three columns" breakpoints are now defined, but exact column widths/gaps and the 768↔1024 transition point are not specified.
- Contact form: form width at 768 ("TBD") and field-width percentage at 1024 ("TBD") are explicitly unresolved.
- General rules: side margins, inter-section padding, and max-width-vs-full-width for most sections are explicitly "TBD."

**Links to pages/sections not yet in the project**
- Works and About do not have dedicated pages yet — Home currently (and for now) uses in-page teaser sections for About and Services, linked from the nav as anchors; the full dedicated pages come later.
- Each WorkCard's `href="#"`: doesn't yet link to an actual case-study page.

**Resolved / updated since first draft**
- The Plan is updated (see [Portfolio Site — Draft Plan.md](../Portfolio%20Site%20—%20Draft%20Plan.md)) to restore About and Services as Home sections: they come back as **teasers with short information**; full dedicated About/Services pages will be built separately later.
- The WorkCard "show more" link/button requirement is dropped for now — no separate show-more control inside the card.
- The Contact form's missing lines (e.g. response-time line) are a known pending task, to be added in the coming days — not treated as a contradiction.
