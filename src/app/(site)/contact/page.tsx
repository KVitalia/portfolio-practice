import type { Metadata } from "next";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { ContactChannels } from "@/components/sections/ContactChannels";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contacts — Vitalia Kumeska",
  description: "Get in touch with UX/UI designer Vitalia Kumeska.",
  openGraph: {
    title: "Contacts — Vitalia Kumeska",
    description: "Get in touch with UX/UI designer Vitalia Kumeska.",
    images: ["/og-default.jpg"],
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactIntro />
      <ContactChannels />
      <ContactForm />
    </>
  );
}
