const services = [
  {
    title: "Websites",
    description:
      "clear, easy-to-navigate interfaces built on research into your business and your users",
  },
  {
    title: "Landing pages",
    description: "focused pages designed to turn visitors into customers",
  },
  {
    title: "Mobile apps",
    description:
      "the full user journey, from onboarding and account setup to the experience each type of user needs",
  },
];

export function Services() {
  return (
    <section id="services" className="w-full px-6 md:px-8">
      <div className="mx-auto grid w-full max-w-page grid-cols-1 items-start gap-8 lg:grid-cols-3">
        <h2 className="text-display text-ink">Services</h2>

        <div className="flex flex-col gap-4">
          <p className="text-lead text-ink-muted">
            I design UI/UX for websites, landing pages, and mobile apps.
          </p>

          <p className="text-lead text-ink-muted">
            My process starts with <span className="font-bold text-accent">research</span> into
            your business and competitors, and into how your users behave, so I understand what
            will actually{" "}
            <span className="font-bold text-accent">
              meet your goals and your clients&apos; needs
            </span>
            .
          </p>

          <p className="text-lead text-ink-muted">
            From there, I structure everything into clear flows and bring it to life through
            drafts and mockups.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-lead font-semibold text-ink">What I can do for you:</p>
          <div className="flex flex-col gap-6">
            {services.map(({ title, description }) => (
              <div key={title} className="flex flex-col gap-2">
                <p className="font-marck text-heading font-normal text-accent">{title}</p>
                <p className="text-body text-ink-muted">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
