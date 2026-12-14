import { WorkCard } from "../WorkCard";
import { getPublishedWorks } from "@/lib/work";

export async function Works() {
  const works = (await getPublishedWorks()).slice(0, 3);

  return (
    <section id="works" className="w-full px-6 md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <h2 className="text-display text-ink">Works</h2>

        <div className="grid grid-cols-1 justify-items-center gap-6 lg:grid-cols-3">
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
