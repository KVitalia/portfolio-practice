import { Suspense } from "react";
import Link from "next/link";
import { Navigation } from "../Navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/work" },
  { label: "About me", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contacts", href: "/contact" },
];

export function Header() {
  return (
    <header id="nav" className="relative flex w-full items-center gap-4 px-6 py-6 md:px-8 md:py-8">
      <div className="mx-auto flex w-full max-w-page items-center gap-4">
        <Link href="/" className="font-istok text-heading font-bold text-accent-logo xl:text-display">
          VITALIA KUMESKA
        </Link>

        {/*
          usePathname() (inside Navigation, for the active-link highlight)
          reads per-request URL data. Under cacheComponents, Next can only
          resolve that during prerendering when every route segment is known
          at build time; on a dynamic route whose param isn't covered by
          generateStaticParams (e.g. a work case added after the last
          deploy), it suspends — and since Header has no Suspense boundary
          above it, the highlight silently never resolves there. Wrapping
          just Navigation here lets Next treat it as a small per-request
          dynamic hole instead (see Next's usePathname docs, "Cache
          Components" section).
        */}
        <Suspense fallback={null}>
          <Navigation items={navItems} className="flex-1" />
        </Suspense>
      </div>
    </header>
  );
}
