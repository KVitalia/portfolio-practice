# Homepage — page description

*Source: lesson 7 solutions (texts + responsive spec), reconciled with [Portfolio Site — Draft Plan.md](../Portfolio%20Site%20—%20Draft%20Plan.md) and [CLAUDE.md](../CLAUDE.md). Last updated 2026-11-30. Lesson‑7 solutions take precedence over the Plan where the two disagree.*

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

### 3. About (teaser) — id: `about`
**Content:** "A well-organized UI/UX designer, I structure information so it's clear and easy to use. Simplicity and convenience guide my design choices, along with inspiration from nature's brightness. When something's unclear, let's figure it out together — your input is just as welcome as mine. Empathy matters most in my work. By education, I'm a teacher-economist and designer — newer to design, and I bring that analytical, people-first background to every project."
- **375:** Text on full screen width.
- **768:** Like 375, but the text width is limited.
- **1024:** Like 768.
- **1440:** Like 768.

### 4. Works / Cases — id: `works`
**Content:** Section heading "Cases" + 3 WorkCards (number, project name, picture, description/role/achieved).
- **375:** Cards stacked one under another. Each card's text block is 274px wide. (Pagination chevron deferred — not needed now.)
- **768:** Same as 375 (stacked).
- **1024:** Three cards in a row, fixed card size.
- **1440:** Three cards in a row, same fixed size as 1024 — extra width becomes margin/whitespace around the row.

### 5. Services (teaser) — id: `services`
**Content:** "I design UI/UX for websites and mobile apps. My process starts with research into your business and competitors, and into how your users behave — so I understand what will actually meet your goals and your clients' needs. From there, I structure everything into clear flows, then bring it to life through drafts and mockups that become the finished website. For apps, I design the full user journey — from onboarding and account setup to the experience each type of user needs." Content is provisional — additional elements will be added later.
- **375 / 768 / 1024 / 1440:** not specified yet.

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

**General rules (whole page):** breakpoints scale smoothly between 375/768/1024/1440, snapping to the nearest defined one off-grid. Side margins / inter-section padding: TBD. Nav stretches full width with side margins. Max-width-container-vs-full-width for other sections: TBD, except Cases cards (fixed-size at 1024/1440) and the Contact form (centered in the shared max-width container).

## Part 2 — System mapping (Plan + CLAUDE.md + Storybook)

*(left as-is for now — to revisit later)*

| # | Section | System components used | What's missing / not covered by the system |
|---|---|---|---|
| 1 | Header / Navigation | [Navigation.tsx](../src/components/Navigation.tsx), [Button.tsx](../src/components/Button.tsx) (`secondary`), plain `<Link>` for logo (bespoke, not a system component) | Navigation component has no "shrink/wrap long logo name" behavior — that's Header's own job, and Header currently uses only fixed `text-lead`/`sm:text-heading`/`lg:text-display` steps, not a shrink-to-fit rule. |
| 2 | Hero | [Button.tsx](../src/components/Button.tsx) (`secondary`), raw `<Image>`/`<h1>`/`<p>` (page layout, fine per CLAUDE) | No fluid-typography mechanism exists in the token system (`@theme` only defines discrete `text-heading`/`text-display` steps) to satisfy "title shrinks so full text is always visible, no truncation" at 375. The 1024 "gap scales down proportionally" also has no concrete token/value. |
| 3 | About | None dedicated — would reuse plain text tokens (`text-body`/`text-lead`); no "profile" component exists | No visual/photo is mentioned in the lesson‑7 text, but the Plan's About *page* spec calls for a photo. Unclear whether this Home teaser needs an image at all. |
| 4 | Works / Cases | [WorkCard.tsx](../src/components/WorkCard.tsx) × 3 | The lesson‑7 spec's "274px" text-block width is an arbitrary pixel value — CLAUDE.md prohibits bracket/arbitrary values and this doesn't match any spacing or max-width token. |
| 5 | Services | None dedicated — plain text tokens only | Lesson‑7 text is one flowing paragraph; the Plan's Services *page* spec frames the offering as 4 discrete items (landing page, full website, UX flow, ongoing partnership). No component exists for either shape. |
| 6 | Contact form | [FormField.tsx](../src/components/FormField.tsx) × 3, [Button.tsx](../src/components/Button.tsx) (`main`, submit) | Matches the system well. Missing lines (e.g. response-time line) to be added later. |
| 7 | Footer | Plain `<a>` tags (page layout, fine per CLAUDE) | Resume link is `href="#"` (placeholder); LinkedIn/Behance point to generic domains, not real profile URLs. |

## Comments

**Missing ids / missing or ambiguous behavior**
- Services: no behavior defined at any of the four widths yet (content is provisional, "additional elements" still to come).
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
