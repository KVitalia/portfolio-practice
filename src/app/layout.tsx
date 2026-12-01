import type { Metadata } from "next";
import { istokWeb, marckScript, wixMadeforText } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vitalia Kumeska",
  description: "UX/UI design for small businesses and startup owners.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${istokWeb.variable} ${wixMadeforText.variable} ${marckScript.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">{children}</body>
    </html>
  );
}
