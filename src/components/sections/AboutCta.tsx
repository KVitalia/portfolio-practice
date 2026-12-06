import { Button } from "@/components/Button";

export function AboutCta() {
  return (
    <section id="about-cta" className="w-full px-6 md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col items-center">
        <div className="flex w-full max-w-field flex-col items-center gap-6 text-center">
          <p className="text-lead text-ink-muted">
            If you&apos;d like to talk through your project and figure out together what
            you&apos;re trying to achieve, I&apos;d love to hear from you.
          </p>

          <Button variant="main" href="/#get-in-touch" className="w-full md:w-auto">
            Write to me
          </Button>
        </div>
      </div>
    </section>
  );
}
