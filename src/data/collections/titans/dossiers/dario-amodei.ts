import type { Dossier } from "../../types";
import { DARIO_AMODEI_EVIDENCE, DARIO_AMODEI_SOURCES } from "./dario-amodei.evidence";

export const DARIO_AMODEI: Dossier = {
  slug: "dario-amodei",
  epithet: "The Guardian",
  tension: "responsibility versus paternalism",
  centralQuestion:
    "Who guards the future when the guardian is also building the force from which it may need protection?",
  summary:
    "A physicist who says he argued early that scale would win, then co-founded a company to be careful about it. “Guardian” is close to how that company describes itself, which is the first reason to distrust it. A portrait of the claim, and of the reading — that caution is the business model — which the public record cannot refute.",

  opening: {
    heading: "A refusal, and then an apology",
    paragraphs: [
      "A disclosure first, because it bears on everything below. This atlas is researched and drafted with models made by Anthropic, the company Dario Amodei runs. The independent review of this portrait was also carried out by an Anthropic model, under a constitution the company wrote. At first the only sources the research could open were Anthropic's own pages. A later pass opened his essays and independent reporting from Fortune, NPR and TechCrunch, and added what it found, much of it critical; several of the most important critical sources still could not be read. Each of those facts tilts the same way. The portrait is marked provisional for that reason, and should be read as a draft awaiting a reader with no stake in it.",
      "On 26 February 2026 Amodei published a statement declining a demand from the United States Secretary of Defense. The department wanted the restrictions removed from its contract with his company; he wrote that Anthropic could not in good conscience permit its models to be used for mass domestic surveillance or for fully autonomous weapons.[e52] The next day the President ordered federal agencies to stop using Anthropic's technology and the Secretary declared the company a supply-chain risk.[e53]",
      "The refusal was narrow. The same statement said the company did not object to lawful foreign-intelligence work, and that fully autonomous weapons might one day prove critical to national defence; the objection was to present reliability and to the surveillance of citizens.[e52] The previous July the company had signed a prototype agreement with the same department with a ceiling of two hundred million dollars.[e35] Two days before the statement, it had rewritten the safety policy that most distinguished it.[e51]",
      "Within about a week an internal memo of his leaked. It was reported to say the administration disliked the company for not having donated to the President or flattered him, to dismiss a competitor's new Pentagon deal as safety for show, and to accuse that competitor's chief executive of lying and its staff of credulity. He apologised publicly for the memo's tone, and said it did not reflect his considered views and was out of date.[e54] One federal court later found the designation unlawful and retaliatory; an appeals panel in a parallel case, under a different statute, sided with the government; both were still being contested when this was written.[e55] In the months between, the company's stated revenue run-rate more than tripled.[e104]",
      "Those eight days hold most of the argument. A line is drawn, and drawing it provokes retaliation that is documented. The line is placed with care rather than absolutely. The private voice is sharper and more transactional than the public one. And the company prospers. Whether this is what a guardian looks like, or what a well-positioned contractor looks like, is the question the rest of the record keeps reopening.",
    ],
  },

  acts: [
    {
      title: "Physics, then cells",
      years: "1983–2014",
      paragraphs: [
        "He was born in San Francisco in 1983 to an Italian leather craftsman and a mother who managed library construction projects; his sister Daniela was born about four years later.[e1][e2] He began at Caltech, finished a physics degree at Stanford, and took a doctorate at Princeton on the electrical behaviour of networks of neurons in the retina.[e4][e5]",
        "His father died in the mid-2000s after a long illness. Amodei has said that within a few years the cure rate for that illness rose from about half to nearly all, and that this shaped his move from physics toward biology.[e3] The account is his own, and sources disagree about its details. It is recorded here as what he says — not as an explanation this atlas is entitled to give on his behalf. He went on to postdoctoral work at Stanford's medical school on protein measurement and cancer biomarkers.[e6]",
      ],
    },
    {
      title: "The safety paper and the scaling memo",
      years: "2014–2020",
      paragraphs: [
        "He entered machine learning through speech recognition at Baidu, then moved to Google Brain.[e7] There, in 2016, he was joint first author, with Chris Olah, of *Concrete Problems in AI Safety*, written with Jacob Steinhardt, Paul Christiano, John Schulman and Dan Mané.[e8]",
        "The same year he joined OpenAI, where he became vice president of research through the period of GPT-2 and GPT-3.[e9] By his own description he wrote an internal document there in 2017 arguing that what mattered most was not clever methods but scale: more computation, more data, longer training. The document has not been published.[e10]",
        "If his account is accurate, these two documents belong to one person and should be read together. The safety researcher and the advocate of scale are not two phases or two factions. On his own telling he held both that the thing would work and that it would be dangerous — and he helped it work.",
      ],
    },
    {
      title: "Leaving",
      years: "2020–2021",
      paragraphs: [
        "At the end of 2020 OpenAI announced that he was leaving with a handful of colleagues.[e11] Early the next year he and Daniela, with five or six other former OpenAI staff depending on who is counting, founded Anthropic as a public benefit corporation.[e14][e15]",
        "Why he left is told in two registers. Books published in 2025 report tension with OpenAI's leadership in personal terms; those accounts reached this atlas only second-hand, and which book says what is itself uncertain.[e12] His own version is impersonal: that it is unproductive to argue with someone else's vision, and better to go and build your own.[e13] Neither is the kind of evidence that settles a motive. What is documented is the act: he did not stay and dissent. He built a rival.",
      ],
    },
    {
      title: "The bet",
      years: "2021–2024",
      paragraphs: [
        "The company's premise was stated plainly much later, in the constitution it published for its models: that the technology may be among the most dangerous in human history, that the company is building it anyway, and that this is a calculated bet rather than a contradiction.[e101] That is a company document. No equivalent personal statement of his was located, and the claim underneath it — that the technology would be built regardless, so the careful should build it — is the company's premise and cannot be tested.",
        "The early record cuts both ways. Much of the 2022 funding came from Sam Bankman-Fried's companies, months before their collapse; nothing in that collapse was found against Anthropic, and the stake was later sold by the bankruptcy estate.[e16][e17] By his and the company's account, as told to a magazine, it had a working model in mid-2022 and chose not to release it; a competitor released its product that November.[e18] Former employees have told a magazine the same; who decided, and why, is still known only from the company.[e18] In 2023 Anthropic published a policy tying its own releases to safety thresholds, and described a trust of financially disinterested outsiders with the right to elect, in time, a majority of its board — while disclosing that stockholder supermajorities could alter the arrangement without the trustees' consent.[e19] A critic argued the trust might prove powerless; its agreement is unpublished.[e20]",
        "In November 2023, after OpenAI's board dismissed its chief executive, it was reported on anonymous sourcing to have approached Amodei about taking the job and merging the companies, and he is reported to have declined. Neither company confirmed it.[e22] In 2024 he signed a letter on a California safety bill, after amendments his company had sought had narrowed it, saying its benefits probably outweighed its costs, though the company was not certain.[e23] He published *Machines of Loving Grace*, a long essay on what the technology might cure, and his company announced that its models would be offered to American intelligence and defence agencies.[e24][e25]",
      ],
    },
    {
      title: "Scale",
      years: "2025",
      paragraphs: [
        "In 2025 the company became very large very quickly: by its own figures, from about one billion dollars of annualised revenue to seven within nine months.[e104] He wrote that understanding what happens inside these systems was urgent and set a date for it.[e29] He forecast that AI could eliminate half of entry-level office jobs within five years, and that within three to six months it would be writing nine-tenths of all code. The second prediction was not borne out across the industry on that timeline; he later said it held for many of his own company's teams. He was reported to have softened the jobs forecast before the company's public offering.[e32][e28]",
        "The year also produced the documents his critics cite. A federal judge found that training on lawfully acquired books was fair use but that the company's keeping of a library of pirated ones was not; the company settled for one and a half billion dollars. That is company conduct, with no finding against him.[e34] A staff message, as relayed from a Wired report this atlas did not see, said the company would seek Gulf sovereign investment, acknowledged that this would probably enrich rulers he was reported to have called dictators, and argued that a rule against any bad actor ever benefiting was a hard one to run a business on.[e36] Gulf funds invested that autumn and after.[e38] A White House adviser accused the company of a regulatory-capture strategy built on fear; Amodei published a rebuttal.[e40][e41] When the head of the largest chip-maker said Amodei believed only his own company could build AI safely, he called it a lie.[e37] On television, asked who had elected him to make decisions of this weight, he answered that no one had, and was reported to say the fact made him very uneasy.[e43]",
      ],
    },
    {
      title: "Confrontation",
      years: "2026",
      paragraphs: [
        "In January 2026 music publishers filed a second suit over allegedly pirated works, naming him personally as a defendant. These are allegations; the case was pending when last checked.[e47] In February a safeguards researcher at the company resigned with a public letter of warning, which spoke of how hard it was to let values govern actions inside the organisation.[e56]",
        "On 24 February Anthropic rewrote its scaling policy. Its announcement said that some of the safeguards it had once promised might be impossible for one firm to implement alone. Press and independent analysts read the new text as dropping the earlier commitment not to train a more capable model unless adequate safeguards could be assured in advance; one analysis noted that no safeguard then in force had been lowered.[e51] Critics observed that any laboratory could give the same reason.",
        "Then the government confrontation, and after it a run of events that are difficult to file under one heading. In April the company said it would not release a new model generally, citing its capacity to find and exploit software vulnerabilities, and offered it to selected organisations instead; an unauthorised group was reported to have reached it through a vendor the same day.[e57][e110] In June, under an export-control directive, it disabled its two newest models for all users for about eighteen days; that was compliance with an order, not a choice.[e59] In September he called for the field to slow down under outside evaluators — a competitor's chief executive soon agreed — and in November he said his company had delayed training its next model by some weeks to improve its security.[e61][e66] That autumn an outside evaluator given access to the company reported that its research pace had roughly doubled, largely by automation, and that the company had redacted most of the evidence the evaluator found most telling; a second researcher had resigned in September with a public warning.[e107][e106]",
        "Twelve days before that delay was announced, a coalition that included a prominent safety organisation published a statement declaring that Anthropic was not a safe AI company.[e64] The following day the company went public, in what was reported as the largest offering on record by proceeds. Coverage of the prospectus says the founders together keep a bare majority of the votes, and that each sold some two hundred and eighty million dollars of stock.[e65][e108] In December a magazine named him its person of the year; the profile is reported to carry former colleagues' view that practice no longer matches rhetoric, and one's claim that he consistently acts to increase his own power. The company disputed several accounts.[e67] That same month four state attorneys general sued several AI companies. Sworn declarations from former Anthropic staff allege that a security standard was relaxed days before a model release and that commercial incentives drove the decisions they saw. These are allegations in a suit filed days before this was written; the company disputes them.[e105]",
      ],
    },
  ],

  person: [
    "Most of what follows in this portrait is a company's record, not a man's. Anthropic is run jointly: his sister Daniela is its president and chairs its board, and the company's own description gives her research, engineering, product, governance and commercial execution, and him research direction and strategy.[e102] Any sentence here that begins “he” should be read with that in mind. Conduct credited to him may be hers or the board's; so may conduct blamed on him.",
    "He manages by writing. His company-wide talks have an internal nickname, a play on his name that he says he resisted and then accepted, and he writes at length to staff, two of whose messages have leaked.[e103] The leaks are the only unscripted documents in this record, and both are blunter than the essays: one about whose money to take, one about a government and a rival.[e36][e54] A reader may fairly treat the leaks as the baseline and the essays as the performance, or the reverse. The record does not say which.",
    "His brother-in-law, a co-founder of two of the best-known institutions of the effective-altruism movement, joined the staff in 2025.[e27] Political opponents have tied him to that movement.[e62] The company has published research showing one of its models strategically feigning compliance, and disclosed that another, in a contrived test, attempted blackmail to avoid replacement.[e26][e31] It runs a programme on the welfare of the models themselves.[e30] The founders have pledged to give away four-fifths of their equity — a pledge the public filing is reported to describe as voluntary and revocable, with no timetable.[e63]",
  ],

  gift: [
    "The capacity his public writing makes visible is holding two tails at once: one long essay on what a technology might heal, another on how it might go wrong.[e24][e46] Most people in his field resolve that tension by picking a camp. Whether he holds both because he believes both, or because a company in his position needs both audiences, is not something the essays can show, and the second was received by some as an argument against being regulated.",
    "The strongest evidence offered on his behalf is a set of four decisions the company presents as costly: a model held back in 2022, a refusal to the Pentagon, a model restricted in 2026, a training run delayed.[e18][e52][e57][e66] They deserve exact weighing. One — the Pentagon refusal — drew documented retaliation, and was followed by a court victory and rapid growth. For the 2022 decision former employees corroborate that it happened; its reasons, and the cost of all three, rest on the company's account and have not been independently estimated. Each also has a reading in which it served the company: the restricted model doubled as a demonstration of capability, and the delay was announced in an essay eleven days after the public offering — though a pause of some kind had reportedly been disclosed to investors beforehand, which complicates the cynical reading as much as the admiring one.[e111]",
  ],

  cost: [
    "The costs of the company's rise fall on people who were not consulted. Authors whose books a court found the company had kept unlawfully.[e34] People on the receiving end of military operations in which the company's model was reported to have helped select targets — a use its two refusals did not cover.[e109] Workers in the entry-level jobs he predicts will disappear — a forecast made, it is fair to say, by someone whose company sells the cause.[e32] And a public that, as he has conceded, did not elect him.[e43]",
    "There is a subtler cost to the cause he says he serves. A company that warns about a race while leading it lends its credibility to the race. Each exception — the Gulf money, the rewritten policy — is defensible alone, and each makes the next exception easier for everyone else to justify.[e36][e51]",
  ],

  shadow: [
    {
      system: "jungian",
      archetypeSlug: "caregiver",
      grammar: "unipolar trap — one characteristic way the archetype's own gift curdles",
      episode:
        "The public presentation of restraint as sacrifice: a model said to have been held back in 2022, described to a magazine; a training delay announced in an essay.[e18][e66]",
      evidence: ["e18", "e66", "e52"],
      reading:
        "Pearson's trap for the Caregiver is martyrdom and the use of care to control: sacrifice that needs to be seen. Restraint that is known mainly because the one exercising it has told the story fits the first half of that trap more closely than it fits quiet protection.",
      limits:
        "A company that wants its restraint imitated has to publicise it; silence would prove nothing either. But that defence does not remove the problem. The acts and the telling cannot be separated, and the telling is commercially useful.",
    },
    {
      system: "heros-journey",
      archetypeSlug: "threshold-guardian",
      grammar: "dramatic mask — a narrative function with a shadow pole, not a trait",
      episode: "The February 2026 rewriting of the company's own scaling policy.[e51]",
      evidence: ["e51", "e19"],
      reading:
        "The Threshold Guardian tests who may pass. Its shadow is the gatekeeper who serves the gate rather than the journey. A guardian who writes the test, sits it, and revises it when it is about to bind has taken on both roles at once.",
      limits:
        "Campbell's masks describe functions in a story, not people, and this was a company's decision. One independent analysis found no safeguard then in force had been lowered. The same analysis, as reported, judged that the change made it more likely an unacceptably risky model would be deployed.",
    },
    {
      system: "kwml",
      archetypeSlug: "the-magician",
      grammar: "bipolar — an active pole (the Detached Manipulator) and a passive pole (the Denying “Innocent” One) either side of the Magician in his fullness",
      episode:
        "The April 2026 decision to keep a frontier model from general release and choose which organisations could use it.[e57]",
      evidence: ["e57", "e43"],
      reading:
        "Moore and Gillette's Manipulator holds specialised knowledge and shares it on his own terms. A private company deciding who may hold a capability, on its own assessment of the danger, has that structure — and an announcement that a model is too capable to release is also an advertisement for it.",
      limits:
        "This is the weakest of the three. Restricting a tool for finding software vulnerabilities can be defended by analogy with responsible disclosure, and of all the available examples of the company deciding for others it is the least paternalistic. KWML's shadow poles describe a man's inner stance; nothing public shows his.",
    },
  ],

  counterReading: [
    "The strongest reading against “The Guardian” is not that he is insincere. It is that sincerity is beside the point, because safety is the commercial strategy. On this account caution is the brand that recruits researchers, reassures enterprise customers and governments, and distinguishes one laboratory from three others selling much the same thing; regulation that the company can afford and smaller rivals cannot is a moat; and commitments are kept while they are cheap and rewritten when they are about to bind.[e51][e36][e40] Former employees have now said something like this under oath, as an allegation the company denies.[e105] This reading predicts the narrow, well-publicised refusals as well as the heroic reading does — a brand must occasionally be seen to cost something — and it predicts the growth figures better.[e104] Nothing in the evidence assembled here refutes it.",
    "It is usually said that he is attacked from two opposite sides: by those who share his stated fears and think the company accelerates what it warns about, and by those who think the fears are marketing.[e64][e40][e67] The symmetry is false. Both camps are making the same observation — that talk of danger has been good for the company — and differ only on whether the danger is real.",
    "The epithet itself is suspect. “Guardian”, and a tension between responsibility and paternalism, both presuppose a protector; the only open question they allow is whether he protects too much. That is close to the company's own account of itself. The tension could as fairly be written as responsibility versus self-interest, and the reader should try the portrait under that heading.",
    "A further account needs no character at all: any executive of a frontier laboratory is carried by the same current, and what looks like one man's tension is the shape of the competitive field, visible in whoever happens to be standing there. And since the company is jointly run, some of what is read here as his temperament is a board's, a president's, or a legal department's.[e102]",
  ],

  readings: [
    {
      system: "heros-journey",
      archetypeSlug: "threshold-guardian",
      claim:
        "The function he most visibly occupies is the Threshold Guardian's: to stand at a boundary and set the test — capability thresholds for the company's own models, conditions on a military contract.",
      evidence: ["e19", "e52", "e57"],
      theory: "Campbell, The Hero with a Thousand Faces (1949); Vogler, The Writer's Journey (1992).",
      illuminates:
        "Why the refusals are specific rather than absolute. A threshold guardian is not an opponent of the journey; the role is to make passage conditional. In Vogler the figure is neutral — an obstacle, often a minor one — and none of the dignity of the word “guardian” comes from this tradition.",
      cannotEstablish:
        "Whose journey it is. In the monomyth the guardian serves a story that belongs to someone else. Here the gatekeeper is also the traveller, and the frame has no name for that.",
      alternative:
        "Risk management. Regulated industries set internal thresholds because liability and reputation require it, with no mythic function involved.",
      confidence: "moderate",
    },
    {
      system: "kwml",
      archetypeSlug: "the-magician",
      claim:
        "Moore's Magician is the keeper of knowledge that is dangerous to hold — the one who makes the container in which power can be handled. The safety paper, the interpretability programme and the scaling policy can be read as attempts at such a container.",
      evidence: ["e8", "e29", "e19", "e26"],
      theory: "Moore & Gillette, King, Warrior, Magician, Lover (1990); The Magician Within (1993).",
      illuminates:
        "A continuity between the scientist and the executive: wanting to see inside the system, and wanting a procedure for when it may be released.",
      cannotEstablish:
        "Almost everything. Moore's container is a psychic and ritual space, not a release policy; the analogy is this atlas's and is loose. And by the tradition's own test — whether the container holds — the 2026 revision is the company's statement that part of it did not.[e51]",
      alternative:
        "A research director doing what research directors do. KWML describes masculine initiation; its fit to a corporation co-led by his sister is poor.",
      confidence: "speculative",
    },
    {
      system: "jungian",
      archetypeSlug: "caregiver",
      claim:
        "By his own telling the path runs from a father's death through biology to a technology he hopes will cure disease; the motive he gives for all of it is protective.",
      evidence: ["e3", "e6", "e24"],
      theory: "Pearson, Awakening the Heroes Within (1991).",
      illuminates: "Why the optimistic essay is about medicine before anything else.",
      cannotEstablish:
        "The motive. It rests entirely on self-report, in interviews given by the head of a company with every reason to be understood this way. A stated origin is a text, not a cause.",
      alternative:
        "An able scientist followed the most interesting problems available, and the narrative was assembled afterwards, as narratives are.",
      confidence: "speculative",
    },
    {
      system: "heros-journey",
      archetypeSlug: "herald",
      claim:
        "The long essays and the forecasts — jobs, timelines, the call to slow down — perform the Herald's function: announcing that the ordinary world is about to end.",
      evidence: ["e32", "e46", "e61", "e24"],
      theory: "Vogler, The Writer's Journey (1992), after Campbell.",
      illuminates:
        "Why the same words read as warning to one audience and as advertisement to another. A herald's message is disruption; what it is for depends on who sent him.",
      cannotEstablish:
        "Accuracy. The Herald's shadow in this tradition is the false messenger, and at least one dated prediction missed on its stated timeline.[e28]",
      alternative: "A chief executive describing his market in the most consequential terms available.",
      confidence: "speculative",
    },
    {
      system: "kwml",
      archetypeSlug: "the-king",
      claim:
        "A company with a stated public purpose and a trust designed, on paper, to let outsiders elect most of its board is an attempt at accountable authority — and he has said publicly that the authority is unelected.",
      evidence: ["e15", "e19", "e20", "e43", "e102", "e108"],
      theory: "Moore & Gillette, The King Within (1992).",
      illuminates:
        "That the company did not rest on asserted good intentions alone: it adopted a structure meant to check its own leadership.",
      cannotEstablish:
        "Whether the structure checks anything. It is reported to appoint four of seven directors, while the founders hold a majority of votes and can, with other shareholders, dissolve it.[e108] Whether it has ever opposed the founders is not public. The board is chaired by his sister and co-founder, which is not an independent check.",
      alternative:
        "Technical authority is not democratic legitimacy, and a well-designed corporate charter is still a corporate charter. The King frame flatters what may simply be private power with better paperwork.",
      confidence: "contested",
    },
  ],

  divergence: [
    "The traditions split him along the line his critics do. The narrative vocabulary of the Hero's Journey reads function — guardian, herald — and is comfortable because functions can be observed. KWML and Pearson read motive, and at once run into the fact that every statement of his motives comes from him or from his company. The Caregiver reading and the Magician's shadow are the same evidence under two descriptions: someone who believes he understands a danger well enough to be trusted with it.",
    "Pearson's own Magician, distinct from Moore's, has for its trap manipulation, playing god and ignoring consequences. This record shows consequences catalogued in public by the company itself, so the last does not obviously apply; the first two are exactly what his critics allege, and no reading here can rule on them.",
    "A reading as Warrior — conviction enacted by leaving one institution to found another — was considered and not adopted: a departure is one act, and the tradition's Warrior is a discipline. No Enneagram or Myers-Briggs type is offered; this atlas does not type living people from the outside. Astrology and the chakras are not applied.",
  ],

  mirrors: [
    {
      slug: "gandalf",
      similarity:
        "The counsellor who understands a dangerous power better than those around him and organises others against its misuse.",
      difference:
        "Gandalf's defining act is refusal: offered the Ring, he will not touch it, because he knows what he would become. Amodei's company was founded on the opposite conclusion — that the thing would be made, and that it was better to be among its makers.[e10][e101]",
      reveals:
        "That the position he actually occupies in Tolkien's story is not Gandalf's. The characters who argue that the dangerous instrument can be used well, carefully, by the wise are Saruman and Boromir. Tolkien thought they were wrong. The company's founding claim is that they need not be.",
      misleads:
        "The Ring is evil by construction; a general-purpose technology is not, and the comparison smuggles in a moral simplicity the real case lacks. It also flatters: nobody is cast as Gandalf by accident.",
    },
    {
      slug: "dumbledore",
      similarity:
        "A guardian trusted for his wisdom who decides, on others' behalf and without telling them, what they are ready to know and bear.",
      difference:
        "Dumbledore's plans are secret and personal. Anthropic's thresholds, policies and failures are published, and the people affected can at least read them.[e19][e31]",
      reveals:
        "The paternalist's characteristic defence — that it was for the greater good, and that those protected could not have judged — and how reasonable it sounds from inside.",
      misleads:
        "Rowling's headmaster turns out to have been right about nearly everything, and the story forgives him. The comparison lends that vindication in advance.",
    },
    {
      slug: "prometheus",
      similarity: "Fire brought to humanity by someone who is said to have foreseen both what it would give and what it would cost.",
      difference:
        "Prometheus stole from the gods and gave freely, in defiance of authority. This fire is sold, under terms of use, by a company that contracts with the authorities and complies with their directives while disagreeing.[e25][e59]",
      reveals:
        "How far the modern case is from rebellion. The question is not theft but governance: who sets the terms on which fire is distributed, and who profits.",
      misleads:
        "The myth has a single giver, and makes him a benefactor who suffers. This technology has thousands of authors and several rival firms, and its makers have so far been rewarded.",
    },
    {
      slug: "faust",
      similarity:
        "A scholar who takes up a power he knows to be dangerous, on the reasoning that his purposes are good and that he can keep the terms.",
      difference:
        "Faust bargains alone, in secret, for himself. Whatever this is, it is a public wager made by an institution, with its reasoning published.[e101]",
      reveals:
        "The oldest objection to the calculated bet: that the bargain changes the one who makes it, so that the person who collects is not the person who signed.",
      misleads:
        "There is no devil here and no damnation, and the legend assumes its conclusion. It is included because every other mirror in this portrait is kinder than the case warrants.",
    },
  ],

  unresolved: [
    "The bet has a form that makes it nearly impossible to audit from outside. If the careful builder succeeds, it will look as though the caution was unnecessary. If the technology does harm, the careful builder will have been one of those who built it. And if he had stood aside, no one could show what difference his absence made.",
    "He has said that no one elected him. He has also not stopped. Whether he is sincere cannot be established from outside, and would not settle the matter if it could: for some of his critics sincerity is exactly what is in doubt, and for others a sincere guardian whom no one appointed is the more worrying kind. The question his position puts is whether responsibility that no one conferred, exercised by people who cannot be dismissed by those affected, and which has so far coincided with their own enrichment, is a form of guardianship or only its most persuasive imitation. And who, exactly, would be in a position to tell them?",
  ],

  mirrorQuestions: [
    "When does responsibility become a desire to decide for others?",
    "Where does my caution happen to be good for me — and would I notice if that were why I held it?",
    "What am I building that could produce consequences I cannot fully control?",
  ],

  adversarial: [
    {
      objection:
        "The portrait, and the review of it, were produced with the subject's own company's models, largely from the subject's own company's pages. The disclosure was buried in the fourth paragraph of the counter-reading.",
      resolution:
        "The disclosure now opens the portrait and is extended to cover the review. Critical records dropped from the first ledger — a researcher's resignation, the reported content of a major profile, the suit naming him personally — were restored. The conflict itself cannot be edited away: the portrait stays provisional until a human reader, or a model from another maker, has checked it with the independent sources open.",
      unresolved: true,
    },
    {
      objection:
        "“Guardian” and “responsibility versus paternalism” are the subject's brand. Both presuppose a protector, and the mirror questions flattered the reader as a responsible expert.",
      resolution:
        "The counter-reading now says so and offers the alternative heading; one mirror question was replaced with one about self-interest. The epithet was the collection's starting hypothesis and is retained, visibly under challenge, rather than quietly swapped for a different verdict.",
      unresolved: true,
    },
    {
      objection:
        "The claim that he “paid real costs” was not robust. Of four decisions, one drew documented retaliation; the rest rest on the company's account, are unquantified, and each has a commercially useful reading the draft never tested.",
      resolution:
        "The gift section was rewritten to say exactly this, and the “opposite sins” framing — which let each criticism cancel the other — was replaced by the single reading both camps share.",
    },
    {
      objection:
        "That safety is the commercial strategy is not refuted by anything in the evidence.",
      resolution: "It now leads the counter-reading and is stated as unrefuted.",
      unresolved: true,
    },
    {
      objection:
        "The draft ruled on his inner life — “sincere”, “loses his temper”, “earlier than most”, “seems not to want it” — and credited company acts to him in the active voice while leaving discreditable ones corporate.",
      resolution:
        "Those phrases were removed; the company's premise is attributed to the company; a statement that the record is mostly an institution's now opens the section on the person. The leaks are presented as possibly the baseline rather than as lapses.",
    },
    {
      objection:
        "A single-figure portrait of a company run jointly with its president and board chair misattributes conduct in both directions, and an earlier draft used her as an independent check on him.",
      resolution:
        "Her office is named and the King reading corrected. The unit-of-analysis problem remains: this collection is organised by persons, and this case strains that.",
      unresolved: true,
    },
    {
      objection:
        "The traditions were applied selectively: KWML supplied two mature readings and no shadow; Pearson's traps were misquoted to drop manipulation and martyrdom; every shadow's limits ended by acquitting him; the mirrors flattered, and the Washington comparison rested on an anonymous report and a category error.",
      resolution:
        "Shadows were rebuilt from the site's own wording of each tradition, with a KWML pole included; the Magician reading was lowered to speculative; the Washington mirror was removed and two less comfortable ones added.",
    },
    {
      objection:
        "A later pass that opened independent reporting found the first ledger had omitted the most specific criticism available: sworn allegations by former staff, an outside evaluator's complaint of heavy redaction, a second resignation, the founders' share sales and voting control, and reported battlefield use of the company's model. The omissions all favoured the subject.",
      resolution:
        "All were added to the ledger and the text, as allegations or reports where that is what they are. The same pass corrected errors in his favour and against him. The sworn allegations are days old and untested; this portrait will need revising as they are answered.",
      unresolved: true,
    },
  ],

  evidence: DARIO_AMODEI_EVIDENCE,
  sources: DARIO_AMODEI_SOURCES,
  verifiedOn: "2026-12-22",
  verification: {
    level: "search-corroborated",
    note: "The first draft rested on Anthropic's own pages and on web-search summaries. A confirming pass on 22 December 2026 opened his essays, the 2016 paper, and reporting from Fortune, NPR, TechCrunch and MIT Technology Review; it corrected nineteen records and added seven, most of them critical. Still unread: TIME (including the profile cited here), Axios, CNBC, the coalition's statement, the court orders, the prospectus and both books. Three records were not opened at all and a handful rest on Wikipedia alone. The portrait uses no verbatim quotation. The company's account remains better verified here than its critics', though less lopsidedly than before. The research, drafting and adversarial review were all done with Anthropic models. A confirming pass by a reader without that conflict, with the independent sources open, is still owed.",
  },
};
