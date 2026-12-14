import { createReader } from "@keystatic/core/reader";
import keystaticConfig from "../../keystatic.config";

/** Shared reader for the `work` collection — also used directly by `CaseContent` to render a case's body. */
export const reader = createReader(process.cwd(), keystaticConfig);

export type CoverFocalPoint =
  | "center"
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export type WorkListItem = {
  slug: string;
  /** Display rank among published cases, e.g. "01". */
  number: string;
  title: string;
  role: string;
  year: number;
  order: number;
  tags: readonly string[];
  shortDescription: string;
  /** The card's picture — the dedicated card image if set, otherwise the cover image. */
  cardImage: string;
  coverAlt: string;
  /** Crop anchor for the card (`aspect-cover`, 3:2) — the tighter of the two crops. */
  cardFocalPoint: CoverFocalPoint;
};

export type WorkCase = WorkListItem & {
  /** The cover image, shown as this case's own page banner regardless of a separate card image. */
  cover: string;
  /** Crop anchor for this case's own page banner (`aspect-band`, 16:9). */
  heroFocalPoint: CoverFocalPoint;
  projectLink: string | null;
  /** Sharing image for this case's link previews — the dedicated OG image if set, otherwise the cover image. */
  ogImage: string;
};

function toFocalPoint(value: unknown): CoverFocalPoint {
  return (value as CoverFocalPoint | null) ?? "center";
}

/** Published work cases, sorted by their `order` field (ascending). */
export async function getPublishedWorks(): Promise<WorkListItem[]> {
  "use cache";

  const entries = await reader.collections.work.all();

  return entries
    .filter(({ entry }) => !entry.draft)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      role: entry.role,
      year: entry.year,
      order: entry.order,
      tags: entry.tags,
      shortDescription: entry.shortDescription,
      cardImage: entry.cardImage || entry.cover,
      coverAlt: entry.coverAlt,
      cardFocalPoint: toFocalPoint(entry.cardFocalPoint),
    }))
    .sort((a, b) => a.order - b.order)
    .map((work, index) => ({ ...work, number: String(index + 1).padStart(2, "0") }));
}

/** All published slugs, for `generateStaticParams`. */
export async function getPublishedWorkSlugs(): Promise<string[]> {
  "use cache";

  const works = await getPublishedWorks();
  return works.map((work) => work.slug);
}

/** A single published case's metadata, or `null` if it doesn't exist or is a draft. */
export async function getPublishedWork(slug: string): Promise<WorkCase | null> {
  "use cache";

  const entry = await reader.collections.work.read(slug);

  if (!entry || entry.draft) return null;

  const works = await getPublishedWorks();
  const number = works.find((work) => work.slug === slug)?.number ?? "01";

  return {
    slug,
    number,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: entry.tags,
    shortDescription: entry.shortDescription,
    cover: entry.cover,
    cardImage: entry.cardImage || entry.cover,
    coverAlt: entry.coverAlt,
    cardFocalPoint: toFocalPoint(entry.cardFocalPoint),
    heroFocalPoint: toFocalPoint(entry.heroFocalPoint),
    projectLink: entry.projectLink,
    ogImage: entry.ogImage || entry.cover,
  };
}
