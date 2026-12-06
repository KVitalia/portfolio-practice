"use client";

import { useState } from "react";

const links = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
];

function CopyIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="9" y="9" width="11" height="11" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}

export function ContactChannels() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText("vital24@gmail.com");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contact-channels" className="w-full px-6 md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-lead text-ink-muted lg:w-1/4">Tell me about the project or just write</p>

        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-2">
            <a
              href="mailto:vital24@gmail.com"
              className="text-lead font-bold text-ink hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              vital24@gmail.com
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy mail"
              className="text-ink hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <CopyIcon className="size-6" />
            </button>
            <span role="status" className="text-caption text-ink-muted">
              {copied ? "Copied" : null}
            </span>
          </div>

          <div className="flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-body text-accent underline decoration-dotted underline-offset-4 hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <p className="bg-surface px-4 py-3 text-lead text-ink lg:whitespace-nowrap">
          I will respond within one business day
        </p>
      </div>
    </section>
  );
}
