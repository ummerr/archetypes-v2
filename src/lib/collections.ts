import { COLLECTIONS, PUBLISHED_DOSSIERS } from "@/data/collections";
import type {
  Collection,
  CollectionEssay,
  Dossier,
  FigureRelationship,
} from "@/data/collections/types";
import { getCanonicalExemplarBySlug } from "@/data/exemplars/canonical";
import { archetypeDisplayName } from "@/lib/resonance";
import { getExemplarRecord, traditionAppearances } from "@/lib/exemplars";
import { FEATURED_PORTRAITS } from "@/data/featured";

export function getCollections(): Collection[] {
  return COLLECTIONS;
}

export function getCollection(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getDossier(figureSlug: string): Dossier | undefined {
  return PUBLISHED_DOSSIERS.find((d) => d.slug === figureSlug);
}

export function getEssay(
  collectionSlug: string,
  essaySlug: string,
): { collection: Collection; essay: CollectionEssay } | undefined {
  const collection = getCollection(collectionSlug);
  const essay = collection?.essays.find((e) => e.slug === essaySlug);
  return collection && essay ? { collection, essay } : undefined;
}

export interface CollectionMembership {
  collection: Collection;
  familyTitle: string;
}

/** Every collection a figure belongs to. A figure may belong to several. */
export function collectionsForFigure(figureSlug: string): CollectionMembership[] {
  const out: CollectionMembership[] = [];
  for (const collection of COLLECTIONS) {
    for (const family of collection.families) {
      if (family.members.some((m) => m.slug === figureSlug)) {
        out.push({ collection, familyTitle: family.title });
        break;
      }
    }
  }
  return out;
}

export function relationshipsForFigure(figureSlug: string): FigureRelationship[] {
  return COLLECTIONS.flatMap((c) =>
    c.relationships.filter((r) => r.from.slug === figureSlug || r.to.slug === figureSlug),
  );
}

export function essaysForFigure(
  figureSlug: string,
): Array<{ collection: Collection; essay: CollectionEssay }> {
  return COLLECTIONS.flatMap((collection) =>
    collection.essays
      .filter((essay) => essay.figures.includes(figureSlug))
      .map((essay) => ({ collection, essay })),
  );
}

// ── Integrity ──────────────────────────────────────────────────────────────
// Collections reference three registries they do not own: canonical figures,
// archetypes, and each dossier's own evidence ledger. A dangling reference is
// a build failure, not a runtime surprise.

export function collectionIntegrityErrors(): string[] {
  const errors: string[] = [];
  const cite = /\[(e\d+)\]/g;

  for (const d of PUBLISHED_DOSSIERS) {
    const at = `dossier "${d.slug}"`;
    if (!getCanonicalExemplarBySlug(d.slug)) {
      errors.push(`${at}: no canonical exemplar entry — add one to data/exemplars/canonical.ts`);
    }
    const evidenceIds = new Set(d.evidence.map((e) => e.id));
    const sourceIds = new Set(d.sources.map((s) => s.id));
    if (evidenceIds.size !== d.evidence.length) errors.push(`${at}: duplicate evidence id`);
    if (sourceIds.size !== d.sources.length) errors.push(`${at}: duplicate source id`);

    for (const e of d.evidence) {
      if (e.sources.length === 0) errors.push(`${at}: evidence ${e.id} cites no source`);
      for (const s of e.sources) {
        if (!sourceIds.has(s)) errors.push(`${at}: evidence ${e.id} cites unknown source ${s}`);
      }
    }

    const needEvidence = (ids: string[], where: string) => {
      if (ids.length === 0) errors.push(`${at}: ${where} rests on no evidence`);
      for (const id of ids) {
        if (!evidenceIds.has(id)) errors.push(`${at}: ${where} cites unknown evidence ${id}`);
      }
    };

    for (const r of d.readings) {
      const where = `reading ${r.system}/${r.archetypeSlug}`;
      if (!archetypeDisplayName(r.system, r.archetypeSlug)) {
        errors.push(`${at}: ${where} — archetype does not exist`);
      }
      needEvidence(r.evidence, where);
    }
    for (const s of d.shadow) {
      const where = `shadow episode ${s.system}/${s.archetypeSlug}`;
      if (!archetypeDisplayName(s.system, s.archetypeSlug)) {
        errors.push(`${at}: ${where} — archetype does not exist`);
      }
      needEvidence(s.evidence, where);
    }
    for (const mirror of d.mirrors) {
      if (!getExemplarRecord(mirror.slug)) {
        errors.push(`${at}: mythic mirror "${mirror.slug}" is not a figure in the atlas`);
      }
    }

    const prose = [
      ...d.opening.paragraphs,
      ...d.acts.flatMap((a) => a.paragraphs),
      ...d.person,
      ...d.gift,
      ...d.cost,
      ...d.counterReading,
      ...d.divergence,
      ...d.unresolved,
    ];
    for (const p of prose) {
      for (const match of p.matchAll(cite)) {
        if (!evidenceIds.has(match[1])) {
          errors.push(`${at}: prose cites unknown evidence ${match[1]}`);
        }
      }
    }
    if (d.counterReading.length === 0) errors.push(`${at}: counter-reading is mandatory`);
    if (d.adversarial.length === 0) errors.push(`${at}: no adversarial review recorded`);
  }

  for (const c of COLLECTIONS) {
    for (const family of c.families) {
      for (const member of family.members) {
        if (member.slug && !getExemplarRecord(member.slug)) {
          errors.push(
            `collection "${c.slug}": member "${member.name}" points at "${member.slug}", which is not a figure`,
          );
        }
      }
    }
    for (const essay of c.essays) {
      for (const slug of essay.figures) {
        if (!getExemplarRecord(slug)) {
          errors.push(`essay "${essay.slug}": figure "${slug}" is not in the atlas`);
        }
      }
      if (essay.againstTheFrame.length === 0) {
        errors.push(`essay "${essay.slug}": must say how it strains the framework`);
      }
    }
    for (const r of c.relationships) {
      for (const end of [r.from, r.to]) {
        if (end.slug && !getExemplarRecord(end.slug)) {
          errors.push(`relationship ${r.from.name} → ${r.to.name}: "${end.slug}" is not a figure`);
        }
      }
      if (r.citations.length === 0) {
        errors.push(`relationship ${r.from.name} → ${r.to.name}: undocumented`);
      }
    }
  }
  // The home page's featured rotation is a hand-kept copy; hold it to its sources.
  for (const f of FEATURED_PORTRAITS) {
    const at = `featured "${f.slug}"`;
    const record = getExemplarRecord(f.slug);
    if (!record) {
      errors.push(`${at}: not a figure`);
      continue;
    }
    if (f.kind === "dossier") {
      const d = PUBLISHED_DOSSIERS.find((x) => x.slug === f.slug);
      if (!d) errors.push(`${at}: no published dossier`);
      else {
        if (d.epithet !== f.epithet) errors.push(`${at}: epithet differs from the dossier`);
        if (d.centralQuestion !== f.question) errors.push(`${at}: question differs from the dossier`);
      }
    } else {
      const n = new Set(traditionAppearances(record).map((a) => a.system)).size;
      if (n !== f.traditions) errors.push(`${at}: read by ${n} traditions, card says ${f.traditions}`);
    }
  }
  return errors;
}

let checked = false;
/** Called by every collection route; throws during prerender if data is broken. */
export function assertCollectionIntegrity(): void {
  if (checked) return;
  const errors = collectionIntegrityErrors();
  if (errors.length > 0) {
    throw new Error(`Collection integrity:\n  - ${errors.join("\n  - ")}`);
  }
  checked = true;
}
