import { AnimatedWords } from "../AnimatedWords";
import { ScrollReveal } from "../ScrollReveal";

const links = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
];

export function AboutExperience() {
  return (
    <section id="about-experience" className="w-full px-6 md:px-8">
      <ScrollReveal className="mx-auto grid w-full max-w-page grid-cols-1 items-start gap-8 md:grid-cols-5">
        <h2 className="text-heading text-ink md:col-span-2">
          <AnimatedWords text="What I worked with" />
        </h2>

        <div className="flex flex-col gap-6 md:col-span-3">
          <p data-reveal="text" className="translate-y-4 text-body text-ink opacity-0">
            Before design, I spent time importing interior items for private clients furnishing
            homes in different countries. That work taught me self-discipline and attention to
            detail, and sharpened my ability to set clear tasks and carry them through to
            results. During my studies I worked across a real mix of projects: a landing page
            for a psychotherapist, a mobile app for students preparing for exams, a redesign for
            a cafe&apos;s website, and a site for a Ukrainian eco-brand selling personal care
            products, vitamins, and supplements. Each project asked something different of me,
            and I moved between Figma, Framer, Adobe, and Useberry to meet it.
          </p>

          <div data-reveal="items" className="flex items-center gap-6 md:justify-end">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="translate-y-4 text-body text-accent opacity-0 underline decoration-dotted underline-offset-4 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
