import type { Metadata } from "next";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutTools } from "@/components/sections/AboutTools";
import { AboutFacts } from "@/components/sections/AboutFacts";
import { AboutCta } from "@/components/sections/AboutCta";

export const metadata: Metadata = {
  title: "About — Vitalia Kumeska",
  description: "UX/UI designer Vitalia Kumeska — background, experience, and how she works.",
  openGraph: {
    title: "About — Vitalia Kumeska",
    description: "UX/UI designer Vitalia Kumeska — background, experience, and how she works.",
    images: ["/og-default.jpg"],
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutExperience />
      <AboutTools />
      <AboutFacts />
      <AboutCta />
    </>
  );
}
