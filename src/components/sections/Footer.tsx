const links = [
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "Resume", href: "#" },
];

export function Footer() {
  return (
    <footer id="footer" className="w-full px-6 pb-section text-center md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col items-center gap-4">
        <div className="w-full max-w-field border-t border-line" />

        <h3 className="mt-8 text-heading text-ink">Let&apos;s Connect</h3>

        <a
          href="mailto:vital24@gmail.com"
          className="text-lead text-ink hover:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          vital24@gmail.com
        </a>

        <div className="mt-2 flex items-center gap-6">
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
    </footer>
  );
}
