import { AnimatedWords } from "../AnimatedWords";
import { ScrollReveal } from "../ScrollReveal";

const services = [
  {
    title: "Websites",
    description:
      "clear, easy-to-navigate interfaces built on research into your business and your users",
  },
  {
    title: "Landing pages",
    description: "focused pages designed to turn visitors into customers",
  },
  {
    title: "Mobile apps",
    description:
      "the full user journey, from onboarding and account setup to the experience each type of user needs",
  },
];

export function Services() {
  return (
    <section id="services" className="w-full px-6 md:px-8">
      <ScrollReveal className="mx-auto grid w-full max-w-page grid-cols-1 items-start gap-8 lg:grid-cols-3">
        <h2 className="text-display text-ink">
          <AnimatedWords text="Services" />
        </h2>

        <div className="flex flex-col gap-4">
          <p data-reveal="text" className="translate-y-4 text-body text-ink-muted opacity-0">
            I design UI/UX for websites, landing pages, and mobile apps.
          </p>

          <p data-reveal="text" className="translate-y-4 text-body text-ink-muted opacity-0">
            My process starts with <span className="font-bold text-accent">research</span> into
            your business and competitors, and into how your users behave, so I understand what
            will actually{" "}
            <span className="font-bold text-accent">
              meet your goals and your clients&apos; needs
            </span>
            .
          </p>

          <p data-reveal="text" className="translate-y-4 text-body text-ink-muted opacity-0">
            From there, I structure everything into clear flows and bring it to life through
            drafts and mockups.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <p data-reveal="text" className="translate-y-4 text-lead font-semibold text-ink opacity-0">
            What I can do for you:
          </p>
          <div data-reveal="items" className="flex flex-col gap-6">
            {services.map(({ title, description }) => (
              <div key={title} className="flex translate-y-4 flex-col gap-2 opacity-0">
                <p className="font-marck text-heading font-normal text-accent">{title}</p>
                <p className="text-body text-ink-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
