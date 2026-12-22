import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/site";
import SectionHeading from "@/components/shared/SectionHeading";
import Link from "next/link";
import { getExemplarIndex, traditionAppearances, editorialAppearances } from "@/lib/exemplars";
import { collectionsForFigure, getCollections, getDossier } from "@/lib/collections";
import ExemplarIndexClient from "./ExemplarIndexClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Exemplars",
  description:
    "The exemplars the eight traditions read. A cross-system view of who gets tagged where — and what surviving translation looks like in practice.",
  path: "/atlas/exemplars",
});

export default function ExemplarsIndexPage() {
  const records = getExemplarIndex();
  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-20">
      <SectionHeading kicker="Atlas" as="h1">
        Exemplars
      </SectionHeading>
      <p className="font-serif italic text-text-secondary/85 max-w-3xl mb-4">
        The people each tradition chooses to illustrate its archetypes. An exemplar that appears in
        three systems is a teaching case for resonance; one that appears in one is a teaching case
        for a tradition&apos;s specific lens.
      </p>
      <p className="font-serif italic text-text-secondary/70 max-w-3xl mb-10 text-body-sm">
        {records.length} exemplars drawn from every per-system file. Names that appear across
        multiple traditions are merged by hand so one card collects every reading.
      </p>
      <ul className="flex flex-wrap gap-3 mb-10">
        {getCollections().map((c) => (
          <li key={c.slug}>
            <Link
              href={`/atlas/collections/${c.slug}`}
              className="group inline-flex items-baseline gap-3 rounded-sm border border-gold/30 px-4 py-2.5 hover:border-gold/70 transition-colors"
            >
              <span className="font-mono text-kicker tracking-kicker uppercase text-gold/75">
                Collection
              </span>
              <span className="font-serif text-body group-hover:text-gold transition-colors">
                {c.title} — {c.subtitle}
              </span>
              <span aria-hidden className="text-gold/70">→</span>
            </Link>
          </li>
        ))}
      </ul>
      <ExemplarIndexClient
        records={records.map((r) => ({
          slug: r.exemplar.slug,
          displayName: r.exemplar.displayName,
          kind: r.exemplar.kind,
          editorialNote: getDossier(r.exemplar.slug)?.summary ?? r.exemplar.editorialNote,
          // Only the traditions' own readings count toward "read by N".
          systems: Array.from(new Set(traditionAppearances(r).map((a) => a.system))),
          editorialSystems: Array.from(new Set(editorialAppearances(r).map((a) => a.system))),
          hasDossier: Boolean(getDossier(r.exemplar.slug)),
          collections: collectionsForFigure(r.exemplar.slug).map((m) => ({
            slug: m.collection.slug,
            title: m.collection.title,
          })),
          mediums: Array.from(
            new Set(r.appearances.map((a) => a.medium).filter((m): m is string => Boolean(m))),
          ),
        }))}
      />
    </div>
  );
}
