import { WorkCard } from "../WorkCard";
import cafeCover from "@/assets/01-cafe-redesign.jpg";
import mathAppCover from "@/assets/02-math-app.jpg";
import landingCover from "@/assets/03-landing-page.jpg";

type CaseItem = {
  number: string;
  title: string;
  summary: string;
  image: typeof cafeCover;
};

const cases: CaseItem[] = [
  {
    number: "01",
    title: "Website for park cafe",
    summary:
      "Website redesign for small cafe in the park. The visual content helps create a more engaging experience for visitors.",
    image: cafeCover,
  },
  {
    number: "02",
    title: "APP for Students",
    summary:
      "App design for students getting prepared for entry maths exams, with clear tasks and progress tracking along the way.",
    image: mathAppCover,
  },
  {
    number: "03",
    title: "Landing page for therapist",
    summary:
      "Landing page introduces the therapist's work in subtle ways which helps people to make first step towards self-understanding.",
    image: landingCover,
  },
];

export function Works() {
  return (
    <section id="works" className="w-full px-6 md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <h2 className="text-display text-ink">Works</h2>

        <div className="grid grid-cols-1 justify-items-center gap-6 lg:grid-cols-3">
          {cases.map((item) => (
            <WorkCard
              key={item.number}
              href="#"
              number={item.number}
              title={item.title}
              summary={item.summary}
              image={item.image}
              imageAlt={`Cover picture of ${item.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
