import {
  CANONICAL_EXEMPLARS,
  type ExemplarEntry,
  type ExemplarKind,
} from "@/data/exemplars/canonical";
import type { ConfidenceTier, SystemId } from "@/data/resonance";
import { PUBLISHED_DOSSIERS } from "@/data/collections";
import { allExemplarsForSystem, type AnyExemplar } from "@/lib/cluster-exemplars";
import { clustersForArchetype } from "@/lib/axes";

/** Who made the reading.
 *  - `tradition`: drawn from a per-system exemplars file — the tradition's own
 *    literature or its practitioner community.
 *  - `editorial`: an Atlas-authored case-study reading from a collection
 *    dossier. Never attributed to a canonical author, never above `moderate`. */
export type AppearanceProvenance = "tradition" | "editorial";

export interface ExemplarAppearance {
  system: SystemId;
  archetypeSlug: string;
  name: string;
  note: string;
  source?: string;
  medium?: string;
  kind: ExemplarKind;
  provenance: AppearanceProvenance;
  /** Editorial readings only: confidence in the interpretation. */
  confidence?: ConfidenceTier;
}

export interface ExemplarRecord {
  exemplar: ExemplarEntry;
  appearances: ExemplarAppearance[];
}

const SYSTEMS: SystemId[] = [
  "jungian",
  "enneagram",
  "kwml",
  "mbti",
  "heros-journey",
  "tarot",
  "astrology",
  "chakras",
];

let cache: ExemplarRecord[] | undefined;

function normalizeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripParentheticals(name: string): string {
  return name.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
}

function slugify(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface Resolution {
  slug: string;
  displayName: string;
  canonical?: ExemplarEntry;
}

function buildResolver() {
  const bySlug = new Map<string, ExemplarEntry>();
  const aliases: Array<{ entry: ExemplarEntry; norm: string }> = [];
  for (const entry of CANONICAL_EXEMPLARS) {
    bySlug.set(entry.slug, entry);
    for (const alias of entry.aliases) {
      aliases.push({ entry, norm: normalizeName(alias) });
    }
  }

  return function resolve(rawName: string): Resolution {
    const norm = normalizeName(rawName);
    for (const { entry, norm: aliasNorm } of aliases) {
      if (
        aliasNorm === norm ||
        norm.startsWith(aliasNorm) ||
        aliasNorm.startsWith(norm)
      ) {
        return { slug: entry.slug, displayName: entry.displayName, canonical: entry };
      }
    }
    const cleaned = stripParentheticals(rawName);
    const slug = slugify(cleaned);
    const collide = bySlug.get(slug);
    if (collide) {
      return { slug: collide.slug, displayName: collide.displayName, canonical: collide };
    }
    return { slug, displayName: cleaned };
  };
}

function buildIndex(): ExemplarRecord[] {
  const flat: Array<AnyExemplar & { archetypeSlug: string; system: SystemId }> = [];
  for (const s of SYSTEMS) {
    flat.push(...allExemplarsForSystem(s));
  }

  const resolve = buildResolver();
  const bySlugCanonical = new Map(CANONICAL_EXEMPLARS.map((e) => [e.slug, e]));

  interface Bucket {
    entry: ExemplarEntry;
    appearances: ExemplarAppearance[];
    seen: Set<string>;
  }
  const buckets = new Map<string, Bucket>();

  for (const raw of flat) {
    const { slug, displayName, canonical } = resolve(raw.name);

    let bucket = buckets.get(slug);
    if (!bucket) {
      const entry: ExemplarEntry = canonical ?? {
        slug,
        displayName,
        kind: raw.kind,
        aliases: [displayName],
      };
      bucket = { entry, appearances: [], seen: new Set() };
      buckets.set(slug, bucket);
    }

    const dedupe = `${raw.system}::${raw.archetypeSlug}`;
    if (bucket.seen.has(dedupe)) continue;
    bucket.seen.add(dedupe);
    bucket.appearances.push({
      system: raw.system,
      archetypeSlug: raw.archetypeSlug,
      name: raw.name,
      note: raw.note,
      source: raw.source,
      medium: raw.kind === "cultural" ? raw.medium : undefined,
      kind: raw.kind,
      provenance: "tradition",
    });
  }

  // Editorial readings from published collection dossiers. These resolve by
  // canonical slug (never by name-matching) and are tagged so no surface can
  // mistake them for a tradition's own attribution.
  for (const dossier of PUBLISHED_DOSSIERS) {
    const canonical = bySlugCanonical.get(dossier.slug);
    if (!canonical) continue; // reported by collectionIntegrityErrors()
    let bucket = buckets.get(dossier.slug);
    if (!bucket) {
      bucket = { entry: canonical, appearances: [], seen: new Set() };
      buckets.set(dossier.slug, bucket);
    }
    for (const reading of dossier.readings) {
      const dedupe = `editorial::${reading.system}::${reading.archetypeSlug}`;
      if (bucket.seen.has(dedupe)) continue;
      bucket.seen.add(dedupe);
      bucket.appearances.push({
        system: reading.system,
        archetypeSlug: reading.archetypeSlug,
        name: canonical.displayName,
        note: reading.claim,
        source: "Atlas editorial reading",
        kind: canonical.kind,
        provenance: "editorial",
        confidence: reading.confidence,
      });
    }
  }

  return Array.from(buckets.values()).map((b) => ({
    exemplar: b.entry,
    appearances: b.appearances,
  }));
}

export function getExemplarIndex(): ExemplarRecord[] {
  if (!cache) cache = buildIndex();
  return cache;
}

export function getExemplarRecord(slug: string): ExemplarRecord | undefined {
  return getExemplarIndex().find((r) => r.exemplar.slug === slug);
}

export interface ExemplarClusterResolution {
  clusterId: string;
  clusterTheme: string;
  appearances: ExemplarAppearance[];
}

export function traditionAppearances(record: ExemplarRecord): ExemplarAppearance[] {
  return record.appearances.filter((a) => a.provenance === "tradition");
}

export function editorialAppearances(record: ExemplarRecord): ExemplarAppearance[] {
  return record.appearances.filter((a) => a.provenance === "editorial");
}

/** Cluster-coalesce an exemplar's appearances. A cluster surfaces if at least
 *  one of the exemplar's archetype-tags maps to it.
 *
 *  By default only the traditions' own readings count. A figure's own detail
 *  page may pass `include: "all"` to place Atlas editorial readings on the
 *  lenses too — and must then say that it has done so. */
export function resolveExemplarClusters(
  record: ExemplarRecord,
  opts: { include?: "tradition" | "all" } = {},
): ExemplarClusterResolution[] {
  const pool =
    opts.include === "all" ? record.appearances : traditionAppearances(record);
  const byCluster = new Map<string, ExemplarClusterResolution>();
  for (const app of pool) {
    const clusters = clustersForArchetype(app.system, app.archetypeSlug);
    for (const c of clusters) {
      const existing = byCluster.get(c.id);
      if (existing) existing.appearances.push(app);
      else
        byCluster.set(c.id, {
          clusterId: c.id,
          clusterTheme: c.theme,
          appearances: [app],
        });
    }
  }
  return Array.from(byCluster.values());
}
