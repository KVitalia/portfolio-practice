import Image, { type StaticImageData } from "next/image";
import type { AnchorHTMLAttributes } from "react";
import type { CoverFocalPoint } from "@/lib/work";

/** Maps a `CoverFocalPoint` to the Tailwind utility that anchors `object-cover`'s crop there. */
export const coverFocalPointClasses: Record<CoverFocalPoint, string> = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
  left: "object-left",
  right: "object-right",
  "top-left": "object-left-top",
  "top-right": "object-right-top",
  "bottom-left": "object-left-bottom",
  "bottom-right": "object-right-bottom",
};

type WorkCardProps = {
  /** Case number, e.g. "01". */
  number: string;
  /** Case title. */
  title: string;
  /** Short summary. */
  summary: string;
  /**
   * Cover picture: a picture imported from `src/assets`, or a plain `/public`
   * path for CMS-managed covers (e.g. `/images/work/<slug>/cover.webp`).
   * Shown at `aspect-cover`.
   */
  image: StaticImageData | string;
  /** Alt text for the cover picture. */
  imageAlt: string;
  /** Role on the project, e.g. "UX/UI designer". Shown with `year` when given. */
  role?: string;
  /** Project year. Shown with `role` when given. */
  year?: number | string;
  /** Short labels, e.g. ["Mobile", "E-commerce"]. Shown when given. */
  tags?: readonly string[];
  /** Marks the cover picture as high-priority (e.g. the first card above the fold). */
  priority?: boolean;
  /** Where `object-cover` anchors the crop when the image doesn't match `aspect-cover`. Defaults to `"center"`. */
  focalPoint?: CoverFocalPoint;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children">;

/**
 * Clickable case card showing its number, title, picture, and summary — all
 * visible at once. On hover or keyboard focus the whole card scales up
 * slightly, as if it were lifting toward the viewer.
 *
 * Capped at `max-w-card` (400px) so several fit side by side in a row —
 * place a few inside a `flex flex-wrap` or `grid` container with a `gap-*`
 * token and each card keeps its own width instead of stretching full-width.
 */
export function WorkCard({
  number,
  title,
  summary,
  image,
  imageAlt,
  role,
  year,
  tags,
  priority,
  focalPoint = "center",
  className,
  ...props
}: WorkCardProps) {
  return (
    <a
      className={[
        "block w-full max-w-card rounded-card border border-line bg-surface p-4 transition-transform duration-200 ease-out",
        "motion-safe:hover:scale-105 motion-safe:active:scale-95",
        "motion-safe:focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-baseline gap-4">
        <span className="text-lead text-ink">{number}</span>
        <span className="text-lead text-ink">{title}</span>
      </div>

      <div className="flex flex-col gap-4 pt-4">
        {(role || year) && (
          <p className="text-caption text-ink-muted">
            {[role, year].filter(Boolean).join(" · ")}
          </p>
        )}

        <div className="relative aspect-cover w-full overflow-hidden rounded-card">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1024px) 400px, 100vw"
            priority={priority}
            className={`object-cover ${coverFocalPointClasses[focalPoint]}`}
          />
        </div>

        {tags && tags.length > 0 && (
          <p className="text-caption text-ink-muted">{tags.join(", ")}</p>
        )}

        <p className="text-body text-ink-muted">{summary}</p>
      </div>
    </a>
  );
}
