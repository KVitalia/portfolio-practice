# Layout — common for all pages

*Source: lesson 7 solutions (texts + responsive spec), reconciled with [Portfolio Site — Draft Plan.md](../Portfolio%20Site%20—%20Draft%20Plan.md) and [CLAUDE.md](../CLAUDE.md). Rendered in [src/app/layout.tsx](../src/app/layout.tsx) so they appear on every page; in-page anchors are written from `/` (e.g. `/#about`) so they resolve correctly from any page.*

Texts are reproduced unchanged from the lesson‑7 solutions.

### 1. Header / Navigation — id: `nav`
**Content:** Logo wordmark "VITALIA KUMESKA" (links to the top of the page) + nav items Home (`/`), Works (`/#works`, same-page anchor), About me (`/about`, dedicated page), Services (`/#services`, same-page anchor), Contacts (`/contact`, dedicated page). No separate CTA button — Contacts is a nav item like the others. The current page is detected via `usePathname` inside the Navigation component itself (not a prop): `aria-current="page"` and the active (`accent`-underlined) style go only to the item whose `href` has no `#` fragment and matches the pathname exactly, so Works/Services (same-page anchors) are never marked current, only Home/About me/Contacts when their page is active.
- **375:** Logo left, menu button right. Menu opens as a dropdown panel spanning the full width of the screen, below the nav bar, blurring content beneath; page scroll locks while the menu is open. Long logo name: font shrinks, can wrap to two lines. The menu button and each open-menu item have a ≥44×44px tap target (padding only — the icon itself stays the same size). The toggle follows the W3C APG disclosure pattern: accessible name "Menu", `aria-expanded`/`aria-controls`, no `role="menu"`/`role="menuitem"`; Escape closes it and returns focus to the button; it also closes on picking any item (including the current page's) and whenever the pathname changes. While open, Tab loops between the toggle button and the menu's links (page content underneath the overlay is skipped), since the overlay sits on top of that content rather than pushing it down.
- **768:** Same as 375 — menu button, no inline item row. (The row only replaces the toggle button from `lg`, 1024px, up — see the Navigation component's `lg:` breakpoint in [CLAUDE.md](../CLAUDE.md).)
- **1024:** Nav items in a line, left-aligned, no menu button.
- **1440:** Same as 1024.

### 2. Footer — id: `footer`
**Content:** a 1px `line`-colored divider (spans the full content container, `max-w-page`), then three groups mirroring the header: logo wordmark "VITALIA KUMESKA" (same font/color as the header logo, fixed at 32px bold — not the header's responsive size steps), email (`vital24@gmail.com`) + LinkedIn/Behance/Resume links, and the same nav items as the header (Home `/`, Works `/#works`, About me `/about`, Services `/#services`, Contacts `/contact`) as plain links — no active-page highlighting or disclosure/toggle behavior here, unlike the header's Navigation component. Each footer link has a tap target at least 24px tall.
- **375:** Fully stacked, every item its own line: logo, email, LinkedIn, Behance, Resume, then Home, Works, About me, Services, Contacts. Whole footer block centered as one unit.
- **768:** Logo / (email + social links in one row) / nav items row, stacked top to bottom. Footer centered as one unit.
- **1024:** Same as 768.
- **1440 (`xl`, 1280px up):** One row — logo left, email + social links, nav items — spread across the content container width.

## System mapping (Plan + CLAUDE.md + Storybook)

| # | Section | System components used | What's missing / not covered by the system |
|---|---|---|---|
| 1 | Header / Navigation | [Navigation.tsx](../src/components/Navigation.tsx), [Button.tsx](../src/components/Button.tsx) (`secondary`), plain `<Link>` for logo (bespoke, not a system component) | Navigation component has no "shrink/wrap long logo name" behavior — that's Header's own job, and Header currently uses only fixed `text-heading`/`xl:text-display` steps (matching the footer logo's size through mobile and tablet, stepping up only at `xl`), not a shrink-to-fit rule. |
| 2 | Footer | `next/link` for the logo and all five nav items, plain `<a>` for mailto/social (page layout, fine per CLAUDE) | Resume link is `href="#"` (placeholder); LinkedIn/Behance point to generic domains, not real profile URLs. Footer's nav items are a plain duplicate list, not a reuse of the Navigation component (Navigation's disclosure/collapse behavior doesn't apply here). |

## Comments

**Links to pages/sections not yet in the project**
- All nav items now resolve: `/`, `/#works`, `/about`, `/#services`, `/contact` are all live routes/sections.
- Footer "Resume" → `href="#"`: no resume file/page yet.
- Footer LinkedIn/Behance: placeholder domains, not the user's real profile links.
