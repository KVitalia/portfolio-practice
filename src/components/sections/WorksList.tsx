import { WorkCard } from "../WorkCard";
import { AnimatedWords } from "../AnimatedWords";
import { FirstScreenReveal } from "../FirstScreenReveal";
import { ScrollReveal } from "../ScrollReveal";
import { getPublishedWorks } from "@/lib/work";

export async function WorksList() {
  const works = await getPublishedWorks();

  return (
    <section id="work-list" className="w-full px-6 md:px-8">
      <FirstScreenReveal className="mx-auto flex w-full max-w-page flex-col gap-section" order={["title"]}>
        <h1 className="text-center text-heading text-ink md:text-display">
          <AnimatedWords text="Works" />
        </h1>

        <ScrollReveal>
          <div data-reveal="items" className="grid grid-cols-1 justify-items-center gap-6 lg:grid-cols-3">
            {works.map((work, index) => (
              <WorkCard
                key={work.slug}
                href={`/work/${work.slug}`}
                number={work.number}
                title={work.title}
                summary={work.shortDescription}
                image={work.cardImage}
                imageAlt={work.coverAlt}
                role={work.role}
                year={work.year}
                tags={work.tags}
                focalPoint={work.cardFocalPoint}
                priority={index === 0}
                className="translate-y-4 opacity-0"
              />
            ))}
          </div>
        </ScrollReveal>
      </FirstScreenReveal>
    </section>
  );
}
