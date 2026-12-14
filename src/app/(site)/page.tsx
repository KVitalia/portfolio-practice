import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Works } from "@/components/sections/Works";
import { Services } from "@/components/sections/Services";
import { Contacts } from "@/components/sections/Contacts";

export const metadata: Metadata = {
  title: "Vitalia Kumeska — UX/UI Designer",
  description: "UX/UI design for small businesses and startup owners.",
  openGraph: {
    title: "Vitalia Kumeska — UX/UI Designer",
    description: "UX/UI design for small businesses and startup owners.",
    images: ["/og-default.jpg"],
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Works />
      <Services />
      <Contacts id="contact" showContactsPageLink />
    </>
  );
}
