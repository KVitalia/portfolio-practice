import Image from "next/image";
import photo from "@/assets/photo-me-with-bg.png";

export function About() {
  return (
    <section id="about" className="w-full px-6 md:px-8">
      <div className="mx-auto grid w-full max-w-page grid-cols-1 items-start gap-8 lg:grid-cols-3">
        <h2 className="text-display text-ink">About me</h2>

        <div className="flex flex-col gap-4">
          <p className="text-lead text-ink-muted">
            A well-organized UI/UX designer, I structure information so it&apos;s{" "}
            <span className="font-bold text-accent">clear</span> and easy to use.{" "}
            <span className="font-bold text-accent">Simplicity</span> and convenience guide my
            design choices, along with inspiration from nature&apos;s brightness.
          </p>

          <p className="text-lead text-ink-muted">
            When something&apos;s unclear, let&apos;s figure it out{" "}
            <span className="font-bold text-accent">together</span> — your input is just as
            welcome as mine.
          </p>

          <p className="text-lead text-ink-muted">
            <span className="font-bold text-accent">Empathy</span> matters most in my work.
          </p>

          <p className="text-lead text-ink-muted">
            By education, I&apos;m a teacher, economist and designer; newer to design, but I bring
            that analytical, <span className="font-bold text-accent">people-first attitude</span>{" "}
            to every project.
          </p>

          <p className="mt-2 inline-block -rotate-7 self-end font-marck text-heading font-normal text-accent">
            Vitalia K.
          </p>
        </div>

        <div className="relative mx-auto aspect-figure w-full max-w-card overflow-hidden bg-line lg:mx-0 lg:max-w-none">
          <Image
            src={photo}
            alt="Portrait of Vitalia Kumeska"
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
