import { ExemplarSet } from "@/components/shared/ExemplarsTabs";

// Chakra exemplars. No tradition "types" people by chakra the way the
// Enneagram types them by number; every attribution below is an interpretive
// reading through Judith's developmental model — a figure whose life or
// story is organized around one center's right, demon, excess or deficiency.
// Offered as illustration, not diagnosis.

const JUDITH = "read through Judith's developmental model (Eastern Body, Western Mind, 1996)";
const INTERP = "interpretive reading";

export const CHAKRA_EXEMPLARS: Record<string, ExemplarSet> = {
  muladhara: {
    cultural: [
      { name: "Samwise Gamgee", medium: "Literature (Tolkien)", note: "The root as moral center — garden, cooking pots, and the stubborn ground-level loyalty that carries the one who carries everything.", source: INTERP },
      { name: "Ma Joad", medium: "Literature (Steinbeck, The Grapes of Wrath)", note: "The family kept alive by one body's refusal to fall — the right to exist defended against a whole economy.", source: INTERP },
      { name: "Robinson Crusoe", medium: "Literature (Defoe)", note: "Survival as ledger — the inventory, the stockade, the calendar notched into a post; the root building a world from what washed ashore.", source: INTERP },
      { name: "Scarlett O'Hara", medium: "Literature / Film (Mitchell)", note: "'I'll never be hungry again' — the root's vow, spoken over a radish, that organizes every later choice around scarcity.", source: INTERP },
      { name: "Silas Marner", medium: "Literature (Eliot)", note: "The root in excess, then healed — gold counted nightly in a locked cottage, and the child who replaces it.", source: JUDITH },
    ],
    historical: [
      { name: "Henry David Thoreau", note: "Walden's first chapter is 'Economy' — the root audited down to beans, shelter and firewood, to learn what a life actually needs.", source: INTERP },
      { name: "Ernest Shackleton", note: "Survival as leadership — twenty-eight men brought home across ice and open ocean on the plain discipline of staying alive.", source: INTERP },
      { name: "Wendell Berry", note: "Rootedness as a whole ethic — one farm, one county, one marriage; the argument that belonging to a place is a form of knowledge.", source: INTERP },
    ],
  },

  svadhisthana: {
    cultural: [
      { name: "Zorba the Greek", medium: "Literature / Film (Kazantzakis)", note: "Appetite as philosophy — the dance on the beach after the collapse; pleasure as the body's way of saying yes to existence.", source: INTERP },
      { name: "Babette", medium: "Literature / Film (Blixen, Babette's Feast)", note: "Pleasure as grace — a feast that thaws a congregation who had made a virtue of never enjoying anything.", source: INTERP },
      { name: "Tita de la Garza", medium: "Literature (Esquivel, Like Water for Chocolate)", note: "Feeling that must go somewhere — forbidden desire cooked into food that makes a whole wedding weep.", source: INTERP },
      { name: "Dorian Gray", medium: "Literature (Wilde)", note: "The sacral center in excess — sensation pursued as the whole of life, the cost deposited in a painting in the attic.", source: JUDITH },
      { name: "Martine and Philippa", medium: "Literature / Film (Babette's Feast)", note: "The sacral center in deficiency — two devout sisters who renounced desire so thoroughly that pleasure had to arrive as a foreigner.", source: JUDITH },
    ],
    historical: [
      { name: "Frida Kahlo", note: "Colour, sensuality and pain held in the same frame — a body that hurt for a lifetime painted as a site of feeling, not an object of pity.", source: INTERP },
      { name: "Anaïs Nin", note: "Desire as a lifelong subject — the diaries as a sixty-year record of feeling refusing to be ashamed of itself.", source: INTERP },
      { name: "Henri Matisse", note: "'An art of balance, purity and serenity' — Le Bonheur de vivre as the sacral center's manifesto, and the cut-outs made from a sickbed.", source: INTERP },
    ],
  },

  manipura: {
    cultural: [
      { name: "Jane Eyre", medium: "Literature (Brontë)", note: "'I am no bird; and no net ensnares me: I am a free human being with an independent will' — the solar plexus in one sentence.", source: INTERP },
      { name: "Matilda", medium: "Literature (Dahl)", note: "Will made literal — the shamed child whose suppressed agency becomes a power that moves objects.", source: INTERP },
      { name: "Michael Corleone", medium: "Film (The Godfather)", note: "The solar plexus in excess — will that must control everything it fears, until there is nothing left it does not control and no one left to love.", source: JUDITH },
      { name: "Bartleby", medium: "Literature (Melville)", note: "'I would prefer not to' — the will's strangest form; agency that survives only as refusal.", source: JUDITH },
      { name: "Elizabeth Bennet", medium: "Literature (Austen)", note: "Self-definition against every pressure to be defined — the refusal of two proposals as an act of will.", source: INTERP },
    ],
    historical: [
      { name: "Frederick Douglass", note: "The fight with Covey — 'you have seen how a man was made a slave; you shall see how a slave was made a man.' The will reclaimed from shame.", source: INTERP },
      { name: "Harriet Tubman", note: "Agency as the whole of a life — will that would not be bargained with, turned outward to free others.", source: INTERP },
      { name: "Theodore Roosevelt", note: "The 'strenuous life' as doctrine — will forged against a sickly childhood and spent without reserve.", source: INTERP },
    ],
  },

  anahata: {
    cultural: [
      { name: "Bishop Myriel", medium: "Literature (Hugo, Les Misérables)", note: "The silver candlesticks — compassion that answers theft with a gift and opens the heart of the man who stole.", source: INTERP },
      { name: "Dorothea Brooke", medium: "Literature (Eliot, Middlemarch)", note: "'The growing good of the world' — a heart that learns, through a bad marriage, to love without disappearing.", source: INTERP },
      { name: "The Tin Woodman", medium: "Literature / Film (Baum)", note: "The heart sought by the one who already acts from it — anahata's joke on everyone who thinks love is a possession.", source: INTERP },
      { name: "Prince Myshkin", medium: "Literature (Dostoevsky, The Idiot)", note: "The heart in excess — compassion with no boundaries, which ruins nearly everyone it touches.", source: JUDITH },
      { name: "Ebenezer Scrooge", medium: "Literature (Dickens)", note: "The heart in deficiency, and its reopening — grief walled up behind a ledger until three ghosts take the wall down.", source: JUDITH },
    ],
    historical: [
      { name: "Fred Rogers", note: "'You've made this day a special day, just by being you' — self-acceptance taught as the ground of loving others, for thirty-three years.", source: INTERP },
      { name: "Thich Nhat Hanh", note: "Compassion as a practice rather than a mood — the heart trained, breath by breath, to include the enemy.", source: INTERP },
      { name: "Dorothy Day", note: "Love made into houses of hospitality — the heart that refused to separate charity from justice.", source: INTERP },
    ],
  },

  vishuddha: {
    cultural: [
      { name: "Cordelia", medium: "Literature (Shakespeare, King Lear)", note: "'Nothing, my lord' — the throat that will not lie, even when the lie would buy a kingdom.", source: INTERP },
      { name: "Cyrano de Bergerac", medium: "Literature (Rostand)", note: "The voice lent to another — eloquence that can say everything except the one true sentence in its own name.", source: INTERP },
      { name: "The Little Mermaid", medium: "Literature (Andersen)", note: "The throat in deficiency — a voice traded for a body, and the truth that therefore can never be told.", source: JUDITH },
      { name: "Polonius", medium: "Literature (Shakespeare, Hamlet)", note: "The throat in excess — 'brevity is the soul of wit,' delivered at length; talk that fills the space where listening should be.", source: JUDITH },
      { name: "Howard Beale", medium: "Film (Network)", note: "'I'm as mad as hell' — truth broken loose in the throat, then sold back as programming.", source: INTERP },
    ],
    historical: [
      { name: "Maya Angelou", note: "Silent for almost five years after childhood trauma, she came back through poetry — the throat closed by a lie and reopened by literature.", source: INTERP },
      { name: "Václav Havel", note: "'Living in truth' — the greengrocer's sign as political theory; the refusal to repeat the lie as the first act of freedom.", source: INTERP },
      { name: "Billie Holiday", note: "'Strange Fruit' sung night after night against every advice — the voice as the instrument of a truth the room did not want.", source: INTERP },
    ],
  },

  ajna: {
    cultural: [
      { name: "Tiresias", medium: "Myth / Literature (Sophocles)", note: "The blind seer — outer sight given up for inner; the eye that sees what Oedipus cannot bear to.", source: INTERP },
      { name: "Cassandra", medium: "Myth (Aeschylus)", note: "True vision that cannot be heard — ajna cut off from vishuddha, seeing with no throat to carry it.", source: INTERP },
      { name: "Sherlock Holmes", medium: "Literature (Conan Doyle)", note: "Pattern-recognition as vocation — 'you see, but you do not observe'; the third eye in a deerstalker.", source: INTERP },
      { name: "Don Quixote", medium: "Literature (Cervantes)", note: "The third eye in excess — the vision so total that windmills must be giants.", source: JUDITH },
      { name: "Paul Atreides", medium: "Literature (Herbert, Dune)", note: "Prescience as trap — the seer who sees every path and is imprisoned by the seeing.", source: INTERP },
    ],
    historical: [
      { name: "William Blake", note: "'If the doors of perception were cleansed' — visions seen with the eye and argued as a theology of the imagination.", source: INTERP },
      { name: "Hildegard of Bingen", note: "The 'living light' — visions set down, illuminated, and turned into music, medicine and correspondence with popes.", source: INTERP },
      { name: "C. G. Jung", note: "The Red Book — active imagination practised on himself for sixteen years; and the 1932 seminar that brought the chakras into depth psychology.", source: INTERP },
    ],
  },

  sahasrara: {
    cultural: [
      { name: "Siddhartha", medium: "Literature (Hesse)", note: "Understanding that arrives only after every path has been walked — the river heard all at once.", source: INTERP },
      { name: "Alyosha Karamazov", medium: "Literature (Dostoevsky)", note: "Faith worn lightly enough to stay in the world — the novice sent out of the monastery to live among his brothers.", source: INTERP },
      { name: "Franny Glass", medium: "Literature (Salinger)", note: "The crown in excess — the Jesus Prayer as escape hatch, until she is reminded that the Fat Lady is Christ too.", source: JUDITH },
      { name: "Ivan Ilyich", medium: "Literature (Tolstoy)", note: "The crown in deficiency — a correct, meaningless life, and the light that breaks in only at the very end.", source: JUDITH },
      { name: "Prospero", medium: "Literature (Shakespeare, The Tempest)", note: "Knowledge relinquished — the staff broken, the book drowned; the crown's last lesson is non-attachment to power.", source: INTERP },
    ],
    historical: [
      { name: "Ramana Maharshi", note: "'Who am I?' — a single question held for a lifetime on one hillside, and offered to anyone who arrived.", source: INTERP },
      { name: "Teresa of Ávila", note: "The Interior Castle — seven mansions of ascent, and an insistence that the mystic still has to run the convent.", source: INTERP },
      { name: "Rumi", note: "Union described from inside it — and the turning, a body still on the ground while the crown is open.", source: INTERP },
    ],
  },
};

export function getChakraExemplars(slug: string): ExemplarSet | undefined {
  return CHAKRA_EXEMPLARS[slug];
}
