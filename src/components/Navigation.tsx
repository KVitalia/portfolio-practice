"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavigationItem = {
  label: string;
  href: string;
};

type NavigationProps = {
  /** Menu items, in order, each rendered as a `Link`. */
  items: NavigationItem[];
  /**
   * Extra classes for the root `<nav>`. Pass `flex-1` (or similar) when
   * Navigation sits beside other flex siblings (e.g. a logo and a button) so
   * it actually grows to fill the row instead of shrinking to just its
   * toggle button's width. The root `<nav>` itself has no `position`, so the
   * opened mobile menu spans the width of the nearest positioned ancestor —
   * give it a `relative`, full-width wrapper (e.g. the page header) so the
   * menu reaches both screen edges.
   */
  className?: string;
};

function MenuIcon({ open }: { open: boolean }) {
  return open ? (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ) : (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-6"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

/**
 * Site navigation menu.
 *
 * The current page is detected via `usePathname` (not a prop): an item is
 * "active" when its `href` has no `#` fragment and matches the pathname
 * exactly, so page links (`/`, `/about`, `/contact`) can be marked current
 * while same-page section anchors (`/#works`, `/#services`) never are.
 *
 * On a wide screen (`lg` and up, 1024px) the items show as a plain
 * horizontal row. Below that they collapse into a disclosure button (W3C
 * APG disclosure pattern): the opened menu spans the full width of its
 * nearest positioned ancestor, floats above the page (it doesn't push page
 * content down), and locks page scroll while open so the dimmed/blurred
 * backdrop never falls out of sync with scrolled content. While open, Tab
 * loops between the toggle button and the menu's links (page content
 * underneath the overlay is skipped) rather than leaking focus into
 * obscured controls below. It closes on Escape (returning focus to the
 * toggle button), on selecting an item, when the pathname changes, or by
 * toggling the button again. The closed menu stays in the DOM (so
 * `aria-controls` always resolves) but is hidden via the `hidden` utility
 * class, which also keeps its items out of the Tab order.
 */
export function Navigation({ items, className }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        // The open menu floats over the page, so page content underneath
        // must stay out of the Tab order while it's open — otherwise Tab
        // leaks focus into controls hidden behind the overlay. Loop Tab
        // between the toggle button and the menu's links instead.
        const button = buttonRef.current;
        const items = Array.from(menuRef.current?.querySelectorAll("a") ?? []);
        const focusables = button ? [button, ...items] : items;
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previousOverflow;
    };
  }, [open]);

  function isActive(href: string) {
    return !href.includes("#") && href === pathname;
  }

  function itemClasses(href: string, mobile: boolean) {
    const active = isActive(href);
    return [
      "block text-body font-sans transition-colors",
      mobile ? "px-6 py-3" : "px-4 py-2",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
      active ? "text-accent underline underline-offset-4" : "text-ink-muted hover:text-ink",
    ].join(" ");
  }

  return (
    <nav className={["bg-canvas", className].filter(Boolean).join(" ")} aria-label="Site">
      <div className="flex items-center justify-end gap-6 px-4 py-4">
        <ul className="hidden lg:flex items-center gap-6">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={itemClasses(item.href, false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          ref={buttonRef}
          type="button"
          className="lg:hidden inline-flex items-center justify-center p-3 text-ink-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          <MenuIcon open={open} />
        </button>
      </div>

      {open ? (
        <div
          aria-hidden="true"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-sm lg:hidden"
        />
      ) : null}

      <ul
        ref={menuRef}
        id={menuId}
        className={[
          open ? "flex" : "hidden",
          "absolute inset-x-0 top-full z-50 w-full flex-col items-center gap-2 border border-line bg-surface p-4 lg:hidden",
        ].join(" ")}
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={itemClasses(item.href, true)}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
