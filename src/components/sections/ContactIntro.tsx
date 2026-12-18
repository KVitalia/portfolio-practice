import { AnimatedWords } from "../AnimatedWords";
import { FirstScreenReveal } from "../FirstScreenReveal";

export function ContactIntro() {
  return (
    <section id="contact-intro" className="w-full px-6 md:px-8">
      <FirstScreenReveal className="mx-auto w-full max-w-page">
        <h1 className="text-center text-heading text-ink md:text-display">
          <AnimatedWords text="Contacts" />
        </h1>
      </FirstScreenReveal>
    </section>
  );
}
