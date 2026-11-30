import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Works } from "@/components/sections/Works";
import { Services } from "@/components/sections/Services";
import { Contacts } from "@/components/sections/Contacts";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col gap-section">
      <Header />
      <Hero />
      <About />
      <Works />
      <Services />
      <Contacts />
      <Footer />
    </main>
  );
}
