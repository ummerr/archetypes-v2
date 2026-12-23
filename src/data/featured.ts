// The home page's featured portrait. A short, hand-curated rotation that advances
// once a week. It is deliberately a small copy of what each card needs, so the
// home page does not have to bundle the dossiers; lib/collections.ts checks at
// build time that every entry still agrees with its source.
//
// Curation rule (see CLAUDE.md): Titans whose portraits carry a direct
// conflict of interest with the atlas's maker are kept out of this list until a
// reader without that stake has checked them. Titans and long-standing figures
// alternate.

export type FeaturedPortrait =
  | {
      kind: "dossier";
      slug: string;
      name: string;
      /** Must equal the dossier's epithet. */
      epithet: string;
      /** Must equal the dossier's central question. */
      question: string;
    }
  | {
      kind: "figure";
      slug: string;
      name: string;
      /** An editorial question drawn from the traditions' own notes on the figure. */
      question: string;
      /** Number of traditions that read this figure; checked at build time. */
      traditions: number;
    };

export const FEATURED_PORTRAITS: FeaturedPortrait[] = [
  {
    kind: "dossier",
    slug: "steve-jobs",
    name: "Steve Jobs",
    epithet: "The Alchemist",
    question:
      "Can the desire to make something beautiful coexist with tenderness toward the people who make it possible?",
  },
  {
    kind: "figure",
    slug: "gandalf",
    name: "Gandalf",
    question: "What does wisdom look like when its work is to withhold what it knows?",
    traditions: 5,
  },
  {
    kind: "dossier",
    slug: "geoffrey-hinton",
    name: "Geoffrey Hinton",
    epithet: "The Warner",
    question:
      "What is owed by someone who helped make a technology and now warns against it — and how should a warning be weighed when its author calls his own number a guess?",
  },
  {
    kind: "figure",
    slug: "prospero",
    name: "Prospero",
    question: "What is mastery worth if its last act is to give itself up?",
    traditions: 4,
  },
  {
    kind: "dossier",
    slug: "fei-fei-li",
    name: "Fei-Fei Li",
    epithet: "The Cartographer",
    question:
      "What do the makers of a map that a whole field learned to see by owe to the people shown on it and to the people who drew it — and how much of that falls to the one who led the work?",
  },
  {
    kind: "figure",
    slug: "frodo-baggins",
    name: "Frodo Baggins",
    question: "What does it cost to carry the thing no one else can?",
    traditions: 4,
  },
  {
    kind: "dossier",
    slug: "larry-ellison",
    name: "Larry Ellison",
    epithet: "The Conqueror",
    question: "What is victory when there is no longer anything you need to win?",
  },
  {
    kind: "figure",
    slug: "don-quixote",
    name: "Don Quixote",
    question: "When is refusing the consensus courage, and when is it delusion?",
    traditions: 3,
  },
];

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/** Which entry is featured at a given moment: one per calendar week (UTC). */
export function featuredIndexAt(ms: number): number {
  return Math.floor(ms / WEEK_MS) % FEATURED_PORTRAITS.length;
}
