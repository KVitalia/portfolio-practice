# Contacts — page description

*Address: `/contact`. Header and footer — common to every page, see [docs/layout.md](layout.md); they render in [src/app/layout.tsx](../src/app/layout.tsx) and are not repeated here.*

## Part 1 — Section-by-section description

### 1. Header — id: `contact-intro`

**Content:** centered page title "Contacts" (`text-heading`/32px below `md`, `text-display`/56px from `md` up — matching the page-title size step used on every page, including the homepage Hero).
- **375:** Title centered, full width, at `text-heading`.
- **768, 1024, 1440:** Same, title steps up to `text-display`.

### 2. Channels — id: `contact-channels`

**Content:** three columns — subtitle "Tell me about the project or just write" (left); email `vital24@gmail.com` as a `mailto:` link with a copy-email icon button beside it, bold `text-lead` (middle), plus LinkedIn/Behance links below it (same placeholder treatment as the footer, see [docs/layout.md](layout.md)); "I will respond within one business day" on a `bg-surface` panel with padding, `text-lead` (right).

**Composition:** three columns at `lg`+ (1024/1440) — subtitle / email+links / response-time panel. Stacks at 375/768 in source order.
- **375:** Stacked: subtitle, then email+links, then response-time panel.
- **768:** Same stacked order as 375.
- **1024:** Three columns in a row.
- **1440:** Same three-column layout as 1024.

### 3. Form — id: `contact-form`

**Content:** heading "Or I may suggest you write down here" (`text-lead`, centered), then the homepage contact form ([Contacts.tsx](../src/components/sections/Contacts.tsx)) reused unchanged below it. The form component itself carries no section id — the page assigns it: `contact` on the homepage, `contact-form` here. Inside the form, the "Get in Touch" heading is `text-heading` (32px) — one step below the page's own title, so the page title stays the largest heading on the page.
- **375, 768, 1024, 1440:** single column — heading, then form.

## Part 2 — System mapping (Plan + CLAUDE.md + Storybook)

| # | Section | System components used | What's missing / not covered by the system |
|---|---|---|---|
| 1 | Header | raw `<h1>` (page layout, fine per CLAUDE) | None. |
| 2 | Channels | raw `<p>`/`<a>`/`<button>` + inline copy-icon SVG (page layout, fine per CLAUDE); `bg-surface` panel for the response-time line (second live usage of the `surface` token, after [docs/about.md](about.md)'s Facts panel) | Copy button has no system `Button`/icon component to reuse — it's a small bespoke icon button, acceptable as page layout. |
| 3 | Form | [Contacts.tsx](../src/components/sections/Contacts.tsx) reused unchanged in behavior (only gained an optional `id` prop so the page, not the component, owns the section id), raw `<h2>` for the wrapping heading | Matches the system well — the form's content and behavior are untouched, per the Contacts page spec. |

## Comments

**Links to pages/sections not yet in the project**
- Channels: LinkedIn/Behance are placeholder links, matching the footer's existing placeholder treatment.

**Resolved since the About page was added**
- [AboutCta.tsx](../src/components/sections/AboutCta.tsx)'s "Write me" button now links to `/contact` instead of `/#get-in-touch`. The homepage contact-form section id was also renamed from `get-in-touch` to `contact` as part of this page's build, so the Hero "Write Me" button points to `/#contact`. The header nav Contacts item points straight to `/contact` (a dedicated page, not a same-page anchor) — see [docs/layout.md](layout.md).
