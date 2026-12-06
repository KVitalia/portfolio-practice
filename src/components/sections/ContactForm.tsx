import { Contacts } from "./Contacts";

export function ContactForm() {
  return (
    <section id="contact-form" className="w-full px-6 md:px-8">
      <div className="mx-auto mb-8 w-full max-w-page">
        <h2 className="text-center text-lead text-ink">Or I may suggest you write down here</h2>
      </div>

      <Contacts />
    </section>
  );
}
