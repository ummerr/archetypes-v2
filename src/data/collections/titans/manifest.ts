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
  {
    slug: "jensen-huang",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Most reporting opened; biographies, filings and court material not. The November–December 2026 events are unresolved — revisit when inquiries close.",
  },
  {
    slug: "geoffrey-hinton",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "About two-thirds of records rest on opened pages, most of the reporting from one outlet; key interviews (NYT, FT) known only by relay. Starting epithet 'The Cassandra' was tested and dropped.",
  },
  {
    slug: "sam-altman",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Written and reviewed with a direct competitor's models; needs a reader without that stake. Hearing transcripts, the unpublished review and both 2025 books not opened.",
  },
  {
    slug: "demis-hassabis",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Written with a competitor's models. Life before 2010 rests largely on Wikipedia; the Mallaby biography, WSJ autonomy reporting and the ICO decision were not opened. Starting epithet 'The Polymath' was tested and dropped.",
  },
  {
    slug: "fei-fei-li",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Her memoir, the 2009 ImageNet paper and the original Maven report were not opened; Maven emails known only by relay. Starting epithet 'The Humanist' was tested and dropped.",
  },
  {
    slug: "ilya-sutskever",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Written with a competitor's models; overlaps the Altman portrait on November 2023 and must be read with it. His deposition, most interviews and all money figures were not opened. Starting epithet 'The Seer' was tested and dropped.",
  },
  {
    slug: "peter-thiel",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "None of his own writings were opened: the 2009 essay, his books and op-eds are known only through other outlets and are paraphrased. Starting epithet 'The Contrarian' was tested and dropped.",
  },
  {
    slug: "elon-musk",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Written with models from a company that is both his competitor and a reported customer of his companies. Court opinions, SEC filings and regulators' reports were not opened; several appeals are unresolved. Two earlier titles were tested and dropped.",
  },
  {
    slug: "satya-nadella",
    research: true,
    interpretive: true,
    adversarial: true,
    editorial: true,
    verifiedOn: "2026-12-22",
    publication: "provisional",
    note: "Most opened reporting is from one outlet. His book, the federal review board's report and the proxy statements were not opened; life before 2011 rests largely on Wikipedia. Starting epithet 'The Renewing King' was tested and dropped.",
  },
];

// Next in the queue (Section 6 priority briefs), in intended order:
// sam-altman, demis-hassabis, ilya-sutskever, geoffrey-hinton, jensen-huang,
// elon-musk, peter-thiel, fei-fei-li, satya-nadella.
