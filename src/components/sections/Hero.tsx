import { Button } from "../Button";
import { AnimatedWords } from "../AnimatedWords";
import { FirstScreenReveal } from "../FirstScreenReveal";

export function Hero() {
  return (
    <section id="hero" className="flex w-full flex-col items-center px-6 py-8 text-center">
      <FirstScreenReveal className="flex max-w-field flex-col items-center gap-6">
        <h1 className="text-heading text-ink md:text-display">
          <AnimatedWords text="UX/UI design for small businesses and startup owners" />
        </h1>

        <p data-reveal="text" className="translate-y-4 text-lead text-ink-muted opacity-0">
          I research how people decide to choose a small business, then
          structure the site around that decision, so owners turn more
          visitors into real clients.
        </p>

        <Button
          data-reveal="buttons"
          variant="secondary"
          href="#contact"
          className="w-full translate-y-4 opacity-0 md:w-auto"
        >
          Write Me
        </Button>
      </FirstScreenReveal>
    </section>
  );
}
