import type { CollectionEssay } from "../types";

// Comparative readings. An essay belongs here when it reads figures against
// each other; it becomes a MetaDebate (src/data/debates.ts) only if it tests
// a claim about the frameworks themselves.
export const TITANS_ESSAYS: CollectionEssay[] = [
  {
    slug: "the-founder-who-leaves",
    title: "The founder who leaves and the founder who stays",
    dek: "Three ways of standing in relation to an institution you helped make — and why the word “exile” fits only one of them, and badly.",
    figures: ["steve-jobs", "dario-amodei", "larry-ellison"],
    body: [
      "Mythology has one story about leaving: the hero is cast out, suffers in the wilderness, and returns transformed. Biography of founders borrows it constantly. Laid against three actual departures — one forced, one chosen, one that never happened — the story fits none of them cleanly, and the ways it fails are more interesting than the fit.",
      "## Pushed",
      "Steve Jobs described what happened to him in 1985 as being fired. The record is slower and more ordinary: a board sided with the chief executive he had hired, took his division away in the spring, and he resigned in the autumn. He then founded two companies. One made an exquisite computer that few people bought. The other he owned outright and largely left to its film-makers, and it made a film.",
      "The monomyth needs the wilderness to change the hero. Whether it changed Jobs is the single thing those who knew him most disagree about. What the record shows without dispute is narrower: the company that had removed him bought the company he had built, and he came back holding the operating system it needed. That is a transaction. The transformation is a reading of it.",
      "## Walked",
      "Dario Amodei was not pushed. He left a research post at the end of 2020 with a group of colleagues and, within months, had founded a direct competitor. His own account is that arguing with another person's vision is unproductive and that it is better to build your own. A less impersonal account exists, second-hand.",
      "This is not exile, and the difference matters. An exile wants to return; a dissenter wants the institution to change; a schismatic founds a new church. Three years later the board of the company he had left was reported, on anonymous sourcing that neither company confirmed, to have approached him about running it; he is reported to have declined. If the report is right, the offer is the mythic moment — the return, handed over — and he treated it as a category mistake. It is also simply what the head of a competitor would do.",
      "## Stayed",
      "Larry Ellison never left. He ran Oracle for thirty-seven years, through a quarterly loss and a restatement of earnings that might have justified his removal, and when he gave up the title he became executive chairman. He is the control case: what becomes of a founder who is never interrupted.",
      "The usual prediction is rigidity — the founder who cannot be told. The record is more mixed. After 1990 Oracle brought in outsiders to run its finances and operations, and one of them stayed for decades. A court that looked closely found that he had withdrawn from a decision in which he was conflicted. Staying did not make him uncorrectable. But notice who did the correcting. In Jobs's case a board did it to him. In Ellison's, the limits on record are ones he accepted. It is hard to learn from outside whether a limit you choose is a limit.",
      "## What leaving is for",
      "Set side by side, the three suggest that departure is not one experience with one meaning. Being removed teaches — if it teaches — that the institution is not you. Leaving by choice asserts that your judgment outranks the institution's. Never leaving means never finding out which of those is true.",
      "It also suggests something about the stories told afterwards. Jobs's is the one everyone knows, and it is the one that happens to match the oldest plot we have. Amodei's has no mythic template — there is no ancient story in which the hero leaves the kingdom, builds another across the valley, and is then asked to rule both — which may be why it is narrated as a feud instead. Ellison's is not a story at all. Staying has no plot.",
    ],
    againstTheFrame: [
      "The Hero's Journey is the least trustworthy instrument in this atlas for reading modern lives, because modern lives are narrated by people who have read it. Jobs told his own career as departure, ordeal and return, on a stage, twenty years after the events. Every profile since has had that speech in front of it. When a life fits the monomyth this well, the right inference is not that the pattern is universal but that the telling has been shaped.",
      "The essay also does what it warns against: it treats three corporate events as though they were inner events. A board vote, a resignation and a non-event are facts about governance. Reading them as stages of a soul assumes that institutions exist to stage the development of their founders. The colleagues who left with each of these men, and the far larger number who stayed behind, appear nowhere in the frame. A tradition that can only see the one who leaves is not seeing the leaving.",
    ],
    citations: [
      "Campbell, The Hero with a Thousand Faces (1949)",
      "Vogler, The Writer's Journey (1992)",
      "Murdock, The Heroine's Journey (1990) — on what the monomyth leaves out",
    ],
  },
  {
    slug: "the-island-and-the-kingdom",
    title: "The island and the kingdom",
    dek: "Possession and sovereignty are different things. An island is where the difference becomes hard to ignore.",
    figures: ["larry-ellison", "prospero", "king-arthur"],
    body: [
      "To own a place and to be sovereign in it are not the same condition, and most of the moral interest of powerful lives sits in the gap between them. Ownership is a relation to a thing: it can be bought, and its test is whether others can be excluded. Sovereignty, in the older sense the traditions preserve, is a relation to the people and the life inside a boundary: it cannot be bought, and its test is whether they flourish.",
      "## The bought island",
      "In 2012 Larry Ellison acquired nearly all of Lānaʻi. He did not conquer it; he closed on it, with a regulator's approval. What he acquired included the homes most residents rent and the businesses most of them work for. In the years since he has built greenhouses and rental housing and a wellness resort, and has moved there himself. Residents have described, to reporters, both real improvement and decisions taken with little discussion; they have also testified for and against his company's projects before county and state bodies, as citizens do.",
      "Nothing in that is illegitimate. It is what ownership permits. The difficulty is that the thing owned contains a town, and a town generates the expectations of a polity: to be consulted, to appeal, to be able to say no. Government hears some of that. Ownership has no organ for hearing the rest. A landlord who wished to be a good sovereign would have to invent one — and would then find he had limited himself in ways the deed never required.",
      "## The enchanted island",
      "Shakespeare saw the problem four centuries ago. Prospero rules his island completely, by an art no one else has. He is not a bad ruler; he is an absolute one, and the play registers the cost in the two inhabitants who were there first, one of whom serves in hope of release and the other in resentment. The plot is engineered so that Prospero can recover his dukedom. What the play is about is that, having every enemy in his power, he gives the power up.",
      "The usual lesson drawn is that Ellison is a Prospero who has not broken his staff. That is too quick. Prospero's renunciation is what lets the play end, and lives are not obliged to end well. The sharper observation is about the island itself. For Prospero it was never a home. It was where he perfected his power, and the measure of his maturity is that he leaves. The modern owner has done the reverse and moved in — which could be read as a deeper commitment to the place or as the collapse of any distance from it. The play has no opinion; it never imagined the magician might stay.",
      "## The kingdom",
      "The Arthurian material holds the opposite image. Arthur owns nothing in particular. In the Grail strand of the legend the king and the land are one body: when he is wounded it lies waste, and when he is healed it bears. He is sovereign exactly insofar as he is bound — to the Table, whose shape denies him a head seat, and to a law that in the end he must apply against those he loves.",
      "This is the conception Moore and Gillette revived when they described the King as the one who orders and blesses, and it is useful here less as a standard than as a contrast in kind. On this view sovereignty is a form of being owned. The king belongs to the realm more than the realm to him. Measured against that, the wealthiest proprietors of the present age are not failed kings. They are not attempting kingship at all. They are doing something else — owning — to which the vocabulary of sovereignty has been attached, sometimes by admirers and sometimes by themselves.",
      "## What the island shows",
      "An island makes the distinction visible because it removes the ambiguity that scale provides. A corporation can be said to serve customers, employees, shareholders, the future; its boundaries are abstract enough that no one can check. An island has a coastline and a census. One can ask of it the question that sovereignty is answerable to and ownership is not: how are the people who were already here?",
    ],
    againstTheFrame: [
      "The distinction this essay leans on comes from traditions with a nostalgia problem. KWML's King, Pearson's Ruler and the Arthurian wounded land all assume that good order flows from a rightly-centred individual. That is monarchism with a psychological vocabulary. The actual remedy for unaccountable ownership of an inhabited place is not a more mature owner; it is land reform, tenancy law and local government — none of which an archetypal frame can see, because none of them is a quality of a person. Reading Lānaʻi through Prospero risks turning a question of political economy into a question about one man's inner development, which is exactly the move that makes concentrated ownership seem tolerable.",
      "The essay also speaks about the residents of Lānaʻi while quoting none of them, and treats a Hawaiian island chiefly as a stage for a comparison between an American billionaire and two figures from English literature. The island has its own history of sovereignty, dispossession and plantation ownership that long predates 2012 and that this atlas has not researched. That is a real gap, not a rhetorical one.",
    ],
    citations: [
      "Shakespeare, The Tempest (c. 1611)",
      "Malory, Le Morte Darthur (1485); Weston, From Ritual to Romance (1920), on the wounded king and the waste land",
      "Moore & Gillette, The King Within (1992)",
      "Reporting on Lānaʻi is cited in the Ellison dossier's evidence ledger (Associated Press 2012; Bloomberg Businessweek 2022; Honolulu Civil Beat 2022–24)",
    ],
  },
];
