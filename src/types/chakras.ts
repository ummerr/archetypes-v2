export type ChakraRealm = "matter" | "heart" | "spirit";

/** The tattva (element) each center governs in the Ṣaṭ-cakra-nirūpaṇa. */
export type ChakraElement =
  | "earth"
  | "water"
  | "fire"
  | "air"
  | "ether"
  | "light"
  | "thought";

/** The yantra figure drawn inside the lotus — the inner geometry of the mark. */
export type YantraFigure =
  | "square"
  | "crescent"
  | "triangle-down"
  | "hexagram"
  | "circle"
  | "lingam"
  | "void";

export interface ChakraShadowPole {
  name: string;
  description: string;
  traits: string[];
}

export interface ChakraArchetype {
  slug: string;
  /** Simplified transliteration — safe in every font, including OG cards. */
  name: string;
  /** IAST with diacritics, for the detail page. */
  iast: string;
  english: string;
  /** Literal gloss of the Sanskrit name. */
  meaning: string;
  order: number; // 1 (Root) … 7 (Crown)
  realm: ChakraRealm;
  location: string;
  element: ChakraElement;
  petals: number;
  yantra: YantraFigure;
  bija: string;
  /** Judith's "right" of the chakra — the developmental entitlement. */
  right: string;
  /** Judith's developmental window (Eastern Body, Western Mind, 1996). */
  developmentalAge: string;
  /** Judith's identity layer — physical, emotional, ego, social… */
  identity: string;
  /** Judith's "demon" — the affect the chakra must metabolize. */
  demon: string;
  motto: string;
  description: string;
  keyCharacteristics: string[];
  gift: string;
  trap: string;
  /** The chakra's shadow grammar: imbalance around the demon. */
  excess: ChakraShadowPole;
  deficiency: ChakraShadowPole;
  /** Jung's reading in the 1932 Kundalini seminar (paraphrased). */
  jungReading: string;
  jungianCorrelation: string;
  jungianSlug?: string;
  thrivingNarrative: string;
  pressureNarrative: string;
  /** The modern (Hills, 1970s) rainbow hue used as the accent. */
  accentColor: string;
  /** The colour the sixteenth-century text actually gives the lotus. */
  traditionalColor: string;
}

export interface ChakraRealmGroup {
  id: ChakraRealm;
  label: string;
  tagline: string;
  description: string;
  color: string;
  chakras: string[]; // slugs, root → crown
}
