"use client";

import { AnimatedWords } from "../AnimatedWords";
import { ToolIcon, type ToolIconName } from "../ToolIcon";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useProximityScale } from "@/hooks/useProximityScale";

const tools: { name: string; icon: ToolIconName }[] = [
  { name: "Figma", icon: "figma" },
  { name: "Framer", icon: "framer" },
  { name: "Adobe Creative Suite", icon: "adobe" },
  { name: "Useberry", icon: "useberry" },
  { name: "Miro", icon: "miro" },
];

const scatter = ["rotate-2", "mt-6 -rotate-3", "rotate-1", "mt-8 -rotate-1", "mt-2 rotate-3"];

export function AboutToolsGrid() {
  const revealScope = useScrollReveal<HTMLDivElement>();
  const proximityScope = useProximityScale<HTMLDivElement>();

  return (
    <div
      ref={(el) => {
        revealScope.current = el;
        proximityScope.current = el;
      }}
      className="mx-auto grid w-full max-w-page grid-cols-1 items-start gap-8 md:grid-cols-5"
    >
      <h2 className="text-heading text-ink md:col-span-2">
        <AnimatedWords text="Tools I work with" />
      </h2>

      <ul data-reveal="items" className="grid grid-cols-2 gap-6 md:col-span-3 md:grid-cols-3">
        {tools.map((tool, index) => (
          <li
            key={tool.name}
            className={`flex flex-col items-center gap-3 opacity-0 ${scatter[index]}`}
          >
            <span data-proximity-icon className="inline-block text-accent">
              <ToolIcon name={tool.icon} className="size-12" />
            </span>
            <span className="text-caption text-ink-muted">{tool.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
