import Link from "next/link";
import { Navigation } from "../Navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/#works" },
  { label: "About me", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contacts", href: "/contact" },
];

export function Header() {
  return (
    <header id="nav" className="relative flex w-full items-center gap-4 px-6 py-6 md:px-8 md:py-8">
      <div className="mx-auto flex w-full max-w-page items-center gap-4">
        <Link href="/" className="font-istok text-lead font-bold text-accent-logo md:text-heading xl:text-display">
          VITALIA KUMESKA
        </Link>

        <Navigation items={navItems} className="flex-1" />
      </div>
    </header>
  );
}
