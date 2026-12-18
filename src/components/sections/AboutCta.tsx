import { Button } from "@/components/Button";
import { ScrollReveal } from "@/components/ScrollReveal";

export function AboutCta() {
  return (
    <section id="about-cta" className="w-full px-6 md:px-8">
      <ScrollReveal className="mx-auto flex w-full max-w-page flex-col items-center">
        <div className="flex w-full max-w-field flex-col items-center gap-6 text-center">
          <p data-reveal="text" className="translate-y-4 text-lead text-ink-muted opacity-0">
            If you&apos;d like to talk through your project and figure out together what
            you&apos;re trying to achieve, I&apos;d love to hear from you.
          </p>

          <Button
            data-reveal="buttons"
            variant="main"
            href="/contact"
            className="w-full translate-y-4 opacity-0 md:w-auto"
          >
            Write me
          </Button>
        </div>
      </ScrollReveal>
    </section>
  );
}
