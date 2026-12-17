"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";

export interface PortraitCard {
  slug: string;
  name: string;
  epithet: string;
  tension: string;
  centralQuestion: string;
  familyId: string;
  /** Server-rendered archetype marks for the dossier's readings. */
  marks: ReactNode;
}

interface Props {
  cards: PortraitCard[];
  families: Array<{ id: string; title: string }>;
}

export default function PortraitGrid({ cards, families }: Props) {
  const [query, setQuery] = useState("");
  const [family, setFamily] = useState<string>("all");

  const present = families.filter((f) => cards.some((c) => c.familyId === f.id));
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cards.filter((c) => {
      if (family !== "all" && c.familyId !== family) return false;
      if (!q) return true;
      return [c.name, c.epithet, c.tension, c.centralQuestion].some((t) =>
        t.toLowerCase().includes(q),
      );
    });
  }, [cards, query, family]);

  return (
    <div>
      <div className="flex flex-wrap gap-3 items-baseline mb-6">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search portraits…"
          aria-label="Search portraits by name, title or tension"
          className="flex-1 min-w-[200px] bg-transparent border border-surface-light/40 rounded-sm px-3 py-2 font-serif text-body focus:outline-none focus:border-gold/50"
        />
        {present.length > 1 && (
          <div className="flex flex-wrap gap-1 font-mono text-label tracking-kicker uppercase">
            {[{ id: "all", title: "All" }, ...present].map((f) => (
              <button
                key={f.id}
                onClick={() => setFamily(f.id)}
                aria-pressed={family === f.id}
                className={`px-3 py-2 rounded-sm border ${
                  family === f.id
                    ? "border-gold text-gold"
                    : "border-surface-light/40 hover:border-gold/60"
                }`}
              >
                {f.title.replace(/^The /, "")}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 && (
        <p className="italic text-text-secondary/70">No portraits match.</p>
      )}

      <ul className="grid md:grid-cols-2 gap-4">
        {filtered.map((c) => (
          <li key={c.slug}>
            <Link
              href={`/atlas/exemplars/${c.slug}`}
              className="group flex flex-col h-full rounded-sm border border-gold/25 bg-surface-light/5 p-6 hover:border-gold/70 transition-colors"
            >
              <p className="font-mono text-kicker tracking-kicker uppercase text-text-secondary/60 mb-2">
                {c.epithet} · {c.tension}
              </p>
              <p className="font-serif text-h2 leading-tight group-hover:text-gold transition-colors">
                {c.name}
              </p>
              <p className="font-serif italic text-body-lg leading-snug text-text-secondary/90 mt-3 mb-5">
                {c.centralQuestion}
              </p>
              <div className="mt-auto flex items-center gap-2 flex-wrap">{c.marks}</div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
