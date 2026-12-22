import type { Dossier } from "../../types";
import { DEMIS_HASSABIS_EVIDENCE, DEMIS_HASSABIS_SOURCES } from "./demis-hassabis.evidence";

export const DEMIS_HASSABIS: Dossier = {
  slug: "demis-hassabis",
  epithet: "The Problem-Setter",
  tension: "the laboratory versus its owner",
  centralQuestion:
    "How much of what a laboratory finds belongs to the person who chooses its problems — and how much of the laboratory is still his once it has an owner?",
  summary:
    "He co-founded a research laboratory, sold it to Google for the computing power to pursue its aim, and shared a Nobel Prize for a system built by a team that, on differing accounts, he co-led or another man led. A portrait of a man who chooses problems and people inside a company that is not his, written with a competitor's models and to be read as such.",

  opening: {
    heading: "Davos, January 2026",
    paragraphs: [
      "A disclosure first. This portrait was researched, drafted, reviewed and edited with models made by Anthropic. Anthropic competes with Google DeepMind and, in biology, with Isomorphic Labs.[e72] Google is reported to be an investor in Anthropic; that is recorded in this collection's portrait of Anthropic's chief executive, not in the ledger below. The researcher who shared the Nobel Prize with this portrait's subject left Google DeepMind for Anthropic.[e67] The two companies took different positions on the Pentagon's terms: Google accepted them and Anthropic is reported to have refused.[e64] And one anonymous former employee, quoted in a source cited below, measures him against Anthropic's chief executive; that comparison is not repeated here and nothing rests on it.[e70] A reader should weigh every judgement that follows, hostile or kind, knowing all of this.",
      "In January 2026, at Davos, Demis Hassabis gave an interview to Fortune. He was then chief executive of two companies with one parent: Google DeepMind, and the drug-discovery company Isomorphic Labs.[e44][e43] He gave his account of selling DeepMind to Google twelve years earlier: “what mattered to me was not the money, it was the mission”.[e19] In the same answer he said the founders had known that they were in some ways underselling.[e19] What he received has never been published.[e21]",
      "He described the laboratory as Google's engine room, said he was proud of having got it releasing products quickly again, at calculated risk, and said that commercial success was needed to pay for science that is given away, with a balance to be kept between the two.[e103] He also said that after a day of meetings he works a second shift of thinking and research, from about ten at night until four in the morning. No independent witness to it is in this record; Fortune has repeated it in its own voice, and a company spokesperson has said that he covers two time zones.[e61]",
      "The interview holds the two things this portrait is about: a laboratory whose problems he chose, and an owner whose engine it had become. Seven months later Alphabet changed his title; why is not established.[e69][e70]",
    ],
  },

  acts: [
    {
      title: "Games",
      years: "1976–2005",
      paragraphs: [
        "He was born in London in July 1976.[e1] Nearly everything this atlas can say about the next thirty years comes from Wikipedia, and should be read as an encyclopedia's account, not as checked fact. By its account he was a strong chess player as a child, finished his A-levels at sixteen, was co-designer and lead programmer of the game Theme Park at seventeen, and took a double first in computer science at Cambridge in 1997.[e3][e5][e6][e7]",
        "He worked at another games company, left in 1998 and that July founded his own studio, Elixir.[e8][e9] It shipped two games, the first later than planned, a delay he is said to have put down to his own underestimate of the time needed.[e10][e11] In April 2005 it announced that it was closing; the statement attributed to him put the cause in the state of the industry.[e12]",
      ],
    },
    {
      title: "Neuroscience and a company",
      years: "2005–2013",
      paragraphs: [
        "He took a doctorate in cognitive neuroscience at University College London in 2009.[e14] His first paper, by Wikipedia's account, reported in 2007 that patients with damage to the hippocampus could not imagine new experiences, and Science listed the work among the year's breakthroughs.[e13] In 2010, with Shane Legg and Mustafa Suleyman, he founded DeepMind in London.[e15] In December 2013 seven of its researchers posted a preprint on software that learned to play Atari games, the work reported to have drawn Google's interest. He is not among the authors of that preprint; the later journal version was not checked for this atlas.[e17]",
      ],
    },
    {
      title: "Inside Google",
      years: "2014–2019",
      paragraphs: [
        "Google confirmed in January 2014 that it was buying the company. The price has never been disclosed; reports range from four hundred million pounds to six hundred and fifty million dollars.[e18] By his later account he sold for Google's computing power.[e19] As part of the sale Google was reported to have agreed to set up an ethics board; TechCrunch later wrote that it had apparently been set up because of the founders' own concerns.[e20][e101] That December MIT Technology Review described him as setting one up inside Google and took it as a sign that he expected swift progress. “We’re still playing Atari games currently,” he said of its subject, laughing by the magazine's account. “But we are on the first rungs of the ladder.”[e20]",
        "In March 2016 the same magazine reported that DeepMind had an internal board. He said that its members' names would probably be disclosed shortly, that he was also working to convene an outside board shared among several companies, and that his engineers did not yet need ethics advice.[e101] In October 2017 TechCrunch's question whether the names would be published went unanswered on the record. No page opened here shows the names published or the outside board convened.[e101]",
        "The results of these years were in games. DeepMind's AlphaGo beat Lee Sedol in Seoul in March 2016, and in 2017 a paper on a program that taught itself chess and shogi listed David Silver first of thirteen authors and Hassabis last.[e23][e29] A reader outside the field should know what that place means. In this literature the last name on a paper is conventionally the senior author's, the person who directed the work; it is not a measure of how little he did, and it does not say what his part was. A Fortune writer who had interviewed him described how he ran the laboratory: assigning teams to large problems, moving staff towards the approaches that showed most progress, and closing projects that missed their milestones.[e113]",
        "DeepMind's health division was built and led by Suleyman, and what follows was the company's conduct and a hospital's. No opened source describes Hassabis's part in it; he was the company's chief executive throughout.[e24][e15] A hospital trust gave DeepMind identifiable records of about 1.6 million patients; in 2017 the Information Commissioner found that the trust had broken data-protection law, and a later civil claim against Google and DeepMind failed.[e24][e26][e42] Suleyman had written that patient data would never be linked to Google accounts, products or services; in 2018 and 2019 the unit itself moved to Google Health, and its independent review panel was disbanded.[e33][e36] In August 2019 DeepMind placed Suleyman on leave; a spokeswoman said he was taking time out, and Bloomberg wrote that it followed controversy over projects he had led. Staff complaints about his management were later reported, and he has said publicly that he got it wrong.[e35]",
      ],
    },
    {
      title: "Proteins and the merger",
      years: "2020–2024",
      paragraphs: [
        "In November 2020 DeepMind's AlphaFold 2 won a competition in protein-structure prediction. By Wikipedia's account the organisers called the problem essentially solved, and other researchers noted that about a third of its predictions were not accurate enough and that how proteins fold remained unexplained.[e38] Who led the work is told two ways. Fortune describes John Jumper, whom DeepMind had hired for the purpose, as leading the team; MIT Technology Review has Jumper and Hassabis leading it together. Jumper has written that Hassabis took a chance in giving him the team six months after his doctorate.[e108] In July 2021 the paper appeared in Nature with its code, and a public database of some two hundred million predicted structures followed; a Fortune writer called it a multi-billion-dollar opportunity given away.[e40][e113] That November Alphabet announced Isomorphic Labs, with Hassabis leading it as well as DeepMind.[e43]",
        "Senior managers at DeepMind were reported to have tried for years to negotiate an independent legal structure inside Alphabet, and the talks were reported called off in May 2021. Bill Gates, citing a biography this atlas has not read, has said that Hassabis and Suleyman were the ones negotiating.[e39][e112] In April 2023 Google merged its own research group, Google Brain, with DeepMind, and made him chief executive of the result.[e44] The next month he signed a one-sentence public statement on the risk of extinction from AI.[e45] In May 2024, launching AlphaFold 3, he said there were no current plans to release its full code. Researchers could use the model through a non-commercial server from the first day; scientists criticised the withholding; the code was released for academic use that November.[e50] In October 2024 he and Jumper were awarded half of the Nobel Prize in Chemistry.[e51]",
      ],
    },
    {
      title: "Google DeepMind",
      years: "2025–2026",
      paragraphs: [
        "In February 2025 Google removed from its AI principles the section promising not to pursue weapons or surveillance applications. The post that accompanied the change carries the names of Hassabis and James Manyika; the two sentences of it read here say that democracies should lead in AI, guided by values such as freedom, equality and human rights, and speak of a global competition for leadership.[e53] That year British parliamentarians accused Google DeepMind of breaking safety commitments, which it denied, and Google released a model that Fortune credited to him as a competitive success.[e57][e59] In April 2026 Google agreed to let the American defence department use its models for any lawful purpose; several hundred employees objected, and no statement of his was found.[e64]",
        "At the launch of a biography of him in April 2026 he said, as reported, that what weighed on him more than the commercial race was getting human-level AI built safely. The biographer, beside him, said that after more than thirty hours with him and conversations with about a hundred others he judged his first motive to be scientific discovery.[e105][e114] In June Jumper left for Anthropic, giving no reason.[e67] In July Hassabis proposed an industry-funded standards body for frontier AI, with voluntary review that might later become mandatory. Yoshua Bengio said he understood the pragmatic case but wanted a set path to a mandatory scheme, and independent audit; other critics said such bodies suffer from conflicts of interest.[e68]",
        "On 5 August 2026 Alphabet announced that he would become chairman of Google DeepMind and chief scientist of Alphabet, a title Jeff Dean had held until that day, with daily operations passing to Koray Kavukcuoglu. No one was given the title of chief executive.[e69][e44] There are at least four accounts. His note to staff, as quoted, said he wanted time and space for the larger picture; as paraphrased, it also said that human-level AI was close at hand, and that he would give more time to Isomorphic.[e69] Fortune reported three missed release dates, which Google did not dispute; three anonymous engineers told it that power was moving to California, and one that he had never seen Hassabis in the part of the office where Gemini is built.[e70] Google called it an expanded role, said the laboratory kept its autonomy, and through a named spokesperson called the suggestion that he was not engaged baseless.[e70] TechCrunch later wrote that he had left the post to focus on drug discovery.[e69] This atlas cannot choose among them.",
      ],
    },
  ],

  person: [
    "Almost everything personal in this record is something he told an interviewer. This atlas neither read his biography nor saw the documentary made about him, so the man described here is largely the one who appears in magazine interviews, more than half of them in one magazine.[e63]",
    "On the record he is measured, and not always consistent. At Davos in January 2026 he was reported calling human-level systems far off; in August his note was paraphrased as calling them close.[e60][e69] He was on record, by Fortune's account, as advocating against moving fast and breaking things; in 2026 he said he was proud of fast releases at calculated risk.[e111][e103] The two people in this file who claim to have watched him at length, a reporter and a biographer, describe a director who picks problems and closes failing projects, and a man whose first motive is science. Both are interested witnesses, and they are the only ones here who say they looked.[e113][e114]",
  ],

  gift: [
    "What the record shows most firmly is a setter of problems. He co-founded a laboratory, led it for sixteen years and, by a reporter's first-hand account, decided what its teams would attempt.[e15][e69][e113] The opened accounts differ on how far its best-known results were led by him: one has Jumper leading the protein work, another has the two leading it together, and Jumper's own account is that Hassabis gave him the team.[e108] On the chess and shogi paper he stands in the senior author's place; the 2013 Atari preprint does not carry his name.[e29][e17] Choosing a problem, and a person for it, is distinct from carrying out the experiments. In laboratory science it is also what leading the work ordinarily means, and this file cannot say how much more than that he did.",
    "The second is that the laboratory gave its best result away: code published with the paper, and predicted structures in a public database, which a company statement in his name described as the keeping of a pledge.[e40] The third is early attention to oversight. The board was reported as set up because of the founders' own concerns, and in 2016 he said he was working to convene an outside one across companies.[e101] Whether that came to anything is not in the pages opened.",
  ],

  cost: [
    "The costs are easier to list than to assign. Several safeguards publicly associated with the laboratory are not visible in the pages this atlas could open: the ethics board reported as a condition of the sale, whose members are named in no page opened; the separate legal structure, reported as sought and not obtained; the health unit's review panel, disbanded.[e20][e101][e39][e36] Google's exclusion of weapons applications was withdrawn in 2025, and the post that accompanied the change carries his name.[e53] He is reported, in pages this atlas could not open, to have signed a narrower personal pledge about lethal autonomous weapons in 2018, and to have said in 2025 that the company's values were unchanged and that he still opposed automated warfare.[e32][e54] These are different undertakings, and nothing here shows the one contradicting the other. In each case the decision recorded is Google's or the company's. What is his is the choice of 2014, the statements he made about the board, and his name on the post of 2025.[e19][e101][e53]",
    "A second cost is to openness. The code of the model that succeeded the one given away was held back for six months, and released for academic use after scientists had criticised the withholding. Who decided is not recorded, and the drug company he also leads was a user of the model.[e50]",
  ],

  shadow: [
    {
      system: "tarot",
      archetypeSlug: "justice",
      grammar:
        "poles — the site records each card in fullness with an active and a passive shadow either side; the passive pole is the one in view here, and no reversal is drawn",
      episode:
        "The board was reported as Google's undertaking, and as the founders' own demand; the statements read here are his. In December 2014 he was described as setting up an ethics board and said, laughing, that the company was still playing Atari games but was on the first rungs of the ladder. In March 2016 he said that the members' names would probably be disclosed shortly, that he was working to convene an outside board shared among companies, and that his engineers did not yet need ethics advice. In October 2017 a reporter's question whether the names would be published went unanswered on the record.[e20][e101]",
      evidence: ["e20", "e101", "e28"],
      reading:
        "The site's Justice is honest accounting: in fullness she names cause and consequence accurately and holds to account. Its description of her passive shadow begins “The scale refused.” Nothing here is a refusal. What the episode has of that pole is smaller: an account said to be coming, by the person best placed to give it, which in the pages opened is never given. A safeguard cited in public could not be examined by the public, because no one was told who sat on it.",
      limits:
        "The card, as the site gives it, concerns a person's accounting to himself. It is stretched here to an institution's accounting to the public, and the rest of the passive pole's wording, in which consequences are other people's fault, has no support in this record and is not applied. The undertaking was reported as Google's, and whether to publish the names may not have been his to decide. In the same interview he said he was working to convene an outside board shared among companies, which is the opposite of keeping scrutiny in his own hands, and one report attributes the internal board itself to the founders' concerns.[e101] His judgement in 2016 that game-playing software needed no ethics review may have been right. DeepMind set up a separate research unit on ethics in 2017, and a later interview that this atlas could not open is said to have him describing the board as having evolved into other structures.[e28][e20] Whether the board met is unknown, so that it may have worked unseen. None of that supplies the names. He said they would probably be disclosed shortly; in the pages opened here they never are, and neither is the outside board.",
    },
  ],

  counterReading: [
    "The strongest objection is that there is nothing archetypal here at all. “The Problem-Setter” describes the ordinary role of a principal investigator, performed at industrial scale. Senior scientists do not run the experiments. They choose the problem, the people and the standard, sign last, and are held responsible, and laboratories have worked that way for generations. On this reading the hired team leader, the last place on the author list and the shared prize are the normal signature of leading the work.[e108][e29][e51] The question of how much of a laboratory's findings belongs to its director would then dissolve most laboratory heads alike, and a title that makes a figure out of a job description has mistaken an occupation for a character. The file has first-hand support for this reading, and no reading below answers it.[e113]",
    "The second objection is to the title, which was changed in the editing; both versions deserve suspicion. This collection began with “The Polymath — discovery versus mastery”. It was tested and dropped. The word occurs in no page opened for this atlas.[e109] It rested on a prodigy story that reaches this file almost entirely through Wikipedia, which disagrees with itself on one point: his biography there makes him lead AI programmer on a game whose own article does not name him and which shipped three years after he left.[e3][e5][e6][e7][e8] And the tension restated his own description of himself, as a scientist with something larger than the commercial race on his mind.[e105] The replacement is the atlas's coinage too. It occurs in no opened page either, and it leans on two interested witnesses and one grateful post.[e113][e114][e108] “The laboratory versus its owner” may flatter him in another way, by making Google the antagonist of a story in which he sold willingly and, by his own account, thinks the commerce and the science must be balanced, not opposed.[e19][e103] His remark that AI should not come only from twenty square miles of America is part of his own pitch for a London laboratory, and this title repeats the pitch.[e105]",
    "The opposite objection is that the portrait is still too generous. Seen coldly, the 2013 preprint reported to have drawn Google's interest does not carry his name, and the chemistry prize is shared with a researcher who by one account led the team and by another led it with him, for a paper with many authors, resting, some researchers objected, on earlier insights and a public database.[e17][e51][e108][e52] The result for which he was honoured took the form of winning a competition, and other researchers' caveat was that predicting structures is not explaining how proteins fold.[e38] The reply is that what came of it was a public database of structures, not a trophy.[e40] The first draft of this portrait leaned this way throughout, and the review of it found the lean unsupported. On seven websites, with the biography unread and his publications unsearched, neither the mere manager nor the working scientist can be established.",
    "The fourth is structural. Since 2014 he has been an executive of a company he does not control. The move of the health unit, the merger, the change to the principles and the defence agreement were decisions of Google's.[e33][e44][e53][e64] A portrait organised around his choices credits and blames him for what an owner decided. The same structure bears on his public statements. A proposal for industry-funded, initially voluntary oversight comes from the head of a unit whose owner would be overseen, and critics quoted by Fortune said such bodies suffer from conflicts of interest. Bengio's objection was different: that the scheme is voluntary and needs a set path to becoming mandatory.[e68] Bill Gates's remark that he is privately concerned is another man's testimony about a private state, and Gates added that an industry cannot be counted on to regulate itself.[e112]",
    "The fifth concerns this file. Thirty-five of the sixty-five news and magazine pages cited below are Fortune's. The admiring interview of January and the anonymous staff accounts of August come from the same magazine, which has an interest in him as a character either way.[e61][e70] The anonymous engineers spoke in a report about delayed models, a union drive and a dispute over defence work, and are parties to those. The biography was not read.[e63] This atlas is a party too, as its disclosure says. What is described here may be a magazine's recurring character more than a person.",
  ],

  readings: [
    {
      system: "jungian",
      archetypeSlug: "magician",
      claim:
        "The stated aim — to understand intelligence and then apply it to everything else — together with the sale made for the means, the result given away and the signed warning about consequences, can be read through Pearson's Magician, whose desire the site gives as understanding the fundamental laws of how things work and whose fear is unintended negative consequences.",
      evidence: ["e19", "e107", "e45", "e40", "e68", "e101"],
      theory: "Pearson, Awakening the Heroes Within (1991).",
      illuminates:
        "Why the same person could sell a laboratory for computing power, publish its best result free and sign a statement about extinction without, on his own account, any contradiction: in this archetype the wish to transform and the dread of what transformation brings belong together.",
      cannotEstablish:
        "That the aim is his inner motive and not a mission statement. Every item is a public utterance by a company's head, and the reading is easy to satisfy: most founders of AI laboratories state a large aim and a fear of consequences. It also needs him to be the one who transforms, and the accounts of who led the work differ. What would count against it is evidence that the stated fear changed nothing he did. His name on the post of 2025 is a candidate; his effort in 2016 to convene an outside board is a candidate the other way.",
      alternative:
        "Positioning. A laboratory that says its product may be dangerous and that it alone is careful has described both its importance and its licence to continue.",
      confidence: "contested",
    },
    {
      system: "heros-journey",
      archetypeSlug: "mentor",
      claim:
        "In the laboratory's best-documented results one of his recorded functions is the Mentor's: the one who chooses and equips someone else for the deed.",
      evidence: ["e108", "e29", "e113"],
      theory: "Vogler, The Writer's Journey (1992), after Campbell, The Hero with a Thousand Faces (1949).",
      illuminates:
        "The site's Mentor bestows tools and does not carry them. A team handed to a researcher six months past his doctorate, and a director who assigns problems and moves people towards what is working, are consistent with that.",
      cannotEstablish:
        "What kind of leader he was. The evidence is one public post by a departing colleague with every reason to be gracious, one reporter's account, and the senior author's place on a paper, which is where a director's name goes by convention. The mask's core in the site's file is stepping aside and accepting obsolescence, and the record has him leading the laboratory for sixteen years, co-leading the protein work by one account, and receiving a quarter of the Nobel Prize. The mask's trap is over-reliance by the hero or an inability to let him face his own ordeal; nothing here shows either or its absence. Its shadow pole is not applied.",
      alternative:
        "Management. Laboratory directors assign teams and sign last; that is the job, not a mask.",
      confidence: "speculative",
    },
    {
      system: "jungian",
      archetypeSlug: "ruler",
      claim:
        "Sixteen years as chief executive, and the reported attempt to secure a separate legal structure, can be read through Pearson's Ruler as stewardship of something that could not be delegated — with the difficulty that the realm was never his.",
      evidence: ["e15", "e39", "e112", "e44", "e69", "e70", "e103"],
      theory: "Pearson, Awakening the Heroes Within (1991); Mark & Pearson, The Hero and the Outlaw (2001).",
      illuminates:
        "The site sets the Ruler and the Magician as opposites. That opposition describes his position better than either archetype does alone: the one who wants to understand how things work, employed inside another party's order, and reported to have asked for his own.",
      cannotEstablish:
        "That he sought to rule. The talks are known from reporting this atlas did not open and from one man's relay of a biography it did not read; that relay names him as a negotiator and says the aim was special governance of the technology, which is a safeguard and not a throne. The site's Ruler ends with successors raised on purpose and a sovereign able to step down. Whether August 2026 was that is left open by the conflicting accounts, and this reading must not be used to close it.",
      alternative:
        "A senior employee. The owner set the structure at the sale in 2014 and again at the merger in 2023, and an archetype of sovereignty has little purchase on someone who never held it.",
      confidence: "contested",
    },
  ],

  divergence: [
    "The traditions disagree about him along the line of the tension. Pearson's Magician and the hero's-journey Mentor are figures of knowledge; the Ruler is a figure of order, and the site records Magician and Ruler as each other's opposite. None of them has a place for the fact the counter-reading leads with: that a laboratory's work is done by many people under a director, and that this laboratory's order belonged to someone else. Archetypes describe persons. A research organisation inside a corporation is not one.",
    "Of the three readings, the Ruler comes from outside the family the title suggests. Pearson's Explorer was drafted as a fourth and is declined. It read the sequence of fields — games, neuroscience, machine learning, drug discovery — as a refusal to be fenced in, and it existed to give the collection's first title a reading. Its early moves rest on Wikipedia. The trap the site records for it, chronic dissatisfaction, rootlessness and the avoiding of commitment, is contradicted by sixteen years at one institution in one city. And his own account is of a single aim pursued throughout.[e15][e107]",
    "Two shadow readings were drafted and withdrawn. Moore and Gillette's Magician, through its active pole the Detached Manipulator, was applied to the withholding of AlphaFold 3's code. It rested on one trait of six, on a decision-maker nobody has recorded and on a personal advantage nothing here shows, and the scheme is a theory of masculine initiation with nothing to say about a release policy.[e50] Pearson's Magician was applied to the ethics-board statements and withdrawn because the trap the site records for it, manipulation, playing god and ignoring consequences, does not describe a man who set up one board and tried to convene another. That episode is read above through Justice, and the fit there is partial too.",
    "Other lenses were declined. Moore and Gillette's Precocious Child is described on the site as the source of child prodigies and would have suited the legend; it was declined because the childhood rests on Wikipedia and on his own telling, because nothing later may be explained by it, and because this record contains nothing of the initiation the scheme describes. The Hero of Campbell and Vogler was declined because it is the shape the press coverage already has. Faust appears below as a mirror. The site files him under the Devil card of the Tarot, and it is the story that is borrowed, not the card.",
    "The removal of the weapons section is not read as a shadow episode. It was Google's act; his words on it are known here from two quoted sentences and from summaries of interviews that could not be opened. That is too little to read.[e53][e54] This atlas offers no Enneagram type and no Myers-Briggs type for him, and applies neither astrology nor the chakras.",
  ],

  mirrors: [
    {
      slug: "leonardo-da-vinci",
      similarity:
        "This is the mirror of the figure the press describes and of the title this collection first gave him: a name attached to work in fields usually kept apart. The site's line on Leonardo is of notebooks across anatomy, hydraulics, painting and engineering; here the list is games, memory research, machine learning and protein structure.[e6][e13][e23][e38]",
      difference:
        "Leonardo's notebooks are one hand. The results here are papers with many authors, produced on a corporation's computers: on one he stands in the senior author's place, on another he is co-leader by one account and the giver of the team by another, and the 2013 preprint does not carry his name.[e29][e108][e17]",
      reveals:
        "What the dropped title would have needed in order to hold: the same person doing the work in each field. The record has him programming games, on Wikipedia's account, and writing a thesis; after 2010 it has him founding, choosing problems and people, signing and speaking.[e6][e14][e15][e113]",
      misleads:
        "It is the most flattering mirror available, which is the reason to distrust it, and it fails him by a test no head of a modern laboratory would pass. It imports solitary authorship and the prestige of the Renaissance into the description of a directed research programme, and so makes ordinary scientific leadership look like a falling short.",
    },
    {
      slug: "faust",
      similarity:
        "A bargain struck for the means to know. By his own account he sold the company in 2014 for computing power, in order to reach sooner the questions he wanted answered.[e19]",
      difference:
        "Faust deals alone, for himself, with a party that intends his ruin. This was the sale of a company to another company, with a safeguard reported as a condition and, by one report, asked for by the sellers; and one of its later results was a scientific instrument given away.[e20][e101][e40] The site's line on Faust is of chains accepted for the shining thing. No chain is documented here.",
      reveals:
        "The question a seller in his position cannot avoid: what was given up, and whether its price could have been known on the day. The terms were never published, what he received is unknown, and the board reported as a condition is not visible in the pages this atlas could open, which is a statement about seven websites and not about the board.[e18][e21][e20]",
      misleads:
        "It decides in advance that the bargain was a bad one and that the buyer is a devil; the site files Faust under the Devil card. The record cannot show that he lost anything he wanted, and the largest result came after the sale and by means of it. The mirror concerns the sale of 2014 and bears on no later event. This is also the third portrait in this collection to use Faust as its unflattering mirror, after those of two other heads of AI laboratories. The repetition is a weakness of the atlas's stock of mirrors, not a finding about three men. And the buyer cast here in the devil's part is a competitor of the maker of this atlas's models, and reported to be an investor in it.",
    },
    {
      slug: "merlin",
      similarity:
        "Knowledge in the service of a sovereign who is someone else. The site's Merlin is the wizard-adviser to power; since 2014 Hassabis has worked inside a company he does not own, and in 2026 his title became chief scientist of its parent.[e18][e69]",
      difference:
        "Merlin has no payroll, product or laboratory, and advises a king he helped to make. Hassabis was a chief executive for sixteen years, with staff, products and release dates to answer for.[e15][e44][e103]",
      reveals:
        "The site's Pearson file sets Magician against Ruler. The mirror asks who decides what is done with what the magician makes, and in the three cases cited the record's answer is the owner.[e33][e44][e53]",
      misleads:
        "It flatters both parties, making a corporation a rightful king and an executive a sage above the fray. It suggests an adviser without responsibility, which sixteen years of running the place contradict. And a legend has an ending, which a reader may be tempted to fit to the change of 2026; the accounts of that change conflict, this atlas has not resolved them, and the mirror gives no help in doing so.[e70]",
    },
  ],

  unresolved: [
    "Three things are open. Whether he chose the change of August 2026 or was given it is not established, and his new titles have not been defined in anything opened here.[e69][e70] This atlas found nothing later than a directorship and a financing, and its searches may simply not have reached further.[e71][e72]",
    "The second is whether the medicine comes. The drug company founded on AlphaFold has raised some 7.7 billion dollars in three rounds, has collaborations with two large pharmaceutical firms and, by his account, about seventeen programmes; by two Fortune reports it had no medicine in human trials in May 2026 or in mid-December.[e56][e66][e72][e48] By his own statement the road from a disease target to a drug ordinarily takes about ten years, and the company was announced five years ago.[e48][e43] By solving disease he is reported to mean a repeatable method, not a cure.[e110] On that definition the claim cannot yet be tested.",
    "The third is the question the portrait began with. If the commerce pays for the science, as he says, then the laboratory and its owner want the same thing and the bargain of 2014 was sound.[e103] If the owner sets the terms on which the science is done, what is released and what withheld, then the bargain cost something that no published term records.[e50][e53] The record has an episode on each side, a result given away and its successor held back, and cannot weigh them.[e40][e50]",
  ],

  mirrorQuestions: [
    "What did I trade for the means to do my work — and when did I last check whether the conditions I set are still in force?",
    "When I say the thing I do for money pays for the thing I care about, which of the two gets my day?",
    "When a result is shared, how do I say which part of it was mine — and would the others say the same?",
  ],

  adversarial: [
    {
      objection:
        "The first draft said, in its summary, that he shared a Nobel Prize for the work of one of his laboratory's teams, and that the laboratory's best-known results were led by others. Its own ledger did not support that. One magazine says John Jumper led the protein work; another says Jumper and Hassabis led it together; the prize names both. The draft counted his place at the end of an author list as a sign of distance without saying that in this field the last place usually marks the senior author, treated a 2013 preprint as if it were the whole record of that work, and overlooked a reporter's first-hand account, on a page it had opened, of how he chose problems, staffed them and closed projects down.",
      resolution:
        "The summary, the acts, the section on the gift, the counter-reading and the Leonardo mirror now give both accounts of the protein work wherever one was given. A plain sentence says what last authorship conventionally signals. The Atari sentence is confined to the 2013 preprint and says the journal version was not checked. The reporter's account is a new ledger record, used in the acts, the gift and the Mentor reading. The opposite reading now leads the counter-reading and stands as dissent: that this is the ordinary role of a principal investigator at industrial scale, and that there is nothing archetypal in it. The author list of the AlphaFold 2 paper is still not in the ledger. On seven websites, without the biography, this atlas can establish neither reading.",
      unresolved: true,
    },
    {
      objection:
        "The disclosure was incomplete. This atlas is written, reviewed and edited with models made by Anthropic. Anthropic competes with Google DeepMind and with Isomorphic Labs; Google is reported to be an investor in Anthropic; the man who shared his Nobel Prize has joined Anthropic; Anthropic refused the defence terms that Google accepted; and an anonymous critic quoted in the sources measures him against Anthropic's chief executive. The review found that nearly every omission in the draft ran against him: half of a quotation, his statement that he was convening an outside ethics board, his biographer's testimony, a reporter's account of his management, the drug company's programmes.",
      resolution:
        "The disclosure now opens the portrait and the source note and states each of those interests; the investment is given without a figure, on the authority of another portrait in this collection, because no page opened for this one records it. The comparison with Anthropic's chief executive is not repeated. The omitted material was restored, including the two items that cut against him: his note of August 2026, paraphrased as saying human-level AI was close, seven months after he was reported calling it far off, and a ledger record of an unsourced press estimate of what he made from the sale, beside the sentence that what he received has never been published. None of this removes the difficulty. A portrait of a competitor's research head, produced and checked by the competitor's tools, should be read as an interested document until someone independent has checked it against the biography and the original interviews.",
      unresolved: true,
    },
    {
      objection:
        "The title this collection first gave him, “The Polymath — discovery versus mastery”, did not survive the portrait written under it. The word appears in no page opened; the prodigy story behind it reaches the file through Wikipedia, which contradicts itself on one point; the tension restated his own description of himself; and the reading nearest the title was, by the draft's own account, its weakest. To keep a grand title in order to take it apart is to argue with a claim nobody in the record made.",
      resolution:
        "The title is now “The Problem-Setter” and the tension “the laboratory versus its owner”. The Explorer reading, written to support the old title, was moved to the lenses declined, and Leonardo is kept as the mirror of the press's figure and introduced as that. The new title is challenged in the counter-reading on three grounds, and those objections stand: it is also the atlas's coinage, found in no opened page; it rests on two interested witnesses and one grateful post; and it may be nothing more than a description of a laboratory director's job.",
      unresolved: true,
    },
    {
      objection:
        "Both shadow readings in the draft failed the traditions they named. The withholding of AlphaFold 3's code was read as Moore and Gillette's Detached Manipulator on one trait of six, with no recorded decision-maker, no shown personal advantage, a motive that was critics' inference, and a scheme of masculine initiation applied to a release policy. The ethics-board statements were read as the trap of Pearson's Magician while conceding that none of the trap's words — manipulation, playing god, ignoring consequences — described what happened; and that reading cut his 2014 remark short and left out that in 2016 he said he was convening an outside board.",
      resolution:
        "The first episode was deleted as a shadow reading; its facts remain, as the company's, in the account of costs. The Pearson reading was withdrawn as well, since the trap's wording could not honestly be made to fit. One episode is kept, resting on his own reported statements about the board, and is read through the passive pole of the Tarot's Justice. The remark of 2014 is now given whole and the outside board is carried in the episode and its limits. The fit is still partial: the site's card is about a person's accounting to himself, and only one phrase of its passive pole applies. Whether an expectation that was not seen to be kept deserves an archetype's name at all is left open.",
      unresolved: true,
    },
    {
      objection:
        "Several passages worked by placement. A pledge about lethal autonomous weapons that he is reported to have signed in 2018, in a report this atlas could not open, stood beside the 2025 post that carries his name, as though one broke the other. An allegation that the company had mishandled a staff complaint, in which he is not named, was listed among his costs. A co-founder's leave of absence followed the health-data story with only one of the two contemporary explanations given, and with an investigation known only from unopened reports. An email in which one man reported another's fear of him was placed after a sentence about a forecast. And an objection about conflicts of interest was credited to Yoshua Bengio, who had made a different one.",
      resolution:
        "The two weapons undertakings are now described as different in scope, with his reported statement that he still opposed automated warfare beside them and a sentence saying that nothing shows a contradiction. The sentence about the 2022 complaint was deleted, and its record and source removed from the ledger. The passage on the co-founder gives both explanations that appear on the opened page, with his own later statement, and nothing about an investigation. The email and its record were cut. Bengio's objection is stated as he made it, and the conflict-of-interest objection is given to the critics who made it.",
    },
    {
      objection:
        "The draft opened on his own anecdote of a second working shift from ten at night to four in the morning, named the section after it, and set it beside the change of title and the word of anonymous staff, which suggested an answer to why his role changed in August 2026 that this atlas does not have. The mirrors did the same in passing: Faust and Merlin each named a story about that change in order to decline it.",
      resolution:
        "The opening now leads with what he was doing and saying in January 2026, gives the second shift as his account in one sentence with its two non-independent echoes, and says at that point that the reasons for the later change are not established. The staff accounts were moved to the act that concerns them and are given in their own narrower terms, with Google's replies and a fourth account from TechCrunch. Faust is restricted to the sale of 2014; Merlin keeps one caution and no longer names the story. The accounts of August 2026 still conflict, and nothing here chooses among them.",
      unresolved: true,
    },
    {
      objection:
        "Faust is now the unflattering mirror in three portraits of heads of AI laboratories in this collection. Here the likeness is closer than in the others, because there was an actual sale for the means to know, on terms never published. But the site files Faust under the Devil card; the buyer in this case both competes with the maker of this atlas's models and is reported to hold its shares; and the mirror's force came from safeguards missing from a record of seven websites, which is not the same as missing.",
      resolution:
        "The mirror is kept. It now names its card, says in terms that this is the third portrait to use it and that the repetition is a weakness of the atlas's stock of mirrors, speaks of a board not visible in the pages opened and nowhere of safeguards lost, and is confined to the sale. No better unflattering mirror was found among the figures the site holds. That one legend has been made to serve for three competitors remains a limit of the collection.",
      unresolved: true,
    },
  ],

  evidence: DEMIS_HASSABIS_EVIDENCE,
  sources: DEMIS_HASSABIS_SOURCES,
  verifiedOn: "2026-12-22",
  verification: {
    level: "search-corroborated",
    note: "A disclosure first. This portrait was researched, drafted, reviewed and edited with models made by Anthropic. Anthropic is a competitor of Google DeepMind and, in biology, of Isomorphic Labs. Google is reported to be an investor in Anthropic; no page opened for this portrait records that, and it is taken from this collection's portrait of Anthropic's chief executive. The researcher who shared the Nobel Prize with this portrait's subject left Google DeepMind for Anthropic in 2026. Anthropic and Google took different positions on the Pentagon's terms for military use of their models: Google accepted them and Anthropic is reported to have refused. One anonymous former employee quoted in a cited Fortune report compares him with Anthropic's chief executive; the comparison is not repeated and nothing rests on it. One cited page is a report about Anthropic's own work. A reader should weigh the portrait knowing all of this. On the sources: research on 22 December 2026 opened and read pages on seven hosts only: Fortune, TechCrunch, MIT Technology Review, NPR, OpenAI, arXiv (abstract pages, not paper bodies) and Wikipedia (as raw wikitext, used as a finding aid). Of the 103 sources cited below, 81 were opened: 13 Wikipedia pages, 3 arXiv abstracts and 65 news or magazine pages, of which 35 are Fortune's, 20 TechCrunch's, 8 MIT Technology Review's and 2 NPR's. Several of the Fortune pages are syndicated Bloomberg or AFP copy, and most opened articles were read in the passages that concern him, not end to end. The other 22 sources were not opened and are marked so in their citations: among them the 2026 biography by Sebastian Mallaby, the Wall Street Journal's reporting on the autonomy talks, The Information's report of the 2014 terms, the TIME and Axios interviews of 2023 and 2025, the Google post of February 2025 that carries his name, his essay of July 2026, the Information Commissioner's documents, the Court of Appeal judgment, the Nobel press release, his thesis and his 2007 paper. Of the seventy-one records, twelve have Wikipedia as their only opened source, which covers nearly all of his life before 2010; two, the 2018 weapons pledge and his reported remarks of February 2025, have no opened source at all and rest on search excerpts. The portrait carries two verbatim quotations of him, each from an interview as published by the outlet that conducted it (MIT Technology Review, 2014, given in full; Fortune's transcript, 2026); his remarks at public events, known from journalists' reports, are paraphrased. Words quoted in the shadow reading are the site's own. Citations for sources whose headlines assert more than the records do have been reworded neutrally and carry no link. Some records were made from opened pages and are not in the research notes' own list of events: chiefly the 2016 description of the internal ethics board and of his effort to convene an outside one, a Fortune writer's account of how he ran the laboratory, his biographer's remarks at the book's launch, and the press's use of the word prodigy. Not recorded at all: the author lists of the AlphaFold 2 paper and of the journal version of the Atari work. The childhood and games-industry record, the terms of the 2014 sale and what he received from it, his part in the health-data arrangement and in the 2019 leave of a co-founder, how the laboratory's credit should be divided, and the cause of the August 2026 change are not established by anything opened here. A confirming pass against the biography and the original interviews is still owed.",
  },
};
