import { Fragment } from "react";

/** Renders dossier prose. `[e12]` tokens become superscript links into the
 *  page's evidence ledger, so every factual sentence is one click from its
 *  source. `*…*` is italic. Nothing else is interpreted. */
export default function Cited({ text }: { text: string }) {
  const parts = text.split(/(\[e\d+\]|\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        const cite = /^\[(e\d+)\]$/.exec(part);
        if (cite) {
          const n = cite[1].slice(1);
          return (
            <sup key={i} className="font-mono text-[0.62em] leading-none">
              <a
                href={`#ev-${cite[1]}`}
                className="text-gold/80 hover:text-gold px-[1px] no-underline"
                aria-label={`Evidence ${n}`}
              >
                {n}
              </a>
            </sup>
          );
        }
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) {
          return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

export function Prose({ paragraphs, className = "" }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={`space-y-4 max-w-prose ${className}`}>
      {paragraphs.map((p, i) => (
        <p key={i} className="font-serif text-body-lg leading-relaxed text-text-primary/90">
          <Cited text={p} />
        </p>
      ))}
    </div>
  );
}
