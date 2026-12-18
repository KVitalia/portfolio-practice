import { AnimatedWords } from "../AnimatedWords";
import { ScrollReveal } from "../ScrollReveal";

const facts = [
  "I like to gather all the survey data and get my ducks in a row before designing the UX flow.",
  "Ease of use matters to me: in a fast-paced world, I don't want anyone wasting time on things that don't need to be there.",
  "My inspiration comes from everyday life. Nature and animals are where I look most.",
  "I ask a lot of questions before I design anything. I'd rather understand the goal than guess at it.",
  "Collaboration and empathy is at the heart of how I work. I welcome your ideas as much as I bring my own.",
  "By education, I'm a teacher, economist and designer; newer to design, but I bring that analytical, people-first attitude to every project.",
];

export function AboutFacts() {
  return (
    <section id="about-facts" className="w-full px-6 md:px-8">
      <ScrollReveal className="mx-auto grid w-full max-w-page grid-cols-1 items-start gap-8 rounded-card bg-surface p-6 md:grid-cols-5 md:p-8">
        <h2 className="min-w-0 hyphens-auto text-heading text-ink md:col-span-2" lang="en">
          <AnimatedWords text="Interesting facts about me" />
        </h2>

        <div className="flex flex-col gap-6 md:col-span-3">
          <ol data-reveal="items" className="flex list-decimal flex-col gap-4 pl-6 text-body text-ink">
            {facts.map((fact) => (
              <li key={fact} className="translate-y-4 opacity-0">
                {fact}
              </li>
            ))}
          </ol>

          <p data-reveal="text" className="translate-y-4 font-marck text-heading font-normal text-accent opacity-0">
            &ldquo;Creativity isn&apos;t the alternative to process; it&apos;s the result of
            people working together well.&rdquo; — Ed Catmull (co-founder of Pixar)
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}
