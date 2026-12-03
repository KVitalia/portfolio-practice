# Layout — common for all pages

*Source: lesson 7 solutions (texts + responsive spec), reconciled with [Portfolio Site — Draft Plan.md](../Portfolio%20Site%20—%20Draft%20Plan.md) and [CLAUDE.md](../CLAUDE.md). Rendered in [src/app/layout.tsx](../src/app/layout.tsx) so they appear on every page; in-page anchors are written from `/` (e.g. `/#about`) so they resolve correctly from any page.*

Texts are reproduced unchanged from the lesson‑7 solutions.

### 1. Header / Navigation — id: `nav`
**Content:** Logo wordmark "VITALIA KUMESKA" (links to the top of the page) + nav items Works/About/Services/Contacts (in-page anchors `/#works` / `/#about` / `/#services` / `/#get-in-touch`). No separate CTA button — Contacts is a nav item like the others. Works and About do not have dedicated pages yet — the nav items currently point to same-page sections; the About and Works sections will be created later today/tomorrow.
- **375:** Logo left, menu button right. Menu opens as a dropdown panel spanning the full width of the screen, below the nav bar, blurring content beneath; page scroll locks while the menu is open. Long logo name: font shrinks, can wrap to two lines.
- **768:** Same as 1024/1440 — nav items in a line, no hamburger. (The hamburger/full-width-dropdown behavior from 375 only applies below 768, per the Navigation component's `md:` breakpoint in [CLAUDE.md](../CLAUDE.md).)
- **1024:** Nav items in a line, left-aligned.
- **1440:** Same as 1024.

### 2. Footer — id: `footer`
**Content:** "Let's Connect" heading + email + LinkedIn/Behance/Resume links.
- **375:** Title, then contact links, stacked one under another. Each item full text (no icons), single line, no wrap. Whole footer block centered as one unit; items keep stacked layout.
- **768:** Title + contact in one column; links underneath in a row. Footer centered as one unit.
- **1024:** Same as 768.
- **1440:** Same as 768/1024.

## System mapping (Plan + CLAUDE.md + Storybook)

| # | Section | System components used | What's missing / not covered by the system |
|---|---|---|---|
| 1 | Header / Navigation | [Navigation.tsx](../src/components/Navigation.tsx), [Button.tsx](../src/components/Button.tsx) (`secondary`), plain `<Link>` for logo (bespoke, not a system component) | Navigation component has no "shrink/wrap long logo name" behavior — that's Header's own job, and Header currently uses only fixed `text-lead`/`sm:text-heading`/`lg:text-display` steps, not a shrink-to-fit rule. |
| 2 | Footer | Plain `<a>` tags (page layout, fine per CLAUDE) | Resume link is `href="#"` (placeholder); LinkedIn/Behance point to generic domains, not real profile URLs. |

## Comments

**Links to pages/sections not yet in the project**
- Nav → `/#about` and `/#services`: these sections will be created later today/tomorrow; not yet in the DOM.
- Footer "Resume" → `href="#"`: no resume file/page yet.
- Footer LinkedIn/Behance: placeholder domains, not the user's real profile links.
