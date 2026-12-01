# Homepage — page description

*Source: lesson 7 solutions (texts + responsive spec), reconciled with [Portfolio Site — Draft Plan.md](../Portfolio%20Site%20—%20Draft%20Plan.md) and [CLAUDE.md](../CLAUDE.md). Last updated 2026-12-01. Lesson‑7 solutions take precedence over the Plan where the two disagree.*

## Part 1 — Section-by-section description

Texts are reproduced unchanged from the lesson‑7 solutions.

### 1. Header / Navigation — id: `nav`
**Content:** Logo wordmark "VITALIA KUMESKA" (links to the top of the page) + nav items Works/About/Services (in-page anchors `#works` / `#about` / `#services`) + "Write Me" button (links to `#get-in-touch`). Works and About do not have dedicated pages yet — the nav items currently point to same-page sections; the About and Works sections will be created later today/tomorrow.
- **375:** Logo left, menu button right. Menu opens as a full-width dropdown panel below the nav bar, blurring content beneath. Long logo name: font shrinks, can wrap to two lines.
- **768:** Same as 375 (same dropdown, same logo shrink/wrap rule).
- **1024:** Nav items in a line, left-aligned.
- **1440:** Same as 1024.

### 2. Hero / First screen — id: `hero`
**Content:** Headline "Design built on how people choose" + positioning paragraph + "View Cases" button + photo with persistent gradient card behind it.
- **375:** Title → subtitle → CTA button (full width, matching text block) → photo below. Gradient card persists behind photo. Title font shrinks as needed so full text is always visible — no truncation, no line cap.
- **768:** Text block, then photo under text, then CTA at its own natural width (not stretched). Gradient card repositioned behind photo, proportions kept, must not crowd text.
- **1024:** Text left / photo right. Text column narrower than 1440; gap between columns scales down proportionally from 1440's value.
- **1440:** Text left / photo right, 153px gap between them. Gradient card persists behind photo.

### 3. About me (teaser) — id: `about`
**Content:** Heading "About me" + description + photo.

Description text:
> A well-organized UI/UX designer, I structure information so it's clear and easy to use. Simplicity and convenience guide my design choices, along with inspiration from nature's brightness.
>
> When something's unclear, let's figure it out together — your input is just as welcome as mine.
>
> Empathy matters most in my work.
>
> By education, I'm a teacher, economist and designer; newer to design, but I bring that analytical, people-first attitude to every project.

**Composition:** three columns at 1024/1440 — title left, description in the middle, photo right. Stacked at 375/768 — title, then description, then photo.
- **375:** Stacked: title, below it description, below that photo. Full screen width.
- **768:** Same stacked order as 375.
- **1024:** Three columns: title / description / photo.
- **1440:** Same three-column layout as 1024.

### 4. Works — id: `works`
**Content:** Section heading "Works" + 3 WorkCards (number, project name, picture, description/role/achieved).
- **375:** Cards stacked one under another. Each card's text block is 274px wide. (Pagination chevron deferred — not needed now.)
- **768:** Same as 375 (stacked).
- **1024:** Three cards in a row, fixed card size.
- **1440:** Three cards in a row, same fixed size as 1024 — extra width becomes margin/whitespace around the row.

### 5. Services (teaser) — id: `services`
**Content:** Heading "Services" + introduction description (middle column) + list of services (right column, on the main page background — no separate card background).

Introduction description (middle column), with **research** and **meet your goals and your clients' needs** bolded in `accent` (same treatment as the About section's description):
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

### 6. Contact form — id: `get-in-touch`
**Content:** Heading "Get in Touch" + subheading "Tell me about the project" + email/name/message fields + submit button ("Write Me"). Additional lines (e.g. a response-time line) will be added later these days.
- **375:** One column; fields and button span full screen width.
- **768:** One column; form width limited (exact value TBD).
- **1024:** Title + form in one column. Fields restricted to a % of content area (TBD). Form centered within the same max-width container used elsewhere on the page.
- **1440:** Same as 1024.

### 7. Footer — id: `footer`
**Content:** "Let's Connect" heading + email + LinkedIn/Behance/Resume links.
- **375:** Title, then contact links, stacked one under another. Each item full text (no icons), single line, no wrap. Whole footer block centered as one unit; items keep stacked layout.
- **768:** Title + contact in one column; links underneath in a row. Footer centered as one unit.
- **1024:** Same as 768.
- **1440:** Same as 768/1024.

**General rules (whole page):** breakpoints scale smoothly between 375/768/1024/1440, snapping to the nearest defined one off-grid. Side margins / inter-section padding: TBD. Nav stretches full width with side margins. Max-width-container-vs-full-width for other sections: TBD, except Works cards (fixed-size at 1024/1440) and the Contact form (centered in the shared max-width container).

## Part 2 — System mapping (Plan + CLAUDE.md + Storybook)

*(left as-is for now — to revisit later)*

| # | Section | System components used | What's missing / not covered by the system |
|---|---|---|---|
| 1 | Header / Navigation | [Navigation.tsx](../src/components/Navigation.tsx), [Button.tsx](../src/components/Button.tsx) (`secondary`), plain `<Link>` for logo (bespoke, not a system component) | Navigation component has no "shrink/wrap long logo name" behavior — that's Header's own job, and Header currently uses only fixed `text-lead`/`sm:text-heading`/`lg:text-display` steps, not a shrink-to-fit rule. |
| 2 | Hero | [Button.tsx](../src/components/Button.tsx) (`secondary`), raw `<Image>`/`<h1>`/`<p>` (page layout, fine per CLAUDE) | No fluid-typography mechanism exists in the token system (`@theme` only defines discrete `text-heading`/`text-display` steps) to satisfy "title shrinks so full text is always visible, no truncation" at 375. The 1024 "gap scales down proportionally" also has no concrete token/value. |
| 3 | About me | [src/components/sections/About.tsx](../src/components/sections/About.tsx) — 3-column grid at `lg`+ (title / description / photo), stacked below `lg`; raw `<Image>`/`<h2>`/`<p>` (page layout, fine per CLAUDE) | Photo needed a new `aspect-figure` (3:4) token — the existing aspect tokens didn't fit the tall portrait crop; added to `@theme` and documented in CLAUDE.md. Column widths/gaps are an equal `grid-cols-3` split (exact widths still TBD per the General rules note below). |
| 4 | Works | [WorkCard.tsx](../src/components/WorkCard.tsx) × 3 | The lesson‑7 spec's "274px" text-block width is an arbitrary pixel value — CLAUDE.md prohibits bracket/arbitrary values and this doesn't match any spacing or max-width token. |
| 5 | Services | [src/components/sections/Services.tsx](../src/components/sections/Services.tsx) — 3-column grid at `lg`+ (title / description / service list), stacked below `lg`; raw `<h2>`/`<p>` (page layout, fine per CLAUDE); new `font-marck` token reusing the existing `text-heading` size step for the service subtitles | Column widths/gaps are an equal `grid-cols-3` split (exact widths still TBD per the General rules note below). The service list column no longer has its own background — it sits on the main page background. |
| 6 | Contact form | [FormField.tsx](../src/components/FormField.tsx) × 3, [Button.tsx](../src/components/Button.tsx) (`main`, submit) | Matches the system well. Missing lines (e.g. response-time line) to be added later. |
| 7 | Footer | Plain `<a>` tags (page layout, fine per CLAUDE) | Resume link is `href="#"` (placeholder); LinkedIn/Behance point to generic domains, not real profile URLs. |

## Comments

**Missing ids / missing or ambiguous behavior**
- About me / Services: the 375→768 "stacked" and 1024→1440 "three columns" breakpoints are now defined, but exact column widths/gaps and the 768↔1024 transition point are not specified.
- Contact form: form width at 768 ("TBD") and field-width percentage at 1024 ("TBD") are explicitly unresolved.
- General rules: side margins, inter-section padding, and max-width-vs-full-width for most sections are explicitly "TBD."

**Links to pages/sections not yet in the project**
- Nav → `#about` and `#services`: these sections will be created later today/tomorrow; not yet in the DOM.
- Works and About do not have dedicated pages yet — Home currently (and for now) uses in-page teaser sections for About and Services, linked from the nav as anchors; the full dedicated pages come later.
- Each WorkCard's `href="#"`: doesn't yet link to an actual case-study page.
- Footer "Resume" → `href="#"`: no resume file/page yet.
- Footer LinkedIn/Behance: placeholder domains, not the user's real profile links.

**Resolved / updated since first draft**
- The Plan is updated (see [Portfolio Site — Draft Plan.md](../Portfolio%20Site%20—%20Draft%20Plan.md)) to restore About and Services as Home sections: they come back as **teasers with short information**; full dedicated About/Services pages will be built separately later.
- The WorkCard "show more" link/button requirement is dropped for now — no separate show-more control inside the card.
- The Contact form's missing lines (e.g. response-time line) are a known pending task, to be added in the coming days — not treated as a contradiction.
