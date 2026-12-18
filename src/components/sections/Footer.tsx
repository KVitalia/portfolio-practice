import Link from "next/link";
import { ScrollReveal } from "../ScrollReveal";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/#works" },
  { label: "About me", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contacts", href: "/contact" },
];

const socialLinks = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "Resume", href: "#" },
];

export function Footer() {
  return (
    <footer id="footer" className="w-full px-6 pb-section text-center md:px-8">
      <ScrollReveal className="mx-auto w-full max-w-page">
        <div data-reveal="line" className="w-full origin-left scale-x-0 border-t border-line" />

        <div className="flex flex-col items-center gap-8 pt-8 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
          <Link
            href="/"
            className="font-istok text-heading font-bold text-accent-logo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            VITALIA KUMESKA
          </Link>

          <div className="flex flex-col items-center gap-4 md:flex-row md:gap-6">
            <a
              href="mailto:vital24@gmail.com"
              className="text-lead text-ink hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              vital24@gmail.com
            </a>

            <div data-reveal="items" className="flex flex-col items-center gap-4 md:flex-row md:gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="translate-y-4 text-body text-accent opacity-0 underline decoration-dotted underline-offset-4 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div
            data-reveal="items"
            className="flex flex-col items-center gap-4 md:flex-row md:flex-wrap md:justify-center md:gap-x-6 md:gap-y-2"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="translate-y-4 text-body text-ink-muted opacity-0 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
