import { config, fields, collection } from "@keystatic/core";

// Live site: always GitHub mode, so cases can be edited directly on the deployed site.
// Local dev: local mode by default (saves straight to files on disk); set
// NEXT_PUBLIC_KEYSTATIC_GITHUB=1 when starting dev to switch to GitHub mode locally
// (needed to create the GitHub App from the Keystatic admin's settings screen).
const storage =
  process.env.NODE_ENV === "development" &&
  !process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB
    ? ({ kind: "local" } as const)
    : ({ kind: "github", repo: "KVitalia/portfolio-practice" } as const);

export default config({
  storage,
  ui: {
    brand: { name: "Vitalia Kumeska — Portfolio" },
  },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*/",
      slugField: "slug",
      entryLayout: "content",
      format: { contentField: "caseText" },
      columns: ["order", "draft"],
      previewUrl: "/api/preview?slug={slug}",
      schema: {
        slug: fields.slug({
          name: {
            label: "Slug",
            description:
              "The part of the web address for this case, e.g. food-delivery-redesign → yoursite.com/work/food-delivery-redesign. Lowercase Latin letters, numbers, and hyphens only — no spaces or other characters.",
            validation: {
              isRequired: true,
              pattern: {
                regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
                message:
                  "Use only lowercase Latin letters (a–z), numbers (0–9), and hyphens (-). No spaces, capital letters, or other symbols. Example: food-delivery-redesign",
              },
            },
          },
          slug: {
            label: "Web address (auto-filled)",
            description:
              "Fills in automatically from the Slug field above — this is the exact folder name and page address Keystatic will use. If you edit the Slug field again later, press the refresh button here to match it.",
            // The slug is typed by hand above, so keep it exactly as entered.
            generate: (name) => name,
          },
        }),
        title: fields.text({
          label: "Title",
          description:
            "The name of the case, shown on the card and at the top of the case page.",
          validation: { isRequired: true },
        }),
        role: fields.text({
          label: "Role",
          description: "What you did on this project, e.g. Product designer.",
          validation: { isRequired: true },
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the project was done.",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        order: fields.integer({
          label: "Order",
          description:
            "Where this case appears in the list of works — 1 is first. Give every case its own number; don't reuse one.",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(
          fields.text({ label: "Tag" }),
          {
            label: "Tags",
            description:
              "Short labels shown on the card, e.g. Mobile, E-commerce. Add one tag at a time.",
            itemLabel: (props) => props.value || "Tag",
          }
        ),
        shortDescription: fields.text({
          label: "Short description",
          description:
            "A one-sentence summary shown on the card and used by search engines.",
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: fields.image({
          label: "Cover image",
          description:
            "Shown as the wide banner at the top of the case's own page, and on the card too unless a separate Card image is set below.",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover alt text",
          description:
            "A short description of the cover image (and the card image, if set), read aloud by screen readers and shown if the image can't load.",
          validation: { isRequired: true },
        }),
        cardImage: fields.image({
          label: "Card image (optional)",
          description:
            "The card's crop (3:2) is much tighter than the banner's (16:9) — on a wide screenshot, nothing keeps both edges in frame at once. If the cover image doesn't work as a card no matter the focal point below, upload a separate picture cropped specifically for the card here (recommended export size: 1200×800px). Leave empty to just reuse the cover image.",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: false },
        }),
        cardFocalPoint: fields.select({
          label: "Card focal point",
          description:
            "Crops the card image (or the cover image, if no card image is set above) to a short, wide card (3:2) on the works list and homepage. If it cuts off something important, pick which part of the image to keep instead of the default center.",
          options: [
            { label: "Center (default)", value: "center" },
            { label: "Top", value: "top" },
            { label: "Bottom", value: "bottom" },
            { label: "Left", value: "left" },
            { label: "Right", value: "right" },
            { label: "Top left", value: "top-left" },
            { label: "Top right", value: "top-right" },
            { label: "Bottom left", value: "bottom-left" },
            { label: "Bottom right", value: "bottom-right" },
          ],
          defaultValue: "center",
        }),
        heroFocalPoint: fields.select({
          label: "Case page banner focal point",
          description:
            "The same cover image is also cropped to a wide banner (16:9) at the top of this case's own page. That crop is usually gentler than the card's, and may need a different setting. If it cuts off something important, pick which part of the image to keep instead of the default center.",
          options: [
            { label: "Center (default)", value: "center" },
            { label: "Top", value: "top" },
            { label: "Bottom", value: "bottom" },
            { label: "Left", value: "left" },
            { label: "Right", value: "right" },
            { label: "Top left", value: "top-left" },
            { label: "Top right", value: "top-right" },
            { label: "Bottom left", value: "bottom-left" },
            { label: "Bottom right", value: "bottom-right" },
          ],
          defaultValue: "center",
        }),
        caseText: fields.markdoc({
          label: "Case text",
          description:
            "The main content of the case page. Write the story (task, process, solution, result) and drop in images wherever you like.",
          options: {
            image: {
              directory: "public/images/work",
              publicPath: "/images/work/",
            },
          },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description:
            "Turn this on to hide the case from the live site while you're still working on it.",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Sharing image (OG)",
          description:
            "The image shown when this case's link is shared in messengers and social media. Optional — the cover image is used if you leave this empty.",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: false },
        }),
        projectLink: fields.url({
          label: "Project link",
          description:
            "Optional link to the live site or an interactive prototype (e.g. a Figma link), so a visitor can try the real thing.",
          validation: { isRequired: false },
        }),
      },
    }),
  },
});
