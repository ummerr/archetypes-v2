import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CANONICAL_EXEMPLARS } from "@/data/exemplars/canonical";
import {
  getExemplarIndex,
  getExemplarRecord,
  resolveExemplarClusters,
  traditionAppearances,
  type ExemplarClusterResolution,
  type ExemplarRecord,
} from "@/lib/exemplars";
import { archetypeDisplayName, archetypeHref, systemAccent } from "@/lib/resonance";
import { buildPageMetadata } from "@/lib/site";
import SectionHeading from "@/components/shared/SectionHeading";
import { SYSTEMS } from "@/data/systems";
import {
  assertCollectionIntegrity,
  collectionsForFigure,
  essaysForFigure,
  getDossier,
  relationshipsForFigure,
} from "@/lib/collections";
import {
  DossierAfter,
  DossierNarrative,
  DossierReadings,
  DossierTitle,
} from "@/components/collections/DossierView";
import ClusterTotem from "@/components/viz/ClusterTotem";
import {
  CLUSTER_AXES,
  STAGES,
  AFFECTS,
  STANCES,
  STAGE_LABELS,
  AFFECT_LABELS,
  AFFECT_ACCENT,
  STANCE_LABELS,
  type Affect,
  type Stance,
} from "@/data/atlas-lens-axes";

export function generateStaticParams() {
  return getExemplarIndex().map((r) => ({ slug: r.exemplar.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const record = getExemplarRecord(slug);
  if (!record) return {};
  const uniqueSystems = new Set(traditionAppearances(record).map((a) => a.system));
  const dossier = getDossier(slug);
  return buildPageMetadata({
    title: dossier
      ? `${record.exemplar.displayName} — ${dossier.epithet}`
      : record.exemplar.displayName,
    description:
      dossier?.summary ??
      record.exemplar.editorialNote ??
      `How ${uniqueSystems.size} tradition${
        uniqueSystems.size === 1 ? "" : "s"
      } read ${record.exemplar.displayName}.`,
    path: `/atlas/exemplars/${record.exemplar.slug}`,
  });
}

export default async function ExemplarDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const record = getExemplarRecord(slug);
  if (!record) {
    const bare = CANONICAL_EXEMPLARS.find((e) => e.slug === slug);
    if (!bare) notFound();
    return (
      <div className="max-w-3xl mx-auto px-6 md:px-10 py-20">
        <Link
          href="/atlas/exemplars"
          className="font-mono text-label tracking-kicker uppercase text-muted/80 hover:text-gold"
        >
          ← Exemplars
        </Link>
        <SectionHeading kicker="Exemplar" as="h1">
          {bare.displayName}
        </SectionHeading>
        <p className="italic text-text-secondary/80 mt-4">
          No tradition in this atlas currently reads this exemplar. The registry keeps the slot
          open for future canonicalization.
        </p>
      </div>
    );
  }

  assertCollectionIntegrity();
  const dossier = getDossier(slug);
  const memberships = collectionsForFigure(slug);
  const essays = essaysForFigure(slug);
  const traditional = traditionAppearances(record);
  // A dossier's editorial readings are placed on the lenses only on the
  // figure's own page, and the page says so. Everywhere else, only the
  // traditions' own readings count.
  const clusters = resolveExemplarClusters(record, { include: dossier ? "all" : "tradition" });
  const dominantCluster = pickDominantCluster(clusters);
  const stages = collectAxis(clusters, "stage");
  const affects = collectAxis(clusters, "affect");
  const stancesSet = collectAxis(clusters, "stance");
  const holdsTension = stancesSet.size > 1 || affects.size > 1;
  const neighbors = computeNeighbors(record, clusters);
  const uniqueSystems = new Set(traditional.map((a) => a.system));
  const systemCount = SYSTEMS.filter((s) => s.status === "live").length;

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10 py-20">
      <Link
        href="/atlas/exemplars"
        className="font-mono text-label tracking-kicker uppercase text-muted/80 hover:text-gold"
      >
        ← Exemplars
      </Link>

      <div className="mt-4 flex items-start gap-5 flex-wrap">
        {dominantCluster && (
          <div
            className="shrink-0 mt-1"
            aria-hidden
            style={{ width: 72, height: 72 }}
          >
            <ClusterTotem id={dominantCluster.clusterId} size="md" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <SectionHeading kicker="Exemplar" as="h1">
            {record.exemplar.displayName}
          </SectionHeading>
          <p className="font-mono text-label tracking-kicker uppercase text-text-secondary/60 mt-2">
            {record.exemplar.kind} · read by {uniqueSystems.size} of {systemCount} traditions
            {dossier && " · Atlas dossier"}
          </p>
          {memberships.length > 0 && (
            <ul className="flex flex-wrap gap-2 mt-3">
              {memberships.map((m) => (
                <li key={m.collection.slug}>
                  <Link
                    href={`/atlas/collections/${m.collection.slug}`}
                    className="inline-block rounded-sm border border-gold/30 px-2.5 py-1 font-mono text-kicker tracking-label uppercase text-gold/85 hover:border-gold"
                  >
                    {m.collection.title} · {m.familyTitle}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {record.exemplar.editorialNote && !dossier && (
        <p className="font-serif italic text-base text-text-secondary/85 max-w-2xl mt-6 mb-10">
          {record.exemplar.editorialNote}
        </p>
      )}

      {dossier && (
        <>
          <DossierTitle dossier={dossier} />
          <DossierNarrative dossier={dossier} />
        </>
      )}

      <section id="readings" className="mt-10 mb-12 scroll-mt-24">
        <p className="font-mono text-label tracking-kicker uppercase text-gold/80 mb-4">
          How each tradition reads them
        </p>
        {traditional.length === 0 && (
          <p className="font-serif italic text-body-sm text-text-secondary/75 max-w-prose">
            No tradition’s own literature or practitioner community in this atlas reads{" "}
            {record.exemplar.displayName}. Every reading below is the atlas’s own.
          </p>
        )}
        <ul className="space-y-3">
          {traditional.map((app) => {
            const { accent, name: systemName } = systemAccent(app.system);
            const archetypeName =
              archetypeDisplayName(app.system, app.archetypeSlug) ?? app.archetypeSlug;
            return (
              <li
                key={`${app.system}-${app.archetypeSlug}`}
                className="rounded-sm border p-4"
                style={{ borderColor: `${accent}35` }}
              >
                <div className="flex items-baseline justify-between gap-3 mb-2 flex-wrap">
                  <div>
                    <p
                      className="font-mono text-label tracking-kicker uppercase"
                      style={{ color: accent }}
                    >
                      {systemName}
                    </p>
                    <Link
                      href={archetypeHref(app.system, app.archetypeSlug)}
                      className="font-serif text-body-lg font-medium hover:underline underline-offset-4 decoration-1"
                      style={{ color: accent }}
                    >
                      {archetypeName}
                    </Link>
                  </div>
                  {app.source && (
                    <p className="font-mono text-kicker tracking-label uppercase text-text-secondary/55">
                      {app.source}
                    </p>
                  )}
                </div>
                <p className="text-body-sm text-text-primary/88 leading-relaxed italic">{app.note}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {dossier && <DossierReadings dossier={dossier} />}

      {clusters.length > 0 && (
        <section className="mb-12">
          <p className="font-mono text-label tracking-kicker uppercase text-gold/80 mb-4">
            Where they sit on the lenses
          </p>
          {dossier && (
            <p className="font-serif italic text-body-sm text-text-secondary/75 mb-4 max-w-prose">
              Derived mechanically from the readings above, the atlas’s editorial ones included.
              The lenses place readings, not a person: they show which registers the
              interpretations draw on, and inherit all of their uncertainty.
            </p>
          )}
          <div className="rounded-sm border border-surface-light/40 p-5 space-y-4">
            <AxisRow
              label="Stage"
              values={STAGES}
              active={stages}
              labels={STAGE_LABELS}
            />
            <AxisRow
              label="Affect"
              values={AFFECTS}
              active={affects}
              labels={AFFECT_LABELS}
              colorOf={(v) => AFFECT_ACCENT[v as Affect]}
            />
            <AxisRow
              label="Stance"
              values={STANCES}
              active={stancesSet}
              labels={STANCE_LABELS}
            />
          </div>
        </section>
      )}

      {clusters.length > 0 && (
        <section className="mb-12">
          <p className="font-mono text-label tracking-kicker uppercase text-gold/80 mb-4">
            Cluster coalescence
          </p>
          <p className="font-serif italic text-body-sm text-text-secondary/75 mb-5 max-w-prose">
            The archetypal tags above resolve into {clusters.length} cluster
            {clusters.length === 1 ? "" : "s"}. Each cluster reads the exemplar in its own
            vocabulary; where more than one cluster surfaces, the exemplar themself is holding a
            structural tension.
          </p>
          <ul className="flex flex-wrap gap-2 mb-6">
            {clusters.map((c) => {
              const ax = CLUSTER_AXES[c.clusterId];
              return (
                <li key={c.clusterId}>
                  <Link
                    href={`/atlas/cluster/${c.clusterId}`}
                    className="inline-block rounded-sm border border-gold/30 px-3 py-2 hover:border-gold"
                  >
                    <span className="font-serif text-body-sm block">{c.clusterTheme}</span>
                    {ax && (
                      <span className="font-mono text-kicker tracking-label uppercase text-text-secondary/60">
                        {STAGE_LABELS[ax.stage]} · {AFFECT_LABELS[ax.affect]} ·{" "}
                        {STANCE_LABELS[ax.stance]}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          {holdsTension && (
            <p className="font-serif italic text-body-sm text-amber-300/85 max-w-prose border-l-2 border-amber-500/40 pl-4">
              {record.exemplar.displayName} is read across{" "}
              {stancesSet.size > 1 && (
                <>
                  divergent stances ({Array.from(stancesSet).map((s) => STANCE_LABELS[s as Stance]).join(" vs. ")})
                </>
              )}
              {stancesSet.size > 1 && affects.size > 1 && " and "}
              {affects.size > 1 && (
                <>
                  divergent affect centers ({Array.from(affects).map((a) => AFFECT_LABELS[a as Affect]).join(" vs. ")})
                </>
              )}
              . The exemplar holds a tension their readers cannot — which is often why they endure.
            </p>
          )}
        </section>
      )}

      {dossier && (
        <DossierAfter dossier={dossier} relationships={relationshipsForFigure(slug)} />
      )}

      {essays.length > 0 && (
        <section className="mb-12">
          <p className="font-mono text-label tracking-kicker uppercase text-gold/80 mb-4">
            Read alongside others
          </p>
          <ul className="space-y-3">
            {essays.map(({ collection, essay }) => (
              <li key={essay.slug}>
                <Link
                  href={`/atlas/collections/${collection.slug}/essays/${essay.slug}`}
                  className="group block rounded-sm border border-surface-light/40 p-4 hover:border-gold/60 transition-colors"
                >
                  <span className="font-serif text-body-lg group-hover:text-gold transition-colors">
                    {essay.title}
                  </span>
                  <span className="block font-serif italic text-body-sm text-text-secondary/75">
                    {essay.dek}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {neighbors.length > 0 && (
        <section className="mb-10">
          <p className="font-mono text-label tracking-kicker uppercase text-gold/80 mb-4">
            Also read in this register
          </p>
          <ul className="space-y-4">
            {neighbors.map((n) => (
              <li key={n.clusterId}>
                <p className="font-serif text-body-sm italic text-text-secondary/75 mb-2">
                  {n.clusterTheme}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {n.exemplars.map((f) => (
                    <li key={f.slug}>
                      <Link
                        href={`/atlas/exemplars/${f.slug}`}
                        className="inline-block rounded-sm border border-surface-light/40 px-3 py-1.5 font-serif text-body-sm hover:border-gold/60 hover:text-gold transition-colors"
                      >
                        {f.displayName}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

// ── helpers ────────────────────────────────────────────────────────────────

function pickDominantCluster(
  clusters: ExemplarClusterResolution[],
): ExemplarClusterResolution | undefined {
  if (clusters.length === 0) return undefined;
  return clusters
    .slice()
    .sort((a, b) => b.appearances.length - a.appearances.length)[0];
}

function collectAxis<K extends "stage" | "affect" | "stance">(
  clusters: ExemplarClusterResolution[],
  key: K,
): Set<string> {
  const set = new Set<string>();
  for (const c of clusters) {
    const ax = CLUSTER_AXES[c.clusterId];
    if (ax) set.add(ax[key]);
  }
  return set;
}

interface NeighborGroup {
  clusterId: string;
  clusterTheme: string;
  exemplars: Array<{ slug: string; displayName: string }>;
}

function computeNeighbors(
  record: ExemplarRecord,
  clusters: ExemplarClusterResolution[],
): NeighborGroup[] {
  const all = getExemplarIndex();
  return clusters
    .map<NeighborGroup>((c) => {
      const others = all.filter((other) => {
        if (other.exemplar.slug === record.exemplar.slug) return false;
        return resolveExemplarClusters(other).some((rc) => rc.clusterId === c.clusterId);
      });
      others.sort(
        (a, b) =>
          traditionAppearances(b).length - traditionAppearances(a).length ||
          a.exemplar.displayName.localeCompare(b.exemplar.displayName),
      );
      return {
        clusterId: c.clusterId,
        clusterTheme: c.clusterTheme,
        exemplars: others.slice(0, 5).map((o) => ({
          slug: o.exemplar.slug,
          displayName: o.exemplar.displayName,
        })),
      };
    })
    .filter((g) => g.exemplars.length > 0);
}

interface AxisRowProps<T extends string> {
  label: string;
  values: readonly T[];
  active: Set<string>;
  labels: Record<T, string>;
  colorOf?: (v: T) => string;
}

function AxisRow<T extends string>({
  label,
  values,
  active,
  labels,
  colorOf,
}: AxisRowProps<T>) {
  return (
    <div className="flex items-baseline gap-4 flex-wrap">
      <p className="font-mono text-kicker tracking-kicker uppercase text-text-secondary/60 w-16 shrink-0">
        {label}
      </p>
      <ul className="flex flex-wrap gap-1.5">
        {values.map((v) => {
          const on = active.has(v);
          const color = colorOf?.(v);
          return (
            <li key={v}>
              <span
                className={`inline-block rounded-sm border px-2.5 py-1 font-mono text-kicker tracking-label uppercase transition-colors ${
                  on
                    ? "text-text-primary"
                    : "text-text-secondary/45 border-surface-light/30"
                }`}
                style={
                  on
                    ? {
                        borderColor: color ? `${color}99` : "rgba(201,184,132,0.7)",
                        background: color ? `${color}1f` : "rgba(201,184,132,0.08)",
                      }
                    : undefined
                }
              >
                {labels[v]}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
