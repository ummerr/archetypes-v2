import type { ManifestEntry } from "../types";

// Research manifest for the Titans. One row per figure that has entered the
// pipeline (research/01-titans-protocol.md). A portrait is published only
// when all four stages are true — prose existing is not completion.
//
// Stage files 1–3 live under research/titans/<slug>/ (gitignored working
// material). Stage 4 is the committed dossier, which carries every citation
// it depends on, so a fresh checkout builds without the research directory.
//
// To resume: pick the first row with a false stage and continue from there.

export const TITANS_MANIFEST: ManifestEntry[] = [
  {
    slug: "larry-ellison",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Partly confirmed 2026-12-22 (see research/titans/<slug>/05-confirmation.md): reporting opened, court and filing sources not. Stays provisional until those are read.",
  },
  {
    slug: "dario-amodei",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Partly confirmed 2026-12-22 (see research/titans/<slug>/05-confirmation.md): reporting opened, court and filing sources not. Stays provisional until those are read.",
  },
  {
    slug: "steve-jobs",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Partly confirmed 2026-12-22 (see research/titans/<slug>/05-confirmation.md): reporting opened, court and filing sources not. Stays provisional until those are read.",
  },
];

// Next in the queue (Section 6 priority briefs), in intended order:
// sam-altman, demis-hassabis, ilya-sutskever, geoffrey-hinton, jensen-huang,
// elon-musk, peter-thiel, fei-fei-li, satya-nadella.
