import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies } from "next/headers";
import { cacheLife } from "next/cache";
import keystaticConfig from "../../keystatic.config";

/** Shared reader for the `work` collection — also used directly by `CaseContent` to render a case's body. */
export const reader = createReader(process.cwd(), keystaticConfig);

const githubStorage = keystaticConfig.storage.kind === "github" ? keystaticConfig.storage : null;

/** "owner/name" for the GitHub repo backing this site's content, or `null` outside GitHub storage (local dev). Also used by the `/api/preview-image` route to fetch a file's raw content. */
export const githubRepo: string | null = githubStorage
  ? typeof githubStorage.repo === "string"
    ? githubStorage.repo
    : `${githubStorage.repo.owner}/${githubStorage.repo.name}`
  : null;

/**
 * A reader for Draft Mode previews only: reads the `work` collection straight from GitHub's
 * `main` branch using the editor's own Keystatic sign-in (the `keystatic-gh-access-token`
 * cookie Keystatic itself sets), bypassing this deployment's bundled files — so a preview
 * reflects content pushed after the last deploy. `null` when there's no GitHub storage
 * configured (local dev) or no sign-in cookie, in which case callers fall back to `reader`.
 */
export async function getPreviewReader() {
  if (!githubRepo) return null;
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token) return null;
  return createGitHubReader(keystaticConfig, {
    repo: githubRepo as `${string}/${string}`,
    ref: "main",
    token,
  });
}

/** Proxies a CMS image path through `/api/preview-image`, for when the image itself may not be part of this deployment's bundled files yet. */
export function previewImageSrc(src: string): string {
  return `/api/preview-image${src}`;
}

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

type WorkEntry = NonNullable<Awaited<ReturnType<typeof reader.collections.work.read>>>;

/** Builds a `WorkCase` from a raw entry, optionally rewriting image fields through `imageSrc` (e.g. `previewImageSrc`). */
function toWorkCase(
  slug: string,
  entry: WorkEntry,
  number: string,
  imageSrc: (src: string) => string = (src) => src
): WorkCase {
  return {
    slug,
    number,
    title: entry.title,
    role: entry.role,
    year: entry.year,
    order: entry.order,
    tags: entry.tags,
    shortDescription: entry.shortDescription,
    cover: imageSrc(entry.cover),
    cardImage: imageSrc(entry.cardImage || entry.cover),
    coverAlt: entry.coverAlt,
    cardFocalPoint: toFocalPoint(entry.cardFocalPoint),
    heroFocalPoint: toFocalPoint(entry.heroFocalPoint),
    projectLink: entry.projectLink,
    ogImage: imageSrc(entry.ogImage || entry.cover),
  };
}

/** Published work cases, sorted by their `order` field (ascending). */
export async function getPublishedWorks(): Promise<WorkListItem[]> {
  "use cache";
  cacheLife("minutes");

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
  cacheLife("minutes");

  const works = await getPublishedWorks();
  return works.map((work) => work.slug);
}

/** A single published case's metadata, or `null` if it doesn't exist or is a draft. */
export async function getPublishedWork(slug: string): Promise<WorkCase | null> {
  "use cache";
  cacheLife("minutes");

  const entry = await reader.collections.work.read(slug);

  if (!entry || entry.draft) return null;

  const works = await getPublishedWorks();
  const number = works.find((work) => work.slug === slug)?.number ?? "01";

  return toWorkCase(slug, entry, number);
}

/**
 * A single case's metadata for a Draft Mode preview, regardless of its `draft` flag — read via
 * `getPreviewReader()` when available, so an unpublished or just-edited case previews immediately.
 * Only meant to be called while Draft Mode is enabled. `null` if the case doesn't exist.
 */
export async function getPreviewWork(slug: string): Promise<WorkCase | null> {
  const previewReader = await getPreviewReader();
  const entry = await (previewReader ?? reader).collections.work.read(slug);

  if (!entry) return null;

  const works = await getPublishedWorks();
  const number = works.find((work) => work.slug === slug)?.number ?? "01";

  return toWorkCase(slug, entry, number, previewReader ? previewImageSrc : undefined);
}
