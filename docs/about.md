# About me — page description

*Address: `/about`. Header and footer — common to every page, see [docs/layout.md](layout.md); they render in [src/app/layout.tsx](../src/app/layout.tsx) and are not repeated here.*

## Part 1 — Section-by-section description

### 1. Introduction — id: `about-intro`

**Content:** a centered page title "Designing clarity into digital products", then a three-column row: subtitle "About me" (left), greeting "Hi, I am Vitalia Kumeska" in handwritten `font-marck`/accent + bio paragraph (middle), photo (right). Bio: "I'm a UX/UI designer who got here by paying attention: to how online products work, why companies choose one path over another, and how those choices shape demand and business growth. That curiosity now drives my process. I organize information so it's easy to use, shorten the user flow to as few steps as possible, and build visually attractive interfaces without anything unnecessary, turning visitors into customers."

**Composition:** title is full-width and centered at every breakpoint, above the row, separated from it by the page-level `gap-section` token (100px) rather than a component-internal step, so the title reads as its own block above the actual page content. The row below is three columns at `lg`+ (1024/1440) — matching the homepage About section's grid but with a narrower subtitle column and wider greeting+text/photo columns (`lg:grid-cols-5`: subtitle `col-span-1`, text `col-span-2`, photo `col-span-2`) — and stacks at 375/768 in source order: subtitle, then greeting+text, then photo.
- **375:** Title, then subtitle, then greeting+text, then full-width photo (matches the homepage About section's 375 photo behavior).
- **768:** Same stacked order as 375; photo width is half the content width (matches the homepage About section's 768 behavior).
- **1024:** Title centered above; subtitle (narrow) / greeting+text (wide) / photo (wide) in three columns.
- **1440:** Same three-column layout as 1024.

### 2. Experience — id: `about-experience`

**Content:** subtitle "What I worked with", text: "Before design, I spent time importing interior items for private clients furnishing homes in different countries. That work taught me self-discipline and attention to detail, and sharpened my ability to set clear tasks and carry them through to results. During my studies I worked across a real mix of projects: a landing page for a psychotherapist, a mobile app for students preparing for exams, a redesign for a cafe's website, and a site for a Ukrainian eco-brand selling personal care products, vitamins, and supplements. Each project asked something different of me, and I moved between Figma, Framer, Adobe, and Useberry to meet it.", links "LinkedIn" and "Behance" (placeholder targets, same treatment as the footer's placeholder links in [docs/layout.md](layout.md)) below the text.

**Composition:** two columns — subtitle (left) / text + links (right) — activating at `md` (768), one breakpoint earlier than Introduction's three-column grid. Subtitle column uses the same `grid-cols-5` share as Introduction's subtitle, widened to `col-span-2` (content `col-span-3`) so it visually matches the Facts section's subtitle width (see below).
- **375:** Stacked: subtitle, then text, then links (left-aligned).
- **768:** Two columns; links right-aligned below the text.
- **1024:** Same two-column layout as 768.
- **1440:** Same two-column layout as 768.

### 3. Interesting facts about me — id: `about-facts`

**Content:** subtitle "Interesting facts about me", a numbered list of facts:
> 1. I like to gather all the survey data and get my ducks in a row before designing the UX flow.
> 2. Ease of use matters to me: in a fast-paced world, I don't want anyone wasting time on things that don't need to be there.
> 3. My inspiration comes from everyday life. Nature and animals are where I look most.
> 4. I ask a lot of questions before I design anything. I'd rather understand the goal than guess at it.
> 5. Collaboration and empathy is at the heart of how I work. I welcome your ideas as much as I bring my own.
> 6. By education, I'm a teacher, economist and designer; newer to design, but I bring that analytical, people-first attitude to every project.

plus a quote below the list, in handwritten font (same `font-marck` treatment as the homepage's signature note): "Creativity isn't the alternative to process; it's the result of people working together well." — Ed Catmull (co-founder of Pixar).

**Composition:** the whole section sits on a `bg-surface` panel (`rounded-card`, token padding) for visual separation. Two columns inside the panel — subtitle (left) / list + quote (right) — activating at `md` (768), matching Experience's breakpoint. Subtitle column is `col-span-2` of 5 (same width as Experience's, both wider than a plain 1/5 share so the longer "Interesting facts about me" title doesn't overflow); `hyphens-auto` on the subtitle is a safety net for narrow widths.
- **375:** Stacked: subtitle, then numbered list, then quote. Full screen width (panel fills the content width).
- **768:** Two columns: subtitle / (list + quote).
- **1024:** Same two-column layout as 768.
- **1440:** Same two-column layout as 768.

### 4. Call to action — id: `about-cta`

**Content:** "If you'd like to talk through your project and figure out together what you're trying to achieve, I'd love to hear from you.", "Write me" button → `/contact`.
- **375:** Button stretches to the full screen width (a width change, not a size/state change) via `className="w-full md:w-auto"` on `Button` — no new component prop needed (same technique already used on the homepage Hero's button).
- **768, 1024, 1440:** Button sized to the width of its text (not stretched).

## Part 2 — System mapping (Plan + CLAUDE.md + Storybook)

| # | Section | System components used | What's missing / not covered by the system |
|---|---|---|---|
| 1 | Introduction | Same grid pattern as [src/components/sections/About.tsx](../src/components/sections/About.tsx) (3-column at `lg`+, stacked below `lg`), with narrower subtitle column / wider greeting+text/photo columns; raw `<Image>` (`aspect-figure`), `<h1>`/`<h2>`/`<p>` (page layout, fine per CLAUDE) | Matches the system well — same component pattern as the homepage About section, just different column proportions and an added centered page title. |
| 2 | Experience | Raw `<h2>`/`<p>`, plain `<a>`×2 for the "LinkedIn"/"Behance" links (page layout, fine per CLAUDE) | Resolved the earlier "text width limited" TBD by switching to a `grid-cols-5` share (same approach as Introduction) instead of a width token — no new token needed. |
| 3 | Interesting facts about me | Same grid pattern as Experience; raw `<h2>`, `<ol>` for the numbered list, `<p>` in `font-marck`/`text-heading` for the quote; `bg-surface`/`rounded-card` panel (page layout, fine per CLAUDE) | Matches the system well — `surface` token now has a real usage on the live page (previously "suggested — not yet used", see [src/stories/Tokens.mdx](../src/stories/Tokens.mdx)). |
| 4 | Call to action | [Button.tsx](../src/components/Button.tsx) (`main`), raw `<p>` | None — the 375 full-width state uses `className="w-full md:w-auto"` directly, no new `Button` prop required. |

## Comments

**Missing ids / missing or ambiguous behavior**
- All four sections have ids (`about-intro`, `about-experience`, `about-facts`, `about-cta`) — none missing.
- The earlier "text width limited (TBD)" items for Experience/Facts are resolved: both use a `grid-cols-5` column share (matching Introduction's grid) rather than a dedicated width token.

**System gaps**
- None outstanding. The Call to action's full-width button and the Facts panel background both reuse existing tokens/techniques (no new component props, no new colors).

**Links to pages not yet in the project**
- Experience: "LinkedIn" and "Behance" are placeholder links, matching the existing placeholder treatment in the footer ([docs/layout.md](layout.md)).
- Call to action: links to `/contact` (see [docs/contact.md](contact.md)).

**Verbatim text repeats**
- Checked this page's copy against [docs/homepage.md](homepage.md) (Hero headline/positioning, About-teaser description, Services copy): no verbatim duplicate text found.
