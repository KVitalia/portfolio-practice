import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";
import { Navigation } from "./Navigation";

const items = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/#works" },
  { label: "About me", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contacts", href: "/contact" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    nextjs: {
      appDirectory: true,
    },
    docs: {
      description: {
        component: `
Navigation is the site menu. It aligns to the right of its container, leaving room for a logo/wordmark on the left. On a wide screen (\`lg\` and up, 1024px) it shows as a plain horizontal row of links. Below that it collapses into a disclosure toggle button, also right-aligned; the opened menu floats above the page content (it doesn't push the page down), spans the full width of its nearest positioned ancestor (see \`className\` below), and locks page scroll while open. It closes on Escape (returning focus to the toggle button), on selecting an item, when the pathname changes, or by toggling the button again. Use Storybook's Viewport toolbar to check the narrow-screen behavior.

**Parameters**

| Prop | Values | Default |
| --- | --- | --- |
| \`items\` | \`{ label, href }[]\` | — |
| \`className\` | extra classes for the root \`<nav>\` — pass \`flex-1\` (or similar) when it sits beside other flex siblings (a logo, a button) so it actually grows to fill the row. The \`<nav>\` itself has no \`position\`, so the opened mobile menu spans the width of the nearest positioned ancestor — wrap Navigation in a \`relative\`, full-width container (e.g. the page header) so the menu reaches both screen edges | — |

There is no \`activeHref\` prop — the current page is read from \`usePathname\` (from \`next/navigation\`) directly. An item is "active" only when its \`href\` has no \`#\` fragment and matches the pathname exactly, so page links (\`/\`, \`/about\`, \`/contact\`) can be marked current while same-page section anchors (\`/#works\`, \`/#services\`) never are. In Storybook, set the mocked pathname via \`parameters.nextjs.navigation.pathname\` on a story (requires \`parameters.nextjs.appDirectory: true\`, set once here on the component's \`meta\`).

**States**

- Default — \`ink-muted\` text.
- Hover — darkens to \`ink\`.
- Focus (keyboard) — a 2px \`ink\` outline, offset from the item (well above the 3:1 rule for non-text elements against \`canvas\`).
- Active item — the item whose \`href\` matches the current pathname; gets \`aria-current="page"\` plus \`accent\` text with an underline (\`accent\` text holds ~4.6:1 against \`canvas\`, passing the 4.5:1 rule for regular text).

**Narrow screen (below \`lg\`, 1024px)**

The item row is replaced by a disclosure toggle button (W3C APG disclosure pattern: accessible name "Menu", \`aria-expanded\`/\`aria-controls\`, no \`role="menu"\`/\`role="menuitem"\`). Opening it reveals the menu as a panel spanning the full width of the nearest positioned ancestor, anchored right below the toggle button's row — it floats over the page on a solid \`surface\` background (unlike the inline bar, which matches \`canvas\` since it doesn't overlap anything). The rest of the page dims and blurs behind it, and page scroll locks while the menu is open. The closed menu stays in the DOM (so \`aria-controls\` always resolves to a real element) but is hidden via the \`hidden\` utility class, which also removes its items from the Tab order; it reopens as a \`flex\` column. It closes on Escape (focus returns to the toggle button), by picking any item (including the current page's), when the pathname changes, by the toggle button again, or by clicking the dimmed backdrop. The toggle button and each item in the open menu have a tap target of at least 44×44px, sized via padding steps (\`p-3\`/\`px-6 py-3\`) rather than by enlarging the icon.

**Tokens used:** \`canvas\` (the inline bar, matches the page background), \`surface\` (the floating mobile-menu panel, needs to stand out from the page behind it), \`line\` (mobile-menu panel border, decorative only), \`ink\` (also the dimmed/blurred backdrop, at low opacity), \`ink-muted\`, \`accent\`, \`text-body\`, \`font-sans\`.

**When to use:** for the site's primary menu, once per page (header). Not for in-page jump links or breadcrumbs.

**How to include in code:**

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

const items = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/#works" },
  { label: "About me", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contacts", href: "/contact" },
];

<Navigation items={items} />

// Beside a logo and a button in a header row, pass className="flex-1" so
// Navigation grows to fill the space between them:
<header className="flex items-center gap-4">
  <Logo />
  <Navigation items={items} className="flex-1" />
  <Button>Contact</Button>
</header>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    items: { control: false },
  },
  args: {
    items,
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ActiveOnHome: Story = {
  name: "Active item — /",
  parameters: {
    nextjs: {
      navigation: { pathname: "/" },
    },
  },
};

export const ActiveOnAbout: Story = {
  name: "Active item — /about",
  parameters: {
    nextjs: {
      navigation: { pathname: "/about" },
    },
  },
};

export const ActiveOnContact: Story = {
  name: "Active item — /contact",
  parameters: {
    nextjs: {
      navigation: { pathname: "/contact" },
    },
  },
};

export const MobileMenuClosed: Story = {
  name: "Mobile menu — closed",
  parameters: {
    nextjs: {
      navigation: { pathname: "/" },
    },
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};

export const MobileMenuOpen: Story = {
  name: "Mobile menu — open",
  parameters: {
    nextjs: {
      navigation: { pathname: "/" },
    },
    viewport: {
      defaultViewport: "mobile1",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = await canvas.findByRole("button", { name: "Menu" });
    await userEvent.click(button);
  },
};
