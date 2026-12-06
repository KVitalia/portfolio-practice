import { Button } from "../Button";

export function Hero() {
  return (
    <section id="hero" className="flex w-full flex-col items-center px-6 py-8 text-center">
      <div className="flex max-w-field flex-col items-center gap-6">
        <h1 className="text-heading text-ink md:text-display">
          UX/UI design for small businesses and startup owners
        </h1>

        <p className="text-lead text-ink-muted">
          I research how people decide to choose a small business, then
          structure the site around that decision, so owners turn more
          visitors into real clients.
        </p>

        <Button variant="secondary" href="#contact" className="w-full md:w-auto">
          Write Me
        </Button>
      </div>
    </section>
  );
}
