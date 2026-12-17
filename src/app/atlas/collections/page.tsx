import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/site";
import SectionHeading from "@/components/shared/SectionHeading";
import { getCollections, getDossier } from "@/lib/collections";

export const metadata: Metadata = buildPageMetadata({
  title: "Collections",
  description:
    "Editorial collections within the Figures of the atlas — curated sets of portraits read across the traditions.",
  path: "/atlas/collections",
});

export default function CollectionsIndexPage() {
  const collections = getCollections();
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10 py-20">
      <Link
        href="/atlas/exemplars"
        className="font-mono text-label tracking-kicker uppercase text-muted/80 hover:text-gold"
      >
        ← Exemplars
      </Link>
      <SectionHeading kicker="Atlas" as="h1" className="mt-4">
        Collections
      </SectionHeading>
      <p className="font-serif italic text-text-secondary/85 max-w-3xl mb-10">
        A collection gathers figures around a question. It adds no archetypes and changes no
        mapping; it is a way of reading the Figures together.
      </p>
      <ul className="space-y-4">
        {collections.map((c) => {
          const published = c.families
            .flatMap((f) => f.members)
            .filter((m) => m.slug && getDossier(m.slug)).length;
          return (
            <li key={c.slug}>
              <Link
                href={`/atlas/collections/${c.slug}`}
                className="group block rounded-sm border border-gold/30 p-6 hover:border-gold/70 transition-colors"
              >
                <p className="font-serif text-h2 group-hover:text-gold transition-colors">
                  {c.title}
                  <span className="text-text-secondary/60"> — {c.subtitle}</span>
                </p>
                <p className="font-serif italic text-body-lg text-text-secondary/85 mt-2 max-w-prose">
                  {c.inquiry}
                </p>
                <p className="font-mono text-kicker tracking-label uppercase text-text-secondary/55 mt-4">
                  {published} portrait{published === 1 ? "" : "s"} · {c.essays.length} essay
                  {c.essays.length === 1 ? "" : "s"}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
