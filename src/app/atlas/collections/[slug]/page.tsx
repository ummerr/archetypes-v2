import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/site";
import SectionHeading from "@/components/shared/SectionHeading";
import ArchetypeMark from "@/components/shared/ArchetypeMark";
import PortraitGrid, { type PortraitCard } from "@/components/collections/PortraitGrid";
import { Prose } from "@/components/collections/Cited";
import {
  assertCollectionIntegrity,
  getCollection,
  getCollections,
  getDossier,
} from "@/lib/collections";
import { getExemplarRecord } from "@/lib/exemplars";
import { archetypeDisplayName, systemAccent } from "@/lib/resonance";

export function generateStaticParams() {
  return getCollections().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCollection(slug);
  if (!c) return {};
  return buildPageMetadata({
    title: `${c.title} — ${c.subtitle}`,
    description: c.inquiry,
    path: `/atlas/collections/${c.slug}`,
  });
}

const KICKER = "font-mono text-label tracking-kicker uppercase text-gold/80";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  assertCollectionIntegrity();

  const cards: PortraitCard[] = [];
  for (const family of collection.families) {
    for (const member of family.members) {
      const dossier = member.slug ? getDossier(member.slug) : undefined;
      if (!dossier) continue;
      cards.push({
        slug: dossier.slug,
        name: getExemplarRecord(dossier.slug)?.exemplar.displayName ?? member.name,
        epithet: dossier.epithet,
        tension: dossier.tension,
        centralQuestion: dossier.centralQuestion,
        familyId: family.id,
        marks: dossier.readings.map((r) => {
          const { accent, name } = systemAccent(r.system);
          const label = `${name}: ${archetypeDisplayName(r.system, r.archetypeSlug)} (Atlas reading)`;
          return (
            <span key={`${r.system}-${r.archetypeSlug}`} title={label} className="inline-flex">
              <ArchetypeMark system={r.system} slug={r.archetypeSlug} color={accent} title={label} />
            </span>
          );
        }),
      });
    }
  }
  const published = new Set(cards.map((c) => c.slug));

  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-20">
      <Link
        href="/atlas/exemplars"
        className="font-mono text-label tracking-kicker uppercase text-muted/80 hover:text-gold"
      >
        ← Exemplars
      </Link>
      <SectionHeading kicker="Collection" as="h1" className="mt-4">
        {collection.title}
        <span className="text-text-secondary/60"> — {collection.subtitle}</span>
      </SectionHeading>
      <p className="font-serif italic text-h3 leading-snug text-gold/90 max-w-3xl border-l-2 border-gold/40 pl-5 mb-10">
        {collection.inquiry}
      </p>
      <Prose paragraphs={collection.intro} className="mb-16" />

      <section className="mb-16">
        <h2 className={`${KICKER} mb-5`}>The portraits</h2>
        <PortraitGrid
          cards={cards}
          families={collection.families.map((f) => ({ id: f.id, title: f.title }))}
        />
      </section>

      {collection.essays.length > 0 && (
        <section className="mb-16">
          <h2 className={`${KICKER} mb-5`}>Comparative readings</h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {collection.essays.map((essay) => (
              <li key={essay.slug}>
                <Link
                  href={`/atlas/collections/${collection.slug}/essays/${essay.slug}`}
                  className="group block h-full rounded-sm border border-surface-light/40 p-5 hover:border-gold/60 transition-colors"
                >
                  <p className="font-serif text-h3 group-hover:text-gold transition-colors">
                    {essay.title}
                  </p>
                  <p className="font-serif italic text-body text-text-secondary/80 mt-2">
                    {essay.dek}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mb-16">
        <h2 className={`${KICKER} mb-5`}>Who gets to be a Titan?</h2>
        <div className="border-l-2 border-amber-500/40 pl-5">
          <Prose paragraphs={collection.caveat} />
        </div>
      </section>

      <section className="mb-10">
        <h2 className={`${KICKER} mb-3`}>The research roster</h2>
        <details>
          <summary className="cursor-pointer font-serif italic text-body text-text-secondary/85 hover:text-gold max-w-prose">
            Seven pathways through the collection, and the names in the queue. A name here is a
            line in a backlog, not a portrait: nothing is claimed about anyone until a dossier
            has been researched, argued against and published.
          </summary>
          <div className="mt-6 space-y-8">
            {collection.families.map((family) => (
              <div key={family.id}>
                <h3 className="font-serif text-h3">{family.title}</h3>
                <p className="font-serif italic text-body-sm text-text-secondary/75 max-w-prose mb-3">
                  {family.blurb}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {family.members.map((member) => {
                    const isPublished = member.slug && published.has(member.slug);
                    const base =
                      "inline-block rounded-sm border px-3 py-1.5 font-serif text-body-sm";
                    return (
                      <li key={member.name}>
                        {member.slug ? (
                          <Link
                            href={`/atlas/exemplars/${member.slug}`}
                            title={
                              isPublished
                                ? "Dossier published"
                                : "Already read by a tradition in the atlas; no dossier yet"
                            }
                            className={`${base} transition-colors hover:text-gold ${
                              isPublished
                                ? "border-gold/50 text-text-primary"
                                : "border-surface-light/50 hover:border-gold/60"
                            }`}
                          >
                            {member.name}
                            {isPublished && <span className="text-gold/80"> ·</span>}
                          </Link>
                        ) : (
                          <span className={`${base} border-surface-light/25 text-text-secondary/60`}>
                            {member.name}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </details>
      </section>
    </div>
  );
}
