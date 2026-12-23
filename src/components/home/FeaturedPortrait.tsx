"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { FEATURED_PORTRAITS, featuredIndexAt } from "@/data/featured";

const subscribe = () => () => {};

/**
 * One portrait, changed weekly. Leads with the question rather than the person.
 * The server renders the first entry; the client swaps to this week's after
 * hydration, so the static page never disagrees with itself.
 */
export default function FeaturedPortrait({ light }: { light: boolean }) {
  const index = useSyncExternalStore(
    subscribe,
    () => featuredIndexAt(Date.now()),
    () => 0,
  );
  const p = FEATURED_PORTRAITS[index];
  const isDossier = p.kind === "dossier";

  return (
    <div className="max-w-6xl mx-auto mt-16 md:mt-20">
      <p className="font-mono text-kicker tracking-display uppercase text-muted text-center mb-6 md:mb-8">
        <span className="inline-block w-6 h-px bg-current align-middle mr-3" />
        This week&rsquo;s portrait
        <span className="inline-block w-6 h-px bg-current align-middle ml-3" />
      </p>
      <Link
        href={`/atlas/exemplars/${p.slug}`}
        className="group block border-y border-surface-light/25 p-6 sm:p-8 md:p-12 transition-colors duration-500 hover:bg-gold/[0.04]"
      >
        <p className="font-mono text-kicker tracking-display text-gold/90 uppercase mb-4 md:mb-5">
          {isDossier ? "The Titans · An Atlas dossier" : "Figures · Read across the traditions"}
        </p>
        <h2
          className={`font-serif italic text-h2 md:text-3xl leading-display font-medium tracking-tight mb-5 max-w-4xl ${
            light ? "text-text-primary" : "text-gold glow-text-subtle"
          }`}
        >
          {p.question}
        </h2>
        <p className="font-serif text-body text-text-primary mb-2">
          {p.name}
          {isDossier && <span className="text-text-secondary/80"> — {p.epithet}</span>}
        </p>
        <p className="font-serif italic text-body text-text-secondary/80 leading-article mb-5 max-w-prose">
          {isDossier
            ? "An editorial reading of a documented life, with its evidence and the strongest case against it. Provisional: not every source has been checked."
            : `Read by ${p.traditions} of the atlas's traditions, each in its own vocabulary.`}
        </p>
        <span className="inline-flex items-center gap-2 font-mono text-label tracking-kicker uppercase text-gold group-hover:translate-x-0.5 transition-transform">
          Read the portrait
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </Link>
    </div>
  );
}
