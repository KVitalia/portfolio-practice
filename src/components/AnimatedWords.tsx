import { Fragment } from "react";

type AnimatedWordsProps = {
  text: string;
  className?: string;
};

/**
 * Splits `text` into words, each wrapped in its own span tagged `data-reveal-word`
 * so `useFirstScreenReveal` can stagger them in. Each word starts hidden
 * (`opacity-0 translate-y-4`) directly in the server-rendered markup, so the
 * title never flashes fully visible before the reveal animation runs.
 */
export function AnimatedWords({ text, className }: AnimatedWordsProps) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span className="inline-block translate-y-4 opacity-0" data-reveal-word>
            {word}
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
