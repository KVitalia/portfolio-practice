import { Contacts } from "./Contacts";
import { AnimatedWords } from "../AnimatedWords";
import { ScrollReveal } from "../ScrollReveal";

export function ContactForm() {
  return (
    <section id="contact-form" className="w-full px-6 md:px-8">
      <ScrollReveal className="mx-auto mb-8 w-full max-w-page">
        <h2 className="text-center text-lead text-ink">
          <AnimatedWords text="Or I may suggest you write down here" />
        </h2>
      </ScrollReveal>

      <Contacts />
    </section>
  );
}
