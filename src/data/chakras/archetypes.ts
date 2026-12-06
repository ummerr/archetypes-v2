import { ChakraArchetype, ChakraRealmGroup } from "@/types/chakras";

/**
 * The seven chakras of the modern Western system.
 *
 * Source spine: the Ṣaṭ-cakra-nirūpaṇa (Pūrṇānanda, 1577), as translated by
 * Arthur Avalon / John Woodroffe in The Serpent Power (1919) — the petals,
 * elements, yantras and bīja syllables; Jung's 1932 seminar The Psychology of
 * Kundalini Yoga — the reading of the ascent as individuation; and Anodea
 * Judith's Wheels of Life (1987) and Eastern Body, Western Mind (1996) — the
 * developmental windows, "rights", "demons", and the excess / deficiency
 * shadow grammar used throughout this system.
 *
 * Two honesty notes carried into the UI:
 *  - The rainbow accent sequence is modern (Christopher Hills, 1970s; see
 *    Leland, Rainbow Body, 2016). `traditionalColor` records what the 1577
 *    text actually gives each lotus.
 *  - "Seven" is one tantric scheme among many; Śaiva and Buddhist texts count
 *    four, five, six, nine, or more. The seven-chakra body is a Western
 *    composite, read here as a psychological vocabulary, not an anatomy.
 */

export const CHAKRA_COLORS = {
  matter: "#B8613F",
  heart: "#6FA36B",
  spirit: "#7E6BB0",
  accent: "#4F9A8A",
} as const;

export const CHAKRA_REALMS: ChakraRealmGroup[] = [
  {
    id: "matter",
    label: "The Lower Triad",
    tagline: "Matter",
    description:
      "Root, sacral and solar plexus — earth, water and fire. Campbell called these the stations of the person of the world: holding on to existence, procreating, mastering. Jung read them as the instinctual ground Western consciousness already stands on. Judith's developmental model places all three before the age of four: the right to have, to feel, to act — the body, the appetite, the will.",
    color: CHAKRA_COLORS.matter,
    chakras: ["muladhara", "svadhisthana", "manipura"],
  },
  {
    id: "heart",
    label: "The Bridge",
    tagline: "Heart",
    description:
      "Anahata stands alone at the center of the column, three below and three above. Its name means unstruck — the sound no two things collide to make. Jung placed the first glimpse of the Self here; Campbell placed the turn from the drives to the spirit here; Judith calls it the integrating center where the downward current of manifestation meets the upward current of liberation.",
    color: CHAKRA_COLORS.heart,
    chakras: ["anahata"],
  },
  {
    id: "spirit",
    label: "The Upper Triad",
    tagline: "Spirit",
    description:
      "Throat, third eye and crown — ether, light and thought. The elements thin out until there is none left. These centers govern what the psyche makes of the world rather than what it takes from it: voice, vision, understanding. Judith's windows here run from middle childhood into the rest of life; Jung warned that Westerners speak of these centers easily and live in them rarely.",
    color: CHAKRA_COLORS.spirit,
    chakras: ["vishuddha", "ajna", "sahasrara"],
  },
];

// ─── MULADHARA · ROOT ──────────────────────────────────────
export const muladhara: ChakraArchetype = {
  slug: "muladhara",
  name: "Muladhara",
  iast: "Mūlādhāra",
  english: "Root",
  meaning: "root support",
  order: 1,
  realm: "matter",
  location: "Base of the spine, the perineum",
  element: "earth",
  petals: 4,
  yantra: "square",
  bija: "LAM",
  right: "To be here, and to have",
  developmentalAge: "Womb to twelve months",
  identity: "Physical identity — self-preservation",
  demon: "Fear",
  motto: "I am here — and the ground holds.",
  description:
    "Muladhara is the root support, the square of earth at the base of the spine where the serpent power lies coiled and asleep. Read as a character structure it is organized around survival: food, shelter, body, money, belonging to the tribe that keeps one alive. Its gift is groundedness — the plain animal confidence that one is allowed to exist and take up space. Its native fear is the fear of not having enough, and whatever is built above it inherits that fear or that trust.",
  keyCharacteristics: [
    "Groundedness — presence in the body and on the earth",
    "Trust that needs will be met; patience with the material",
    "Stability, routine, and the capacity to stay",
    "Belonging to a tribe, a place, a lineage",
    "Fear of scarcity as the chakra's native weather",
  ],
  gift: "Grounded trust — the right to be here, felt in the body before it is ever argued for.",
  trap: "Survival as the whole curriculum — security hoarded until it walls out the life it was meant to protect.",
  excess: {
    name: "Heaviness",
    description:
      "The root overcharged: matter as fortress. Security is accumulated past any use, routine hardens into rigidity, and the body grows sluggish under what it refuses to let go.",
    traits: ["Hoarding and greed", "Rigid boundaries", "Sluggishness, inertia", "Fear of change", "Material fixation"],
  },
  deficiency: {
    name: "Ungroundedness",
    description:
      "The root undercharged: the self never quite lands. Money, body, and home feel provisional; there is anxiety without object and a habit of living just above one's own feet.",
    traits: ["Chronic fearfulness", "Disorganization", "Poor boundaries", "Financial precarity", "Dissociation from the body"],
  },
  jungReading:
    "Jung located the West here: muladhara is the ordinary world of causes and consequences, where the gods are asleep. To be in muladhara is to be entangled in the visible — reasonable, rooted, and unawakened.",
  jungianCorrelation: "The Everyman / Orphan — belonging and survival",
  jungianSlug: "everyman",
  thrivingNarrative:
    "In balance the root becomes a hearth rather than a bunker: a body that can rest, a household that can feed a guest, a life stable enough that the energy above it is free to move. Security matures from possession into trust.",
  pressureNarrative:
    "Under pressure the root contracts around fear. Money becomes identity, change becomes threat, and every other center is conscripted into survival — love becomes leverage, speech becomes bargaining, vision narrows to the next meal.",
  accentColor: "#B5443A",
  traditionalColor: "Crimson lotus; the earth-square yellow",
};

// ─── SVADHISTHANA · SACRAL ──────────────────────────────────
export const svadhisthana: ChakraArchetype = {
  slug: "svadhisthana",
  name: "Svadhisthana",
  iast: "Svādhiṣṭhāna",
  english: "Sacral",
  meaning: "one's own seat",
  order: 2,
  realm: "matter",
  location: "Lower abdomen, below the navel",
  element: "water",
  petals: 6,
  yantra: "crescent",
  bija: "VAM",
  right: "To feel, and to want",
  developmentalAge: "Six months to two years",
  identity: "Emotional identity — self-gratification",
  demon: "Guilt",
  motto: "I feel — and the feeling moves me.",
  description:
    "Svadhisthana is the self's own seat, the white crescent of water below the navel. Where the root holds still, the sacral center moves: pleasure, desire, sensation, sexuality, the emotional tide. As a character structure it is organized around wanting — the discovery that the world can be enjoyed, and that the self is known in what it is drawn toward. Its gift is aliveness; its demon is guilt, the voice that says the wanting itself is wrong.",
  keyCharacteristics: [
    "Capacity for pleasure without anxiety",
    "Emotional fluency — feeling that moves rather than stalls",
    "Sensuality and healthy sexuality",
    "Creativity rooted in desire and play",
    "Guilt as the chakra's native brake",
  ],
  gift: "Aliveness — pleasure, feeling and desire allowed to move through the body and out into the world.",
  trap: "Appetite without a self to steer it — or a self so guilty about appetite that it dries the river at its source.",
  excess: {
    name: "Flood",
    description:
      "The waters overrun their banks: pleasure becomes compulsion, emotion becomes weather that never clears, and intimacy loses its edges.",
    traits: ["Sexual or emotional addiction", "Emotional volatility", "Poor boundaries in intimacy", "Seductive manipulation", "Obsessive attachment"],
  },
  deficiency: {
    name: "Drought",
    description:
      "The waters are dammed: the body is managed rather than inhabited, desire is mistrusted, and feeling arrives — when it arrives — muted and late.",
    traits: ["Emotional numbness", "Fear of pleasure", "Rigidity in body and habit", "Low libido", "Lack of desire or passion"],
  },
  jungReading:
    "For Jung the second chakra is the first descent into the unconscious — the water of baptism, and the makara, the sea monster that waits there. To move from root to sacral is to risk being swallowed by what one had been standing safely above.",
  jungianCorrelation: "The Lover — eros and embodied feeling",
  jungianSlug: "lover",
  thrivingNarrative:
    "In balance the sacral center becomes a spring rather than a flood: pleasure without compulsion, feeling that informs without overwhelming, a creativity that comes from wanting something and making room for it. Guilt softens into discernment.",
  pressureNarrative:
    "Under pressure the waters either break or freeze. One self chases the next sensation to outrun an empty feeling; another goes numb and calls it maturity. Both have lost the current that runs between wanting and choosing.",
  accentColor: "#D0763A",
  traditionalColor: "Vermilion lotus; the water-crescent white",
};

// ─── MANIPURA · SOLAR PLEXUS ────────────────────────────────
export const manipura: ChakraArchetype = {
  slug: "manipura",
  name: "Manipura",
  iast: "Maṇipūra",
  english: "Solar Plexus",
  meaning: "city of jewels",
  order: 3,
  realm: "matter",
  location: "Upper abdomen, the solar plexus",
  element: "fire",
  petals: 10,
  yantra: "triangle-down",
  bija: "RAM",
  right: "To act, and to be an individual",
  developmentalAge: "Eighteen months to four years",
  identity: "Ego identity — self-definition",
  demon: "Shame",
  motto: "I can — and I will answer for it.",
  description:
    "Manipura is the city of jewels, the red fire-triangle at the solar plexus. It is the center of will: the discovery that the self can push back, choose, refuse, and make things happen. As a character structure it is organized around agency — autonomy wrested from the family's gravity, power expressed as effort, discipline, and the capacity to be seen doing. Its demon is shame, the collapse that follows when the will is mocked or broken before it has learned what it is for.",
  keyCharacteristics: [
    "Will, initiative and the capacity to follow through",
    "Self-esteem grounded in competent action",
    "Personal power and healthy autonomy",
    "Discipline — energy turned into effort",
    "Shame as the wound that breaks or inflates the will",
  ],
  gift: "Agency — the steady fire that turns desire into deed and lets the self stand on its own two feet.",
  trap: "Power as proof of worth — the will that must dominate because it was once made to feel ashamed of itself.",
  excess: {
    name: "Domination",
    description:
      "The fire rages: control becomes compulsion, competence becomes contempt, and every room is a contest the self must win to feel real.",
    traits: ["Aggression and need to control", "Workaholism", "Need to be right", "Arrogance", "Hyperactivity"],
  },
  deficiency: {
    name: "Collapse",
    description:
      "The fire gutters: the will goes passive, energy drains away, and the self waits to be told — then resents the telling.",
    traits: ["Passivity and low energy", "Poor self-discipline", "Victim stance", "Unreliability", "Chronic shame"],
  },
  jungReading:
    "Jung called manipura the fullness of jewels — the place of fire and of the passions, where a person is seized by emotion and drives. Most people, he said, live between here and the root, and call the heat of their compulsions freedom.",
  jungianCorrelation: "The Hero / Warrior — will and mastery",
  jungianSlug: "hero",
  thrivingNarrative:
    "In balance the fire becomes a hearth-flame rather than a wildfire: will in service of purpose, confidence that does not need an audience, the quiet authority of someone who can be trusted to do what they said. Shame matures into accountability.",
  pressureNarrative:
    "Under pressure the will splits. One face bullies, overworks, and cannot admit an error; the other folds, procrastinates, and blames. Both are the same unmetabolized shame, one wearing armor and one wearing it as skin.",
  accentColor: "#D6AE3E",
  traditionalColor: "Lotus the colour of rain-clouds; the fire-triangle red",
};

// ─── ANAHATA · HEART ───────────────────────────────────────
export const anahata: ChakraArchetype = {
  slug: "anahata",
  name: "Anahata",
  iast: "Anāhata",
  english: "Heart",
  meaning: "unstruck",
  order: 4,
  realm: "heart",
  location: "Center of the chest",
  element: "air",
  petals: 12,
  yantra: "hexagram",
  bija: "YAM",
  right: "To love, and to be loved",
  developmentalAge: "Four to seven years",
  identity: "Social identity — self-acceptance",
  demon: "Grief",
  motto: "I love — and the love does not need an answer.",
  description:
    "Anahata is the unstruck sound, the six-pointed star of air at the center of the chest where the downward triangle of spirit and the upward triangle of matter interpenetrate. It is the balance point of the column — three centers below, three above. As a character structure it is organized around relationship: compassion, acceptance, the discovery that others are as real as oneself. Its demon is grief, the weight the heart carries for every love it has lost or never received.",
  keyCharacteristics: [
    "Compassion — the other felt as real as oneself",
    "Self-acceptance as the ground of loving others",
    "Balance between giving and receiving",
    "Capacity for intimacy without fusion",
    "Grief as the heart's native weight",
  ],
  gift: "Compassion — the integrating love that lets matter and spirit, self and other, meet without one consuming the other.",
  trap: "Love as self-erasure — the heart that gives to avoid receiving, or closes to avoid grieving.",
  excess: {
    name: "Codependence",
    description:
      "The heart overextends: love becomes rescue, generosity becomes control, and the self dissolves into the needs of whoever is nearest.",
    traits: ["Codependency", "Poor boundaries", "Jealousy and possessiveness", "Martyrdom", "Clinging"],
  },
  deficiency: {
    name: "Closure",
    description:
      "The heart walls itself off: judgment substitutes for feeling, isolation is renamed independence, and intimacy is held at a careful, critical distance.",
    traits: ["Withdrawal and isolation", "Critical, judgmental stance", "Fear of intimacy", "Lack of empathy", "Unresolved grief"],
  },
  jungReading:
    "Jung placed the first glimpse of the Self in anahata — the purusha, the 'thumb-sized' person in the heart. Here feelings and ideas become things one can step back from and value; here, he said, individuation properly begins.",
  jungianCorrelation: "The Caregiver — compassion and relation",
  jungianSlug: "caregiver",
  thrivingNarrative:
    "In balance the heart becomes a bridge rather than a wound: love that includes the self, compassion that can say no, grief allowed to move through instead of hardening. The lower centers' energy is offered up; the upper centers' insight is brought down into relationship.",
  pressureNarrative:
    "Under pressure the heart either collapses into others or barricades against them. One self keeps giving to stay needed; the other keeps score to stay safe. Both are protecting the same unwept grief.",
  accentColor: "#6FA36B",
  traditionalColor: "Lotus the colour of the bandhuka flower (deep red); the air-hexagon smoke-grey",
};

// ─── VISHUDDHA · THROAT ────────────────────────────────────
export const vishuddha: ChakraArchetype = {
  slug: "vishuddha",
  name: "Vishuddha",
  iast: "Viśuddha",
  english: "Throat",
  meaning: "especially pure",
  order: 5,
  realm: "spirit",
  location: "The throat",
  element: "ether",
  petals: 16,
  yantra: "circle",
  bija: "HAM",
  right: "To speak, and to be heard",
  developmentalAge: "Seven to twelve years",
  identity: "Creative identity — self-expression",
  demon: "Lies",
  motto: "I speak — and the word is true to me.",
  description:
    "Vishuddha is the purification, the full-moon circle of ether at the throat. Ether is space, the medium of sound, and this is the center of vibration — voice, communication, the word that carries what was felt below into the world outside. As a character structure it is organized around expression: telling the truth, finding one's own voice, creating forms that carry meaning. Its demon is the lie — not only deception, but every swallowed sentence the body has to hold.",
  keyCharacteristics: [
    "Truthful speech — the voice that matches the inner life",
    "Listening as the other half of speaking",
    "Creative expression and making forms that carry meaning",
    "Resonance — timing, rhythm, attunement",
    "Lies, including the ones told by silence",
  ],
  gift: "Voice — the truth of the lower centers made audible, and the capacity to hear another's truth in return.",
  trap: "Speech as smoke — talking to fill the space where truth would go, or swallowing the truth until it chokes.",
  excess: {
    name: "Noise",
    description:
      "The throat overflows: talk outruns meaning, gossip replaces conversation, and listening becomes waiting for one's turn.",
    traits: ["Talking too much", "Inability to listen", "Gossip", "Interrupting", "Loud, dominating voice"],
  },
  deficiency: {
    name: "Silence",
    description:
      "The throat constricts: the voice goes small, opinions are withheld until they curdle, and the truth is spoken — if at all — to no one who can hear it.",
    traits: ["Fear of speaking", "Small or weak voice", "Secretiveness", "Shyness", "Difficulty putting feelings into words"],
  },
  jungReading:
    "Jung read vishuddha as the passage from the world of matter into the world of psychic reality — where ideas, images and words are experienced as more real than things. A dizzying height, he said, for a culture whose idea of the real still lives in the root.",
  jungianCorrelation: "The Creator — expression and enduring form",
  jungianSlug: "creator",
  thrivingNarrative:
    "In balance the throat becomes an instrument rather than a dam or a floodgate: speech that serves the truth, listening that changes the listener, creative work that says what could not have been said any other way.",
  pressureNarrative:
    "Under pressure the voice either floods or freezes. One self fills every silence so nothing true has room to arrive; the other goes quiet and lets the lie of omission do the talking. Both are afraid of what the honest sentence would cost.",
  accentColor: "#4A90B2",
  traditionalColor: "Smoky-purple lotus; the ether-circle white as the full moon",
};

// ─── AJNA · THIRD EYE ──────────────────────────────────────
export const ajna: ChakraArchetype = {
  slug: "ajna",
  name: "Ajna",
  iast: "Ājñā",
  english: "Third Eye",
  meaning: "command, perception",
  order: 6,
  realm: "spirit",
  location: "Between the brows",
  element: "light",
  petals: 2,
  yantra: "lingam",
  bija: "OM",
  right: "To see",
  developmentalAge: "Adolescence",
  identity: "Archetypal identity — self-reflection",
  demon: "Illusion",
  motto: "I see — and I see that I am seeing.",
  description:
    "Ajna is the command center, the two-petalled lotus between the brows where the guru's instruction is said to be received. Its element is light — no longer a material element at all. As a character structure it is organized around vision: intuition, imagination, pattern-recognition, the capacity to see through appearances to structure. It is the chakra of the symbolic itself, and so the one most at home on a site like this. Its demon is illusion — seeing what one wants to see, and mistaking the image for the thing.",
  keyCharacteristics: [
    "Intuition and pattern-recognition",
    "Imagination — the capacity to picture what is not yet",
    "Insight, reflection, and seeing through appearances",
    "Symbolic literacy — dreams, myth, archetype",
    "Illusion as the eye's native distortion",
  ],
  gift: "Vision — the clarity that sees pattern, symbol and possibility, and can tell them apart from wishes.",
  trap: "Seeing as escape — a life lived in the image of itself, insight that never comes back down to act.",
  excess: {
    name: "Delusion",
    description:
      "The inner eye overpowers the outer: fantasy becomes conviction, symbols are everywhere and mean everything, and the visionary loses the capacity to be wrong.",
    traits: ["Delusions and obsessions", "Difficulty concentrating", "Nightmares", "Grandiose spiritual vision", "Mistaking imagery for reality"],
  },
  deficiency: {
    name: "Blindness",
    description:
      "The inner eye shuts: imagination atrophies, intuition is dismissed as noise, and the world is taken exactly at its face value — which is to say, someone else's.",
    traits: ["Lack of imagination", "Poor memory or dream recall", "Denial", "Inability to see alternatives", "Insensitivity to pattern"],
  },
  jungReading:
    "In ajna, Jung said, the psyche no longer meets an object outside itself: there is only the white light of psychic awareness and the union of self with the god. He was frank that this is a description, not an experience most Westerners can claim.",
  jungianCorrelation: "The Sage — truth-seeking and vision",
  jungianSlug: "sage",
  thrivingNarrative:
    "In balance the third eye becomes a lamp rather than a projector: intuition that checks itself against the world, imagination in the service of what could be built, symbolic sight that deepens the ordinary instead of fleeing it.",
  pressureNarrative:
    "Under pressure the eye either inflates or closes. One self reads omens in everything and can no longer be corrected; the other refuses to look at what it would have to change. Both are choosing illusion over the harder clarity.",
  accentColor: "#5B5EA6",
  traditionalColor: "Two white petals, lustrous as the moon",
};

// ─── SAHASRARA · CROWN ─────────────────────────────────────
export const sahasrara: ChakraArchetype = {
  slug: "sahasrara",
  name: "Sahasrara",
  iast: "Sahasrāra",
  english: "Crown",
  meaning: "thousand-petalled",
  order: 7,
  realm: "spirit",
  location: "At and above the crown of the head",
  element: "thought",
  petals: 1000,
  yantra: "void",
  bija: "(silence)",
  right: "To know",
  developmentalAge: "Early adulthood and throughout life",
  identity: "Universal identity — self-knowledge",
  demon: "Attachment",
  motto: "I know — and the knowing is not mine.",
  description:
    "Sahasrara is the thousand-petalled lotus at and above the crown, where the serpent power, having risen through every center, unites with pure consciousness. Strictly, the tradition does not count it as a chakra at all; it is the place beyond the column. As a character structure it is organized around meaning: understanding, wisdom, the sense of belonging to something larger than the self. Its demon is attachment — including attachment to the experience of transcendence itself.",
  keyCharacteristics: [
    "Wisdom — understanding that holds contradiction",
    "Openness to meaning larger than the self",
    "Capacity to analyze, assimilate, and integrate",
    "Spiritual connection without escape from the body",
    "Attachment as the last and subtlest demon",
  ],
  gift: "Understanding — the open crown through which a life can be held as a whole and connected to more than itself.",
  trap: "Transcendence as bypass — rising out of the body, the heart, and the world instead of bringing the light back down.",
  excess: {
    name: "Dissociation",
    description:
      "The crown floats free: spirituality becomes an addiction or an alibi, the intellect spins without ground, and the body and its obligations are left behind.",
    traits: ["Spiritual addiction", "Over-intellectualization", "Dissociation from the body", "Confusion", "Spiritual bypassing"],
  },
  deficiency: {
    name: "Closure of the Crown",
    description:
      "The crown seals: meaning is dismissed as sentiment, belief hardens into dogma or flattens into cynicism, and the self is the largest thing in its own sky.",
    traits: ["Spiritual cynicism", "Rigid belief systems", "Apathy", "Materialism", "Learning difficulties"],
  },
  jungReading:
    "Jung declined to say much about sahasrara: it is beyond experience, he said, a philosophical concept with no psychological content for us — the point at which there is no longer anyone to have an experience. The honesty is instructive.",
  jungianCorrelation: "The Innocent (earned) — union, and the pre/trans fallacy",
  jungianSlug: "innocent",
  thrivingNarrative:
    "In balance the crown becomes a skylight rather than an escape hatch: meaning that is lived rather than possessed, wisdom that returns to the body and the street, a sense of the whole that makes the parts more precious instead of less.",
  pressureNarrative:
    "Under pressure the crown either flies off or slams shut. One self uses the spiritual to avoid the personal — grief bypassed, anger meditated away; the other declares that nothing means anything and calls it clear-eyed. Both are attached to a picture of the infinite.",
  accentColor: "#9A72B8",
  traditionalColor: "A thousand white petals, more lustrous than the full moon",
};

export const ALL_CHAKRAS: ChakraArchetype[] = [
  muladhara,
  svadhisthana,
  manipura,
  anahata,
  vishuddha,
  ajna,
  sahasrara,
];

export function getChakraBySlug(slug: string): ChakraArchetype | undefined {
  return ALL_CHAKRAS.find((c) => c.slug === slug);
}

export function getChakrasByRealm(realm: ChakraArchetype["realm"]): ChakraArchetype[] {
  return ALL_CHAKRAS.filter((c) => c.realm === realm).sort((a, b) => a.order - b.order);
}
