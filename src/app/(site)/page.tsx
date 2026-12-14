import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Works } from "@/components/sections/Works";
import { Services } from "@/components/sections/Services";
import { Contacts } from "@/components/sections/Contacts";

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
