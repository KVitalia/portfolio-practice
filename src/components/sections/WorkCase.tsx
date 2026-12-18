import Image from "next/image";
import { WorkCard, coverFocalPointClasses } from "../WorkCard";
import { CaseContent, PreviewCaseContent } from "../CaseContent";
import { AnimatedWords } from "../AnimatedWords";
import { FirstScreenReveal } from "../FirstScreenReveal";
import { ScrollReveal } from "../ScrollReveal";
import { PixelGrid } from "../PixelGrid";
import type { WorkCase as WorkCaseEntry, WorkListItem } from "@/lib/work";

type WorkCaseProps = {
  work: WorkCaseEntry;
  otherWorks: WorkListItem[];
  /** Draft Mode is on — render the case body via `PreviewCaseContent` instead of the cached, published-only `CaseContent`. */
  isPreview?: boolean;
};

export function WorkCase({ work, otherWorks, isPreview = false }: WorkCaseProps) {
  return (
    <>
      <section id="work-case" className="w-full px-6 md:px-8">
        <FirstScreenReveal className="mx-auto flex w-full max-w-page flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h1 className="text-heading text-ink md:text-display">
              <AnimatedWords text={work.title} />
            </h1>
            <p data-reveal="text" className="translate-y-4 text-body text-ink-muted opacity-0">
              {work.role} · {work.year}
            </p>
            {work.tags.length > 0 && (
              <p data-reveal="label" className="translate-y-4 text-caption text-ink-muted opacity-0">
                {work.tags.join(", ")}
              </p>
            )}
          </div>

          <div className="relative aspect-band w-full overflow-hidden rounded-card">
            <Image
              src={work.cover}
              alt={work.coverAlt}
              fill
              sizes="(min-width: 1240px) 1240px, 100vw"
              priority
              className={`object-cover ${coverFocalPointClasses[work.heroFocalPoint]}`}
            />
            <PixelGrid />
          </div>

          {isPreview ? (
            <PreviewCaseContent slug={work.slug} />
          ) : (
            <CaseContent slug={work.slug} />
          )}

          {work.projectLink && (
            <a
              href={work.projectLink}
              target="_blank"
              rel="noreferrer"
              data-reveal="buttons"
              className="translate-y-4 text-body text-accent underline decoration-dotted underline-offset-4 opacity-0 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              View the project
            </a>
          )}
        </FirstScreenReveal>
      </section>

      {otherWorks.length > 0 && (
        <section id="other-works" className="w-full px-6 md:px-8">
          <ScrollReveal className="mx-auto flex w-full max-w-page flex-col gap-8">
            <h2 className="text-heading text-ink md:text-display">
              <AnimatedWords text="Other works" />
            </h2>

            <div data-reveal="items" className="grid grid-cols-1 justify-items-center gap-6 lg:grid-cols-3">
              {otherWorks.map((item) => (
                <WorkCard
                  key={item.slug}
                  href={`/work/${item.slug}`}
                  number={item.number}
                  title={item.title}
                  summary={item.shortDescription}
                  image={item.cardImage}
                  imageAlt={item.coverAlt}
                  role={item.role}
                  year={item.year}
                  tags={item.tags}
                  focalPoint={item.cardFocalPoint}
                  className="translate-y-4 opacity-0"
                />
              ))}
            </div>
          </ScrollReveal>
        </section>
      )}
    </>
  );
}
