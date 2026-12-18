export type ToolIconName = "figma" | "framer" | "adobe" | "useberry" | "miro";

const shapes: Record<ToolIconName, React.ReactNode> = {
  figma: (
    <>
      <circle cx="16" cy="9" r="6" />
      <circle cx="16" cy="23" r="6" />
      <circle cx="9" cy="16" r="6" />
      <circle cx="23" cy="16" r="6" />
    </>
  ),
  framer: <rect x="8" y="8" width="16" height="16" rx="2" transform="rotate(45 16 16)" />,
  adobe: <circle cx="16" cy="16" r="11" />,
  useberry: <path d="M16 4 19 13 28 16 19 19 16 28 13 19 4 16 13 13Z" />,
  miro: (
    <>
      <rect x="6" y="6" width="9" height="9" rx="2" />
      <rect x="17" y="6" width="9" height="9" rx="2" />
      <rect x="6" y="17" width="9" height="9" rx="2" />
      <rect x="17" y="17" width="9" height="9" rx="2" />
    </>
  ),
};

export function ToolIcon({ name, className }: { name: ToolIconName; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      {shapes[name]}
    </svg>
  );
}
