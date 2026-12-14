import { WorkCard } from "../WorkCard";
import { getPublishedWorks } from "@/lib/work";

export async function WorksList() {
  const works = await getPublishedWorks();

  return (
    <section id="work-list" className="w-full px-6 md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <h1 className="text-center text-heading text-ink">Works</h1>

        <div className="grid grid-cols-1 justify-items-center gap-6 lg:grid-cols-3">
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
