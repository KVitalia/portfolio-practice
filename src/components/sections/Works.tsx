import { WorkCard } from "../WorkCard";
import { getPublishedWorks } from "@/lib/work";
import { AnimatedWords } from "../AnimatedWords";
import { ScrollReveal } from "../ScrollReveal";
import { CardGridReveal } from "../CardGridReveal";

export async function Works() {
  const works = (await getPublishedWorks()).slice(0, 3);

  return (
    <section id="works" className="w-full px-6 md:px-8">
      <ScrollReveal className="mx-auto flex w-full max-w-page flex-col gap-8">
        <h2 className="text-display text-ink">
          <AnimatedWords text="Works" />
        </h2>

        <CardGridReveal className="grid grid-cols-1 justify-items-center gap-6 lg:grid-cols-3">
          {works.map((work) => (
            <WorkCard
              key={work.slug}
              href={`/work/${work.slug}`}
              number={work.number}
              title={work.title}
              summary={work.shortDescription}
              image={work.cardImage}
              imageAlt={work.coverAlt}
              focalPoint={work.cardFocalPoint}
              className="opacity-0"
            />
          ))}
        </CardGridReveal>
      </ScrollReveal>
    </section>
  );
}
