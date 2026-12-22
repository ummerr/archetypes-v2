// Editorial collections — a thin layer over the Figures registry.
//
// A collection is a curated set of canonical exemplar slugs plus, optionally,
// a long-form dossier per figure. It is NOT a ninth system: it adds no
// archetypes, no clusters, no quiz dimensions. Collection membership alone
// changes nothing about how a figure resolves on the atlas.
//
// The layer keeps three kinds of knowledge apart, and the types enforce it:
//
//   A. EvidenceRecord       — what is publicly documented (with sources and a
//                             status: established / reported / alleged …).
//   B. InterpretiveReading  — an Atlas-authored argument that an episode can
//                             be read through one tradition's archetype. Always
//                             editorial provenance; never canonical confidence.
//   C. Cross-system resonance — the existing grounded map. Untouched here.
//
// A reading (B) must cite evidence (A) and says what it cannot establish. It
// never inherits the confidence tier of a mapping in (C).

import type { ConfidenceTier, SystemId } from "@/data/resonance";

// ── Layer A — biographical evidence ────────────────────────────────────────

export type SourceKind =
  | "primary" // the subject's own words, filings, recorded interviews
  | "court-record"
  | "biography" // book-length, independently reported
  | "reporting" // journalism
  | "reference"; // institutional pages, encyclopedic finding aids

export interface DossierSource {
  id: string;
  citation: string;
  href?: string;
  kind: SourceKind;
}

/** How firmly the *event* is established. Distinct from interpretive confidence. */
export type EvidenceStatus =
  | "established" // court finding, filing, on-the-record, or uncontested multi-source
  | "reported" // credible reporting, not independently confirmed here
  | "self-reported" // the subject's own account of their life or motives
  | "alleged" // asserted in litigation or by a party; not adjudicated
  | "disputed"; // accounts materially conflict

export interface EvidenceRecord {
  id: string;
  /** Date of the event, not of the publication that reports it. */
  date: string;
  claim: string;
  status: EvidenceStatus;
  sources: string[];
  /** Legal outcome, later correction, or the conflicting account. */
  note?: string;
}

// ── Layer B — archetypal interpretation ────────────────────────────────────

/** Editorial readings may never claim more than `moderate`. */
export type EditorialConfidence = Extract<
  ConfidenceTier,
  "moderate" | "speculative" | "contested"
>;

export interface InterpretiveReading {
  system: SystemId;
  archetypeSlug: string;
  /** One-sentence interpretive claim, shown on the figure page. */
  claim: string;
  /** Evidence ids the reading rests on. Must be non-empty. */
  evidence: string[];
  /** The theoretical source for the archetype as used here. */
  theory: string;
  illuminates: string;
  cannotEstablish: string;
  alternative: string;
  confidence: EditorialConfidence;
}

/** A shadow reading is of an episode, never of a person. */
export interface ShadowEpisode {
  system: SystemId;
  archetypeSlug: string;
  /** The tradition's own shadow grammar, named (e.g. "bipolar — active pole"). */
  grammar: string;
  episode: string;
  evidence: string[];
  reading: string;
  limits: string;
}

export interface MythicMirror {
  /** Canonical exemplar slug of an existing figure. */
  slug: string;
  similarity: string;
  difference: string;
  reveals: string;
  misleads: string;
}

// ── Dossier ────────────────────────────────────────────────────────────────

export interface DossierAct {
  title: string;
  years: string;
  /** Prose. `[e12]` tokens link to the evidence ledger. */
  paragraphs: string[];
}

export interface AdversarialNote {
  objection: string;
  resolution: string;
  /** True when the objection survives and is kept as open dissent. */
  unresolved?: boolean;
}

export interface Dossier {
  /** Canonical exemplar slug. */
  slug: string;
  /** Editorial epithet — a working title, not an archetype. */
  epithet: string;
  /** The tension the portrait is organised around: "sovereignty versus domination". */
  tension: string;
  centralQuestion: string;
  /** One or two sentences for cards and metadata. */
  summary: string;
  opening: { heading: string; paragraphs: string[] };
  acts: DossierAct[];
  person: string[];
  gift: string[];
  cost: string[];
  shadow: ShadowEpisode[];
  counterReading: string[];
  readings: InterpretiveReading[];
  /** Where the traditions pull apart on this figure — and where none fits. */
  divergence: string[];
  mirrors: MythicMirror[];
  unresolved: string[];
  /** Reflection prompts. Editorial only — not wired to Mirror scoring. */
  mirrorQuestions: string[];
  adversarial: AdversarialNote[];
  evidence: EvidenceRecord[];
  sources: DossierSource[];
  /** ISO date the evidence was last checked against sources. */
  verifiedOn: string;
  /** How far the source check actually went. Shown to the reader.
   *  - `sources-opened`: cited pages were opened and read.
   *  - `search-corroborated`: claims were cross-checked across search results
   *    from multiple outlets, but most cited pages were not opened. Such a
   *    dossier carries no verbatim quotation except from pages that were. */
  verification: { level: "sources-opened" | "search-corroborated"; note: string };
}

// ── Relationships ──────────────────────────────────────────────────────────

export type RelationshipType =
  | "lineage" // teaching, supervision, documented intellectual descent
  | "partnership"
  | "mentorship"
  | "rivalry"
  | "succession"
  | "institutional-divergence"
  | "infrastructure" // one party's work materially depends on the other's
  | "friendship"
  | "family";

export interface FigureRelationship {
  /** Canonical slugs where the figure is in the registry; otherwise a plain name. */
  from: { slug?: string; name: string };
  to: { slug?: string; name: string };
  type: RelationshipType;
  claim: string;
  years?: string;
  /** Full citations. Relationships are documented, not inferred. */
  citations: Array<string | { text: string; href: string }>;
}

// ── Collection ─────────────────────────────────────────────────────────────

export interface CollectionMember {
  name: string;
  /** Present once the figure has a canonical identity in the registry. */
  slug?: string;
  /** Starting hypothesis. Rendered only once a dossier is published. */
  epithet?: string;
  tension?: string;
}

export interface CollectionFamily {
  id: string;
  title: string;
  blurb: string;
  members: CollectionMember[];
}

export interface CollectionEssay {
  slug: string;
  title: string;
  dek: string;
  /** Canonical slugs of the figures the essay reads together. */
  figures: string[];
  /** Prose; `## ` prefix marks a subheading. */
  body: string[];
  /** How the comparison strains the framework itself. Mandatory. */
  againstTheFrame: string[];
  citations: Array<string | { text: string; href: string }>;
}

export interface Collection {
  slug: string;
  title: string;
  subtitle: string;
  inquiry: string;
  intro: string[];
  /** The collection's argument against its own selection. */
  caveat: string[];
  families: CollectionFamily[];
  essays: CollectionEssay[];
  relationships: FigureRelationship[];
}

// ── Research manifest ──────────────────────────────────────────────────────

export interface ManifestEntry {
  slug: string;
  /** Stage 1 — documentary dossier with source-linked events. */
  research: boolean;
  /** Stage 2 — competing readings drafted against the evidence. */
  interpretive: boolean;
  /** Stage 3 — distinct adversarial pass recorded. */
  adversarial: boolean;
  /** Stage 4 — dossier written, citations carried into the committed file. */
  editorial: boolean;
  verifiedOn?: string;
  /** `provisional` renders, with a visible notice that the source check is
   *  incomplete. `draft` and `backlog` never render. */
  publication: "published" | "provisional" | "draft" | "backlog";
  note?: string;
}
