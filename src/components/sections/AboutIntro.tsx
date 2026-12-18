import Image from "next/image";
import photo from "@/assets/photo.png";
import { AnimatedWords } from "../AnimatedWords";
import { FirstScreenReveal } from "../FirstScreenReveal";
import { PixelGrid } from "../PixelGrid";
import { HANDWRITTEN_CLIP_HIDDEN } from "@/lib/handwrittenClip";

export function AboutIntro() {
  return (
    <section id="about-intro" className="w-full px-6 md:px-8">
      <FirstScreenReveal
        className="mx-auto flex w-full max-w-page flex-col gap-section"
        order={["title", "label", "text", "photo", "handwritten"]}
      >
        <h1 className="text-heading text-ink text-center md:text-display">
          <AnimatedWords text="Designing clarity into digital products" />
        </h1>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
          <h2 data-reveal="label" className="translate-y-4 text-heading text-ink opacity-0 lg:col-span-1">
            About me
          </h2>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            <p
              data-reveal="handwritten"
              className="inline-block font-marck text-heading font-normal text-accent"
              style={{ clipPath: HANDWRITTEN_CLIP_HIDDEN }}
            >
              Hi, I am Vitalia Kumeska
            </p>

            <p data-reveal="text" className="translate-y-4 text-body text-ink opacity-0">
              I&apos;m a UX/UI designer who got here by paying attention: to how online products
              work, why companies choose one path over another, and how those choices shape
              demand and business growth. That curiosity now drives my process. I organize
              information so it&apos;s easy to use, shorten the user flow to as few steps as
              possible, and build visually attractive interfaces without anything unnecessary,
              turning visitors into customers.
            </p>
          </div>

          <div className="relative mx-auto aspect-figure w-full max-w-card overflow-hidden bg-line lg:col-span-2 lg:mx-0 lg:max-w-none">
            <Image
              src={photo}
              alt="Portrait of Vitalia Kumeska"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <PixelGrid />
          </div>
        </div>
      </FirstScreenReveal>
    </section>
  );
}
