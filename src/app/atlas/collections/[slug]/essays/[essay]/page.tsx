import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/site";
import SectionHeading from "@/components/shared/SectionHeading";
import Cited from "@/components/collections/Cited";
import { assertCollectionIntegrity, getCollections, getEssay } from "@/lib/collections";
import { getExemplarRecord } from "@/lib/exemplars";

export function generateStaticParams() {
  return getCollections().flatMap((c) =>
    c.essays.map((e) => ({ slug: c.slug, essay: e.slug })),
  );
}

type Params = Promise<{ slug: string; essay: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, essay: essaySlug } = await params;
  const found = getEssay(slug, essaySlug);
  if (!found) return {};
  return buildPageMetadata({
    title: `${found.essay.title} — ${found.collection.title}`,
    description: found.essay.dek,
    path: `/atlas/collections/${slug}/essays/${essaySlug}`,
  });
}

function Body({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4 max-w-prose">
      {paragraphs.map((p, i) =>
        p.startsWith("## ") ? (
          <h2 key={i} className="font-serif text-h3 pt-6">
            {p.slice(3)}
          </h2>
        ) : (
          <p key={i} className="font-serif text-body-lg leading-relaxed text-text-primary/90">
            <Cited text={p} />
          </p>
        ),
      )}
    </div>
  );
}

export default async function EssayPage({ params }: { params: Params }) {
  const { slug, essay: essaySlug } = await params;
  const found = getEssay(slug, essaySlug);
  if (!found) notFound();
  assertCollectionIntegrity();
  const { collection, essay } = found;

  return (
    <article className="max-w-3xl mx-auto px-6 md:px-10 py-20">
      <Link
        href={`/atlas/collections/${collection.slug}`}
        className="font-mono text-label tracking-kicker uppercase text-muted/80 hover:text-gold"
      >
        ← {collection.title}
      </Link>
      <SectionHeading kicker="Comparative reading" as="h1" className="mt-4">
        {essay.title}
      </SectionHeading>
      <p className="font-serif italic text-h3 leading-snug text-text-secondary/90 mb-6">
        {essay.dek}
      </p>
      <ul className="flex flex-wrap gap-2 mb-12">
        {essay.figures.map((f) => (
          <li key={f}>
            <Link
              href={`/atlas/exemplars/${f}`}
              className="inline-block rounded-sm border border-surface-light/40 px-3 py-1.5 font-serif text-body-sm hover:border-gold/60 hover:text-gold transition-colors"
            >
              {getExemplarRecord(f)?.exemplar.displayName ?? f}
            </Link>
          </li>
        ))}
      </ul>

      <Body paragraphs={essay.body} />

      <section className="mt-14 border-l-2 border-amber-500/40 pl-5">
        <h2 className="font-mono text-label tracking-kicker uppercase text-amber-300/85 mb-4">
          Against the frame
        </h2>
        <Body paragraphs={essay.againstTheFrame} />
      </section>

      <section className="mt-14">
        <h2 className="font-mono text-label tracking-kicker uppercase text-gold/80 mb-3">
          Sources
        </h2>
        <p className="font-serif italic text-body-sm text-text-secondary/75 mb-3 max-w-prose">
          Biographical claims are sourced in each figure’s evidence ledger; the works below are
          those the essay draws on directly.
        </p>
        <ul className="space-y-1 font-mono text-kicker text-text-secondary/65">
          {essay.citations.map((c, i) => (
            <li key={i}>
              {typeof c === "string" ? (
                c
              ) : (
                <a href={c.href} className="hover:text-gold underline underline-offset-2" rel="noreferrer">
                  {c.text}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
