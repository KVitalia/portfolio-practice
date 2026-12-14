import { config, fields, collection } from "@keystatic/core";

export default config({
  storage: {
    // Local mode: saves straight to files on disk. Switch to GitHub storage later to edit from the live site.
    kind: "local",
  },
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
          description: "The picture shown on the case's card.",
          directory: "public/images/work",
          publicPath: "/images/work/",
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({
          label: "Cover alt text",
          description:
            "A short description of the cover image, read aloud by screen readers and shown if the image can't load.",
          validation: { isRequired: true },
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
