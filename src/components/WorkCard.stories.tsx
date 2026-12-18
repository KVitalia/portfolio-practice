import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { WorkCard } from "./WorkCard";
import cover from "@/assets/work-card-cover.png";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
WorkCard is a clickable case card. Number, title, cover picture, and summary are all visible at once; role, year, and tags are shown too when given (e.g. on the \`/work\` list, which reads them from the CMS). On hover or keyboard focus, the whole card scales up slightly, as if it were lifting toward the viewer. It's capped at \`max-w-card\` (400px) — it won't stretch full-width, so several fit side by side in a row (place them in a \`flex flex-wrap\` or \`grid\` container with a \`gap-*\` token).

**Parameters**

| Prop | Values | Default |
| --- | --- | --- |
| \`number\` | text, e.g. "01" | — |
| \`title\` | text | — |
| \`summary\` | text | — |
| \`image\` | imported picture (from \`src/assets\`), or a \`/public\` path string for CMS-managed covers | — |
| \`imageAlt\` | alt text for the picture | — |
| \`role\` | text, e.g. "UX/UI designer" — optional, shown with \`year\` | — |
| \`year\` | number or text — optional, shown with \`role\` | — |
| \`tags\` | list of short text labels — optional | — |
| \`focalPoint\` | \`center\` \| \`top\` \| \`bottom\` \| \`left\` \| \`right\` \| \`top-left\` \| \`top-right\` \| \`bottom-left\` \| \`bottom-right\` — where the crop is anchored when the picture doesn't match \`aspect-cover\` | \`center\` |
| \`href\` | destination of the card | — |

**States**

- Default — all content visible: number/title at \`text-lead\`, cover picture (\`aspect-cover\`), role/year and tags (when given) and summary in \`ink-muted\`. Card border is \`line\`.
- Hover — the whole card scales up slightly (\`scale-105\`), as if lifting toward the viewer. Border stays \`line\`.
- Focus (keyboard) — the same scale-up, plus a 2px \`ink\` outline around the whole card (contrast well above 3:1 against \`canvas\` and \`surface\`).
- Active (click/tap, mouse down) — scales down to \`95%\` (\`active:scale-95\`), distinct from both the resting and hover sizes, for brief press feedback.
- All state transitions (hover, focus, active) animate over \`200ms\` (\`transition-transform duration-200\`) — short enough to read as immediate, long enough not to feel like a sudden jump.

**Tokens used:** \`line\`, \`ink-muted\`, \`ink\`, \`surface\`, \`rounded-card\`, \`aspect-cover\`, \`text-lead\`, \`text-body\`, \`max-w-card\`.

**Keeping a row of cards aligned:** \`title\` is set at \`text-lead\` (not the larger \`text-heading\`) specifically so longer titles — e.g. "APP for Students" — still fit on one line beside the number at the card's 400px width. A title that wraps to two lines makes that card taller than its neighbors in the same grid row. If a title in your content (including Dutch/Spanish/Ukrainian translations) is long enough to wrap even at \`text-lead\`, consider shortening it rather than sizing the text down further.

**When to use:** for a case/project in a list, where the whole card is clickable and the full summary should be visible without requiring a hover to reveal it.

**How to include in code:**

\`\`\`tsx
import { WorkCard } from "@/components/WorkCard";
import cover from "@/assets/some-cover.png";

<WorkCard
  href="/work/some-case"
  number="01"
  title="Case title"
  summary="One short sentence about the case."
  image={cover}
  imageAlt="Cover picture of the case"
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    number: { control: "text" },
    title: { control: "text" },
    summary: { control: "text" },
    role: { control: "text" },
    year: { control: "text" },
    focalPoint: {
      control: "select",
      options: [
        "center",
        "top",
        "bottom",
        "left",
        "right",
        "top-left",
        "top-right",
        "bottom-left",
        "bottom-right",
      ],
    },
    href: { control: "text" },
  },
  args: {
    number: "01",
    title: "NAME",
    summary: "Website redesign for a small business to simplify the booking journey.",
    image: cover,
    imageAlt: "Cover picture of the case",
    role: "UX/UI designer",
    year: 2025,
    tags: ["Web", "E-commerce"],
    focalPoint: "center",
    href: "#",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
