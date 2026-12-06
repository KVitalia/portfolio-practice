import Image from "next/image";
import photo from "@/assets/photo.png";

export function AboutIntro() {
  return (
    <section id="about-intro" className="w-full px-6 md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <h1 className="text-heading text-ink text-center">
          Designing clarity into digital products
        </h1>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
          <h2 className="text-heading text-ink lg:col-span-1">About me</h2>

          <div className="flex min-w-0 flex-col gap-4 lg:col-span-2">
            <p className="font-marck text-heading font-normal text-accent">
              Hi, I am Vitalia Kumeska
            </p>

            <p className="text-body text-ink">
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
          </div>
        </div>
      </div>
    </section>
  );
}
