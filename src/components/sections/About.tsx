import Image from "next/image";
import Link from "next/link";
import photo from "@/assets/photo-me-with-bg.png";
import { AnimatedWords } from "../AnimatedWords";
import { ScrollReveal } from "../ScrollReveal";
import { PixelGrid } from "../PixelGrid";
import { HANDWRITTEN_CLIP_HIDDEN } from "@/lib/handwrittenClip";

export function About() {
  return (
    <section id="about" className="w-full px-6 md:px-8">
      <ScrollReveal className="mx-auto grid w-full max-w-page grid-cols-1 items-start gap-8 lg:grid-cols-3">
        <h2 className="text-display text-ink">
          <AnimatedWords text="About me" />
        </h2>

        <div className="flex flex-col gap-4">
          <p data-reveal="text" className="translate-y-4 text-body text-ink-muted opacity-0">
            A well-organized UI/UX designer, I structure information so it&apos;s{" "}
            <span className="font-bold text-accent">clear</span> and easy to use.{" "}
            <span className="font-bold text-accent">Simplicity</span> and convenience guide my
            design choices, along with inspiration from nature&apos;s brightness.
          </p>

          <p data-reveal="text" className="translate-y-4 text-body text-ink-muted opacity-0">
            When something&apos;s unclear, let&apos;s figure it out{" "}
            <span className="font-bold text-accent">together</span> — your input is just as
            welcome as mine.
          </p>

          <Link
            href="/about"
            data-reveal="buttons"
            className="translate-y-4 self-start text-body text-accent opacity-0 underline decoration-dotted underline-offset-4 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            More about me
          </Link>

          <p
            data-reveal="handwritten"
            className="mt-2 inline-block -rotate-7 self-end font-marck text-heading font-normal text-accent"
            style={{ clipPath: HANDWRITTEN_CLIP_HIDDEN }}
          >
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
          <PixelGrid />
        </div>
      </ScrollReveal>
    </section>
  );
}
