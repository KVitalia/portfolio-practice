# Portfolio Site — Draft Plan

Nov 15, 2026

## 1. Positioning (one sentence)

I research how customers choose a small business, then structure the website's content and flow around that decision, so owners convert more visitors into customers — bookings, foot traffic, or online enquiries alike.

**Hero headline:** UX/UI design for small businesses and startup owners.

**Description:** I research how people decide to choose a small business, then structure the site around that decision, so owners turn more visitors into real clients.

**Note (2026-12-06):** headline and description corrected to match the built Hero copy (see [docs/homepage.md](docs/homepage.md) §1) — the original draft wording ("Design built on how people choose." / "...convert more visitors into customers — bookings, foot traffic, or online enquiries alike.") was never implemented.

**Site name:** Vitalia Kumeska — use in the About page, footer, and contact details.

**Voice:** Professional but conversational — clear enough for a customer to follow, without heavy design jargon.

## 2. Pages

*(Updated 2026-12-06 — added Address/Status columns and corrected Home/Contact content to match what's built; see the change list in the note below the table.)*

| Page | Address | Status | Purpose | What (page content) |
| --- | --- | --- | --- | --- |
| Home | `/` | **Built** — [docs/homepage.md](docs/homepage.md) | First impression: states the positioning, previews the strongest work, and moves visitors toward Works, Services, or Contact. | Hero (headline + positioning + "Write Me" CTA, no separate intro paragraph); About-me teaser (with a "More about me" link to `/about`); Works preview cards (3 projects); Services teaser; a full contact form. |
| About | `/about` | **Built** — [docs/about.md](docs/about.md) | Who you are, your background and current experience level, framed honestly as someone newer to design rather than padded out. | Introduction (title, bio, photo), Experience (background + tools/skills + LinkedIn/Behance links), Interesting facts about you, and a call to action linking to `/contact`. |
| Contact | `/contact` | **Built** — [docs/contact.md](docs/contact.md) | A low-friction way for someone to start a conversation about a project. | Page title "Contacts"; a Channels section (email with copy button, LinkedIn/Behance links, and a response-time line — no timezone shown, since availability is discussed per project); the same contact form used on Home. |
| Works (case studies) | — | **Later** | The actual proof — one page per project, showing the problem, the flow/decision structure designed, and the result. | One case study per project: the context/problem, your role, the research that shaped the decision, the flow or dashboard you designed, the outcome, and supporting visuals. |
| Services (optional) | — | **Later** (a short teaser already exists on Home — see §3, block 5) | What you actually offer and how working together looks, so a prospective client knows what they'd be hiring you for. | Landing page design, full website design, UX flow design, and ongoing partnership — no pricing shown; invites a conversation to scope the project. |

**Languages:** the site should support English, Dutch, Spanish, and Ukrainian — every page's copy and layout should allow for this.

## 3. Home page blocks, in order

*(Updated Nov 29, 2026 — amended after week 4 build; see note on each changed block.)*

1. **Hero** — a bold, large headline stating what you do (not just a job title), paired with the one-sentence positioning underneath, in a single combined block (no separate intro paragraph — see note below). Optionally, one or two key words in the headline carry a hover note explaining what you mean by them (the Chaachie Designs touch) — this needs you to pick which words and what the note says.

   **Note:** originally planned as two blocks (headline+positioning, then a separate intro paragraph — see old block 2 below). Built as one merged block; plan updated to match. *(2026-12-06: headline text itself also corrected to match what's built — "UX/UI design for small businesses and startup owners" — see §1.)*
2. ~~Short intro paragraph~~ — *removed.* Was planned as a few sentences, Matt Fredette-style, stating the throughline in your work. Folded into the Hero block above instead of standing alone.
3. **About me (teaser)** — a short on-page teaser using the About text from lesson 7, not the full About-page content. Heading reads "About me". Three columns at 1024/1440 (title / description / photo); stacked (title, then description, then photo) at 375/768. Below the description, a "More about me" link to `/about`, the dedicated About page — now built, see [docs/about.md](docs/about.md).

   **Note:** *(2026-11-30)* restored to Home — see note on block 5 below. *(2026-12-01: renamed heading to "About me" and specified the 3-column/stacked composition.)* *(2026-12-06: the dedicated About page is now built at `/about`, no longer "planned for later" — the teaser links to it via "More about me".)*
4. **Featured work** — preview cards for your 3–4 projects, each with a one-line hook of what was solved, linking to its full case study.

   **Status:** cards and layout are built, but titles are placeholders and links point nowhere yet — blocked on the Works page case studies being written (weeks 5–6).
5. **Services (teaser)** — a short on-page teaser using the Services text from lesson 7, not the full Services-page content. Text split into an introduction description (middle column) and a "What I can do for you" markdown list of 3 items — websites, landing pages, mobile apps (right column, on a background different from the page background; background image to follow). Three columns at 1024/1440 (title / description / markdown list); stacked (title, then description, then markdown list) at 375/768. A dedicated Services page with the fuller content (the 4 named offerings) is still planned separately for later.

   **Note:** *(2026-11-30)* restored to Home. Previously removed on the assumption About/Services would only exist as standalone pages; lesson 7's solutions reintroduced both as short Home teasers, so the plan is updated to match — the standalone pages come later, in addition to these teasers. *(2026-12-01: split the teaser text into intro + markdown list and specified the 3-column/stacked composition.)*
6. **Contact / CTA** — a full contact form (email, name, message fields), plus a visible response-time line stating how quickly you reply to a form submission or direct email — separate from project availability, which is still discussed per project rather than listed. The Header's nav includes a "Contacts" item linking to this section (no separate CTA button); the Hero's secondary button also links here, labeled "Write Me." Below the form, a link to the dedicated Contacts page (`/contact`) for other ways of communication — see [docs/contact.md](docs/contact.md).

   **Note:** originally planned as just a short closing line + contact method; updated to match the built form. Response-time line is a new addition, not in the original draft. *(2026-11-30: response-time line still not built — to be added in the coming days.)* *(2026-12-03: Header's "Write Me" CTA button replaced with a "Contacts" nav item; Hero's "View Cases" button retargeted to the contact form and relabeled "Write Me.")* *(2026-12-06: response-time line is now built ("I respond within one business day"); the dedicated Contacts page at `/contact` is also now built, and the homepage form links to it.)*

## 4. Open questions

Things I don't have the answer to, needed before writing real copy or laying out the pages:

1. For each case study, what can you actually say about process and outcome — e.g. what the research consisted of, what changed between early and final versions, any result you observed (even qualitative, like "client said X") since there's likely no hard traffic/conversion data yet?

   **Answer:** Leave for later, once work starts on the Works page.
2. Should the pastry studio site be shown as a case study even though it's your own business and still in progress — or kept off the portfolio for now?

   **Answer:** Still in progress — leave this decision for later.
3. Which word(s) in the hero headline (if any) should get the hover-note treatment, and what should the note say?

   **Answer:** Leave the hover-note idea for a later design stage; not yet decided whether to implement it.
4. Do you have a preferred color palette or typography direction, beyond the three references, or should that be proposed based on them?

   **Answer:** Will be chosen at a later design stage — come back to this question then.
5. Do you already have a domain, or is that still to be decided?

   **Answer:** No domain yet — still to be decided.
