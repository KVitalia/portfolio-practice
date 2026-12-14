import type { Metadata } from "next";
import { WorksList } from "@/components/sections/WorksList";

export const metadata: Metadata = {
  title: "Works — Vitalia Kumeska",
  description: "Case studies by UX/UI designer Vitalia Kumeska.",
};

export default function WorkPage() {
  return <WorksList />;
}
