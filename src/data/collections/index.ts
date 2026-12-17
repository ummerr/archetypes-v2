import type { Collection, Dossier, ManifestEntry } from "./types";
import { TITANS } from "./titans/collection";
import { TITANS_DOSSIERS } from "./titans/dossiers";
import { TITANS_MANIFEST } from "./titans/manifest";

export const COLLECTIONS: Collection[] = [TITANS];

const ALL_DOSSIERS: Dossier[] = [...TITANS_DOSSIERS];
const ALL_MANIFEST: ManifestEntry[] = [...TITANS_MANIFEST];

const PUBLISHED = new Set(
  ALL_MANIFEST.filter(
    (e) =>
      (e.publication === "published" || e.publication === "provisional") &&
      e.research &&
      e.interpretive &&
      e.adversarial &&
      e.editorial,
  ).map((e) => e.slug),
);

/** Dossiers that have cleared every pipeline stage. Drafts never render. */
export const PUBLISHED_DOSSIERS: Dossier[] = ALL_DOSSIERS.filter((d) => PUBLISHED.has(d.slug));
