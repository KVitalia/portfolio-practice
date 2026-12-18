# Works — page descriptions

*Addresses: `/work` (listing) and `/work/[slug]` (case). Header and footer — common to every page, see [docs/layout.md](layout.md); they render in [src/app/(site)/layout.tsx](../src/app/(site)/layout.tsx) and are not repeated here.*

## Part 1 — Section-by-section description

### 1. Listing — id: `work-list`, [WorksList.tsx](../src/components/sections/WorksList.tsx)

**Content:** a centered page title "Works" (`text-heading`/32px below `md`, `text-display`/56px from `md` up — matching the page-title size step used on every page, including the homepage Hero), separated from the cards below by the page-level `gap-section` token (100px) rather than a component-internal step, then every published case as a [WorkCard](../src/components/WorkCard.tsx) (number, title, role · year, cover picture, tags, summary) linking to `/work/<slug>`.

**Composition:** cards in a responsive grid, one column up to `lg` (1024px), three equal columns from `lg` up, each capped at `max-w-card` (400px).
- **375:** Title, then cards stacked one under another, centered.
- **768:** Same as 375 — stacked, centered.
- **1024:** Three cards in a row, equal columns.
- **1440:** Same three-column row, wider columns (still capped at `max-w-card`).

The title plays the same first-screen word-reveal as every other page title ([AnimatedWords](../src/components/AnimatedWords.tsx) inside [FirstScreenReveal](../src/components/FirstScreenReveal.tsx), `order={["title"]}` since there's no label/text/buttons/photo above the cards) — see Animations in [CLAUDE.md](../CLAUDE.md).

### 2. Case — id: `work-case`, [WorkCase.tsx](../src/components/sections/WorkCase.tsx)

**Content:** case title (the work's own title, `text-heading`/32px below `md`, `text-display`/56px from `md` up — same page-title size step as every other page) + role · year + tags, then a full-width cover image (`aspect-band`, with the same [PixelGrid](../src/components/PixelGrid.tsx) reveal overlay used on other first-screen photos), then the case body (Markdoc content from Keystatic, via [CaseContent](../src/components/CaseContent.tsx)/[PreviewCaseContent](../src/components/CaseContent.tsx) when Draft Mode is on), then an optional "View the project" link when the entry has a `projectLink`.
- **375, 768, 1024, 1440:** single column throughout; only the cover image's crop and the body's own prose width respond to the breakpoint (see [CaseContent.tsx](../src/components/CaseContent.tsx) for the Markdoc rendering).

### 3. Other works — id: `other-works`, also in [WorkCase.tsx](../src/components/sections/WorkCase.tsx)

**Content:** heading "Other works" (same `text-heading`/`md:text-display` page-title step as the Case title above) + every *other* published case (the current one excluded) as a [WorkCard](../src/components/WorkCard.tsx), same card treatment as the listing page. Omitted entirely when there are no other cases to show.
- **375, 768:** Stacked, centered, same as the listing page.
- **1024, 1440:** Three-column row, same as the listing page.

## Part 2 — System mapping (Plan + CLAUDE.md + Storybook)

| # | Section | System components used | What's missing / not covered by the system |
|---|---|---|---|
| 1 | Listing | [WorkCard.tsx](../src/components/WorkCard.tsx) × N; raw `<h1>` (page layout, fine per CLAUDE) | Matches the system well. |
| 2 | Case | Raw `<h1>`/`<p>`/`<a>` (page layout, fine per CLAUDE); [CaseContent.tsx](../src/components/CaseContent.tsx) renders the Markdoc body, outside the component system (prose, not a design-system component) | Matches the system well. |
| 3 | Other works | [WorkCard.tsx](../src/components/WorkCard.tsx) × N (reused unchanged from the listing page) | Matches the system well. |

## Comments

**Links to pages/sections not yet in the project**
- None — `/work` and `/work/[slug]` are both live routes, populated from the Keystatic `work` collection (see CMS (Keystatic) in [CLAUDE.md](../CLAUDE.md)).
