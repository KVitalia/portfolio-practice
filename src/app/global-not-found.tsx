import type { Metadata } from "next";
import { istokWeb, marckScript, wixMadeforText } from "./fonts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { NotFoundContent } from "@/components/sections/NotFoundContent";
import "./globals.css";

export const metadata: Metadata = {
  title: "Page not found — Vitalia Kumeska",
  description: "The page you are looking for does not exist.",
};

/**
 * Catches completely unmatched URLs (see `experimental.globalNotFound` in
 * next.config.ts). The site has two independent root layouts — (site) and
 * /keystatic — so Next has no single shared layout to compose a 404 from here;
 * this page bypasses them entirely and must bring its own `<html>`/`<body>`,
 * fonts, and global styles.
 */
export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${istokWeb.variable} ${wixMadeforText.variable} ${marckScript.variable} h-full`}
    >
      <body className="flex min-h-full flex-col gap-section bg-canvas text-ink">
        <Header />
        <main className="flex flex-1 flex-col gap-section">
          <NotFoundContent />
        </main>
        <Footer />
      </body>
    </html>
  );
}
