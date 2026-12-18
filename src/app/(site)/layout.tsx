import { Suspense } from "react";
import type { Metadata } from "next";
import { istokWeb, marckScript, wixMadeforText } from "../fonts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { PreviewBannerGate } from "@/components/sections/PreviewBannerGate";
import { ScrollTriggerRefresh } from "@/components/ScrollTriggerRefresh";
import { PageTransition } from "@/components/PageTransition";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-practice-blue.vercel.app"),
  title: "Vitalia Kumeska",
  description: "UX/UI design for small businesses and startup owners.",
  openGraph: {
    title: "Vitalia Kumeska",
    description: "UX/UI design for small businesses and startup owners.",
    images: ["/og-default.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${istokWeb.variable} ${wixMadeforText.variable} ${marckScript.variable} h-full`}
    >
      <body className="min-h-full flex flex-col gap-section bg-canvas text-ink">
        <Suspense fallback={null}>
          <ScrollTriggerRefresh />
        </Suspense>
        <div className="flex flex-col">
          <Suspense fallback={null}>
            <PreviewBannerGate />
          </Suspense>
          <Header />
        </div>
        <main className="flex flex-1 flex-col gap-section">
          <Suspense fallback={null}>
            <PageTransition>{children}</PageTransition>
          </Suspense>
        </main>
        <Footer />
      </body>
    </html>
  );
}
