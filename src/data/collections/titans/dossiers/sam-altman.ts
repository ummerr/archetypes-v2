import type { Dossier } from "../../types";
import { SAM_ALTMAN_EVIDENCE, SAM_ALTMAN_SOURCES } from "./sam-altman.evidence";

export const SAM_ALTMAN: Dossier = {
  slug: "sam-altman",
  epithet: "The Ascendant",
  tension: "possibility versus concentrated authority",
  centralQuestion:
    "What checks a chief executive when the one body built to dismiss him has done so, and the dismissal did not last?",
  summary:
    "Dismissed by a board that said he had not been candid with it, and back within a fortnight; sued for breach of charitable trust, the claims dismissed as out of time with no ruling on their substance; chief executive of a company in which he says he holds no direct stake. A portrait of authority that does not rest on ownership, and of what is placed to check it — written, it should be said first, with a competitor's models.",

  opening: {
    heading: "A dismissal, and its reversal",
    paragraphs: [
      "A disclosure first, because it bears on everything below. This atlas is researched, drafted and edited with models made by Anthropic, a direct competitor of the company Sam Altman runs, and the adversarial review of this portrait was also carried out by an Anthropic model. Anthropic's chief executive, Dario Amodei, is reported to have accused Altman, in a leaked internal memo, of lying about a government contract; he apologised publicly for the memo's tone, and said it did not reflect his considered views and was out of date.[e53] The reader should assume the tilt runs against the subject and has not been fully corrected. The portrait is provisional until a reader with no stake in it has checked it.",
      "On 17 November 2023 the four other directors of OpenAI's nonprofit board removed Altman as chief executive and as a director. The board's statement said he was “not consistently candid in his communications with the board”, and gave no particulars.[e24]",
      "Within three days Microsoft had announced that it would hire him, and most of the company's roughly 770 employees had signed a letter threatening to resign unless he was reinstated.[e25] His return was agreed within five days and was formal on 29 November, under a new board without three of the four directors who had removed him; his message on returning thanked two of them and said he bore the third no ill will.[e26]",
      "That fortnight holds most of the argument. A nonprofit board had been given control of the company.[e13] It used that control, and the result did not last. Whether this shows a board that acted wrongly, a chief executive the organisation believed it could not lose, or both, is the question the record keeps reopening.",
    ],
  },

  acts: [
    {
      title: "St. Louis, Stanford, Loopt",
      years: "1985–2012",
      paragraphs: [
        "He was born in Chicago in April 1985, on a reference work's citation of his biographer, and raised in the suburbs of St. Louis, the eldest of four children.[e1][e2] He entered Stanford in 2003 to study computer science and left after two years without a degree.[e3] In 2005 he co-founded Loopt, a location-sharing app in Y Combinator's first cohort, and became its chief executive.[e4] It was sold in 2012 for $43.4 million.[e5]",
      ],
    },
    {
      title: "The accelerator",
      years: "2012–2019",
      paragraphs: [
        "In February 2014 Y Combinator announced that he would succeed its co-founder Paul Graham as president; Graham described him as better suited than himself to managing a larger organisation.[e7]",
        "How he left in 2019 is contested. The announcement said he was moving from president to chairman to concentrate on other work. A newspaper later reported, as relayed by another outlet, that partners thought he had put his own projects first and that Graham had flown back to remove him.[e12] Graham has said publicly that this is untrue: by his account Altman was asked to choose between the two organisations and chose OpenAI.[e104]",
      ],
    },
    {
      title: "A nonprofit, then a cap",
      years: "2015–2022",
      paragraphs: [
        "In December 2015 OpenAI was announced as a nonprofit research company with Altman and Elon Musk as co-chairs. The announcement said funders had committed a billion dollars — a figure that, by OpenAI's later account, Musk proposed when Altman and Greg Brockman had planned to raise a tenth of it. Tax filings analysed later show about $133 million donated through 2021.[e9] In 2017 the founders discussed a for-profit arm. OpenAI's account, and the sworn testimony of three co-founders including Altman, is that Musk sought control and was refused; Musk's position in court was that he had been deceived about the organisation's direction.[e10] Musk left the board in 2018.[e11]",
        "In March 2019 OpenAI announced a capped-profit company controlled by the nonprofit's board, and Altman became chief executive.[e13] Microsoft invested a billion dollars four months later.[e14] In November 2022 the company released ChatGPT. Two former directors have said the board learned of the release from Twitter; no reply from him on that point is recorded here.[e20]",
      ],
    },
    {
      title: "The accounts of November",
      years: "2023–2024",
      paragraphs: [
        "Why the board removed him is not established, and at least six accounts are on the record. The board's: a want of candour, unspecified. The early press's: tension over safety and the pace of commercialisation.[e24] Helen Toner's, as a former director speaking in public in 2024: that for years he had withheld information from the board, misrepresented events and in some cases lied, including to fellow directors in an effort to remove her. That is her account; to related arguments she made in print the board's chair replied, in an exchange known here only as relayed, that the review below had rejected them.[e33] Hers and Tasha McCauley's under oath in 2026: that he misled the board. Sutskever's: he confirmed under oath that he had written, in 2023, a memo to the board describing what a wire report renders as a consistent pattern of lying; he is also the director who regretted the removal within three days.[e58][e25] Altman's, at trial: that he doubted candour was the whole reason, and that the board had asked him back the next morning.[e102] And the present chair's, at trial: that he found nothing warranting termination, that Altman had been straightforward with him, and that the rehiring was driven by the risk that most of the staff would leave.[e101]",
        "One inquiry read the documents. In March 2024 a committee of the reconstituted board announced that a law firm had completed a review of more than 30,000 documents and dozens of interviews. By the committee's summary the firm found a breakdown of trust between the prior board and Altman; that the dismissal did not arise from concerns about product safety, finances or statements to investors; that the board had acted within its discretion, though on an abridged timeframe and without a full inquiry; and that “his conduct did not mandate removal”. The report was not released, and the summary does not say what the conduct was.[e29] As summarised, the inquiry rules out the early press account, upholds the old board's power while faulting its haste, and does not choose among the rest.",
      ],
    },
    {
      title: "Departures and a restructuring",
      years: "2024–2025",
      paragraphs: [
        "The next eighteen months brought exits and disputes, most of them the company's. Sutskever left in May 2024; a safety team's co-leader resigned days later saying, as a magazine reported it, that safety had come second to products, and the team was dissolved into other groups.[e30] That September Altman left the company's safety committee.[e37]",
        "One episode touches him directly. After a report that the company's exit paperwork let it cancel departing employees' vested equity if they refused a non-disparagement agreement, he wrote that the company had never done so, that he had not known of the provision and should have, and that the responsibility was his. One outlet then relayed another's report that his signature was on incorporation documents enacting the policy, and a former researcher alleged, in a declaration filed in support of Musk's side of a lawsuit, that he had lied to staff about what he knew.[e31][e45] The company released former employees from the clauses. No body has made a finding.[e31]",
        "In May 2025 the company abandoned a plan to remove the nonprofit's control, after discussions with two state attorneys general.[e47] The recapitalisation completed that October left the nonprofit, renamed a foundation, with 26 percent of the company and the power to appoint its board, and Altman on the foundation's board as its only non-independent director. Neither attorney general opposed it, one after securing concessions.[e52]",
        "His stated position on regulation changed. In May 2023 he had asked a Senate subcommittee to regulate powerful AI systems, including by licensing.[e22] In May 2025 he told another committee that American leadership in AI required regulation that did not slow the industry down; as the one report read here has it, the concern he gave was competition with China. Neither transcript was opened.[e48]",
      ],
    },
    {
      title: "A contract, a trial, a pause",
      years: "2026",
      paragraphs: [
        "At the end of February 2026, about when the government designated Anthropic a supply-chain risk, he announced an agreement for the Pentagon to use OpenAI's models in classified systems. He later said the negotiations had been rushed; the company acknowledged that the deal looked careless and opportunistic, and renegotiated some terms.[e53] On 10 April a man threw an incendiary device at the gate of his home; no one was injured.[e56] In a post dated that day, as an outlet quoted it, he took issue with a magazine investigation that this atlas has not read, acknowledged mistakes, among them his handling of the 2023 conflict with the board, and apologised to people he had hurt.[e55][e103]",
        "Musk's suit, filed in 2024, went to trial that spring. Musk by then headed a competing AI company, and had dropped his fraud claims, leaving breach of charitable trust and unjust enrichment.[e28][e105][e57] The former directors' testimony was given there. Under cross-examination Altman said he believed himself an honest and trustworthy man of business and, to a question the reports read here do not give, conceded that he had not always told the truth in his life.[e58] On 18 May an advisory jury of nine found unanimously, in under two hours, that the claims were barred by the statute of limitations; the judge adopted the finding and dismissed them. Neither ruled on whether a charitable trust had been breached. Musk said he would appeal; no filing was found.[e59]",
        "A filing in that trial, as a magazine summarised it, listed more than two billion dollars of his personal investments in companies doing business with OpenAI. He says he recused himself where required; the board's chair says the investments were disclosed.[e60] In September he said the company would not go public that year, citing safety.[e62]",
        "After a series of safety incidents he publicly supported Amodei's call to slow frontier development and said the company would admit independent evaluators; it paused training of its most capable models for some weeks. Two former employees told a magazine that those evaluators had less access than Anthropic's, a comparison to be read beside this collection's file on Amodei, which records an evaluator's complaint of heavy redaction there.[e64] In November Altman and Brockman proposed limits on how capable such systems should become, without saying how they would be enforced.[e65]",
      ],
    },
  ],

  person: [
    "Most of this portrait is a company's record, not a man's. OpenAI was announced by several founders, is governed by a board that once removed him, and had some 770 employees when it did.[e9][e24][e25] Any sentence here that begins “he” should be read with that in mind. Conduct credited to him may be a board's or a colleague's; so may conduct blamed on him.",
    "He told the Senate in 2023, as an outlet later recounted it, that he held no equity in OpenAI.[e22] In 2024 he said he had held small indirect interests through two funds, one since sold; under cross-examination in 2026 he acknowledged that he had not mentioned the other to the Senate.[e41][e22]",
    "By his own statements he had put more than $375 million into a fusion company, Helion, and $180 million into a longevity company.[e18] He left the chair of a fission company in 2025 as OpenAI began negotiating with it, and Helion's board in 2026 amid reported talks with OpenAI; he says he was recused on both sides of an earlier dealing between the two.[e35][e54] In December 2024 OpenAI confirmed that he intended to give a million dollars to the incoming president's inaugural fund; the same report covers gifts by other technology executives.[e40]",
    "A civil suit filed against him by a family member in 2025, which he and other members of his family denied, was reported dismissed with prejudice in October 2026 on procedural grounds, with no ruling on its allegations; this portrait draws nothing from it.[e42]",
  ],

  gift: [
    "What the record credits most plainly is a product and a company. ChatGPT was released while he was chief executive, and the company was last valued privately at a reported $852 billion.[e20][e62] Both are the work of many people.",
    "The capacity closest to his own hand is convening — getting parties with alternatives to commit to the same improbable thing before it exists: a nonprofit announced with a billion dollars pledged, a capped-profit company that a large investor funded within months, a venture announced at the White House with a figure of half a trillion dollars.[e9][e13][e14][e43] Commitments are not deliveries; about an eighth of the first pledge had been donated by 2021, and the last figure is an upper limit.[e9][e43]",
    "People also sign for him: most of the staff asked for his return.[e25] What the signatures measured, this portrait cannot say. One untested alternative is that staff held equity whose value depended on the company surviving.[e31]",
    "And the record shows him saying in public that he was wrong: that the exit provision was his responsibility, that the Pentagon negotiations had been rushed, that he had handled the conflict with his former board badly.[e31][e53][e103] A reader may count that as accountability or as its least expensive form.",
  ],

  cost: [
    "The first cost on the record is to the instrument. When the nonprofit board used its control to dismiss the chief executive it acted, by the later review's summary, on an abridged timeframe and without a full inquiry; the dismissal was reversed within a fortnight, and three of the four directors who had voted for it left in the settlement.[e13][e24][e29][e26] Anyone designing such a check afterwards has the demonstration to reckon with: it was used once, in haste, and it did not hold.",
    "Other costs have nothing to do with his candour and fall, where they are established at all, on people outside the company. In a suit pending when last checked, Florida's attorney general alleges that the company and Altman personally marketed a product as safe while knowing of risks; the company denies responsibility.[e61] Four more states have sued the company, with others in its industry, alleging reckless development.[e66] An iris-scanning identity scheme he co-founded was criticised in a 2022 investigation, not read in full here, for how its representatives recruited people in developing countries, and one government suspended enrolment within days of its international launch; the company's reply is in the article.[e15][e19][e23] Most of these are allegations, and all are a company's or an affiliate's.",
  ],

  shadow: [
    {
      system: "jungian",
      archetypeSlug: "magician",
      grammar: "unipolar trap — one characteristic way the archetype's own gift curdles",
      episode:
        "His answer to a senator in May 2023, as an outlet recounted it three years later, that he held no equity in OpenAI — given without mention of an indirect interest held through an old Y Combinator fund, an omission he acknowledged under cross-examination in 2026.[e22][e41]",
      evidence: ["e22", "e41"],
      reading:
        "The trap this site records for Pearson's Magician is manipulation, playing god and ignoring consequences, and among the signs of its shadow the site lists confusing persuasion with honesty. If the Magician reading below fits at all — it is rated speculative — then an answer that is accurate about direct holdings, and can leave a listener believing there is no financial interest of any kind, is the sort of episode that sign describes: a statement that persuades more than it informs. The reading is conditional twice over, on the archetype fitting and on the omission mattering.",
      limits:
        "The interests on record were small and indirect; the company called the one held through the investment fund a fraction of a percent of a general fund, and he described both himself in an interview in 2024, before any court asked.[e41] Nothing here shows the omission was deliberate, and no finding has been made about it. The record holds his acknowledgement and no explanation from him; since the hearing transcript was not opened and the senator's question is not recorded, that absence is the research's and may not be his. None of this makes the answer complete. By his own later acknowledgement it was not.",
    },
  ],

  counterReading: [
    "The strongest objection is to the portrait as an artefact. This collection holds portraits of two rival chief executives who stand, by its own files, in much the same position: unelected, heading laboratories whose governance they have outlasted or can outvote, having revised earlier positions, and announcing the end of the ordinary world. An earlier draft of this one read the other man as a paradox of guardianship and this man as a question of personal honesty, and the difference tracked whose models wrote them. The draft has since been reorganised around the tension in its title, its harshest readings and mirrors withdrawn, and the same unflattering mirror set before both men. The makers of a tilted instrument are badly placed to say whether they have levelled it.",
    "The second objection is to the title. “Ascent” may describe a capital market and a position, not a person. OpenAI was last valued privately at a reported $852 billion, after one round that began with $110 billion; Microsoft alone had put in about thirteen billion by 2023 and holds roughly 27 percent.[e62][e14][e52] On this reading whoever was chief executive of the laboratory that released ChatGPT would be standing where he stands, and the possibility and the concentration in the portrait's tension both belong to the technology and its financiers. The epithet is not his brand. It is this collection's working title; it flatters by implying one direction of travel, and it has an astrological ring this atlas does not intend.",
    "The third is that the dispute over his candour is ordinary founder-and-board conflict at unusual scale. Boards and chief executives fall out; want of candour is what boards say when they do; and most executives are never adjudicated honest by anyone. The one inquiry, as summarised, found that his conduct did not mandate removal; the present chair testified that Altman had been straightforward with him; the chief executive of the largest investor described the dismissal, in one outlet's rendering, as amateurish.[e29][e101] On this account, to keep remarking that no body has pronounced him honest is to hold him to a standard that nobody else in his position is asked to meet.",
    "A fourth runs the other way. To present the record as a disagreement between accounts treats unequal things as equal. Two former directors testified that he misled the board; a third confirmed under oath having written as much at the time. They are named, and had board-level knowledge.[e58] Against them stand a summary written by a committee of the board that took him back, and the testimony of that board's chair.[e29][e101] Every one of these witnesses has an interest. The three directors were among the four whose decision was reversed, and were describing their own act in a suit brought by a man who heads a rival company; the chair leads the board that reinstated him.[e24][e105] A portrait that declines to rank them may be practising a caution that favours whoever is still in office. One that ranks them is choosing between interested parties.",
    "The fifth is that the word “trust” was doing two jobs. The trial of 2026 concerned a charitable trust — a legal duty to a purpose — and not whether colleagues could rely on his word. An earlier draft let one stand for the other, and counted the jury among the bodies that had declined to rule on his candour; it was never asked. Whether he can be trusted is, moreover, the question his opponent's lawyers pressed in that trial, the charge in a rival chief executive's reported memo, and the headline of an investigation this atlas could not read.[e58][e53][e55] The portrait now asks about structure instead. It still records the dispute over his candour at length, and a reader may judge that the first frame survives inside the second.",
  ],

  readings: [
    {
      system: "heros-journey",
      archetypeSlug: "herald",
      claim:
        "The function his own writing and testimony most plainly perform is the Herald's: announcing that the ordinary world is about to end — a dividend for every American adult, superintelligence within a span he put in thousands of days, machines producing novel insights by a stated year.",
      evidence: ["e17", "e38", "e50", "e22", "e65"],
      theory: "Vogler, The Writer's Journey (1992), after Campbell, The Hero with a Thousand Faces (1949).",
      illuminates:
        "Why the same statements are heard as warning by one audience and as prospectus by another. The site records the Herald's core lie as the belief that the disruption he brings is objective and carries no cost; the evidence here cuts against applying it, since the same man asked to be licensed and later proposed limits.[e22][e65]",
      cannotEstablish:
        "Accuracy, and authorship. A herald carries a call that originates elsewhere; here the messenger heads the company producing what he announces, and the tradition has no place for a herald who is also the sender. The essays were read only as news reports quote them, and one is known from an encyclopedia alone.",
      alternative:
        "A chief executive raising very large sums describes his market in the largest terms available. On that account the predictions are not a call to anyone; they are the fundraising.",
      confidence: "speculative",
    },
    {
      system: "jungian",
      archetypeSlug: "magician",
      claim:
        "If any of it is his own doing, the company's record of commitments assembled before the thing committed to existed — a pledged billion, a profit cap investors accepted, a half-trillion-dollar venture — can be read through Pearson's Magician, who makes things happen by finding a system's levers.",
      evidence: ["e9", "e13", "e14", "e43", "e52"],
      theory: "Pearson, Awakening the Heroes Within (1991); Mark & Pearson, The Hero and the Outlaw (2001).",
      illuminates:
        "A continuity between the accelerator president and the chief executive: in both posts the work on record is arranging other people's capital and consent around something not yet built.",
      cannotEstablish:
        "Whose doing any of it was: these are acts of companies, boards and investors, and the reading is conditional on a hand the record does not isolate. Nor whether the transformations were consented to by those they affect, which is where the site's account of the archetype places the line between its gift and its shadow. Pearson's types were refined for brands, and a public persona is one.",
      alternative:
        "Abundant capital and a technology that worked. A competent dealmaker holding the most sought-after asset of the decade would have the same record.",
      confidence: "speculative",
    },
    {
      system: "jungian",
      archetypeSlug: "ruler",
      claim:
        "By late 2025 his situation can be read through Pearson's Ruler — responsibility for a whole — inside a structure that also constrains him: a board reconstituted on his return, a foundation with the power to appoint the company's board, and a seat on that foundation as its only non-independent director.",
      evidence: ["e26", "e29", "e52", "e37", "e47"],
      theory: "Pearson, Awakening the Heroes Within (1991).",
      illuminates:
        "The second term of the portrait's tension, and that the company does not rest on one man's word alone: it kept a nonprofit with the power of appointment, and changed its plans under two attorneys general's scrutiny.[e47][e52]",
      cannotEstablish:
        "That he sought authority, or holds it, or that the structure checks it. He has no reported direct equity; he left the company's safety committee; the rest of the foundation's board is independent; and a board dismissed him once, and did not keep him dismissed.[e37][e24][e26] The Ruler's gift and trap are told apart by whether authority serves the governed, and the record does not settle who the governed are.",
      alternative:
        "An employed chief executive with unusual leverage over his board, because staff were ready to follow him out and an investor to take him in. Leverage is not rule.",
      confidence: "contested",
    },
    {
      system: "tarot",
      archetypeSlug: "wheel-of-fortune",
      claim:
        "Against the epithet, the Wheel: a career that reads at least as well as a series of turns — a sale, a presidency, a contested exit, a dismissal and a return within a fortnight.",
      evidence: ["e5", "e7", "e12", "e24", "e26"],
      theory: "Pollack, Seventy-Eight Degrees of Wisdom (1980); Nichols, Jung and Tarot (1980).",
      illuminates:
        "That “Ascendant” selects the upward halves. The card, as the site gives it, treats ascent and descent alike as temporary weather.",
      cannotEstablish:
        "Anything. A card is an image to think with. Each turn also had ordinary causes — an acquirer, a mentor, a letter from employees, an investor's offer — and the image adds no cause to those.",
      alternative:
        "Survivorship. The careers that get portraits are the ones in which the wheel last turned upward.",
      confidence: "speculative",
    },
  ],

  divergence: [
    "The traditions part where the evidence does. The Hero's Journey reads function, and its Herald can be applied because it describes what an audience sees: announcements. Pearson reads motive, and every statement of his motives on record is his own, or an adversary's; both Pearson readings are conditional for that reason.",
    "Two of the four readings come from outside the family the epithet suggests; the Wheel was chosen because it contradicts the title. KWML's King was considered for the return of November 2023 and not adopted: sovereignty in Moore is an inner condition, and a reinstatement secured by an employees' letter and an investor's offer is an external event. KWML's boyhood figures are not applied to adults in this collection. No KWML shadow is offered either. The one drafted assigned a pole to each version of a disputed fact, which tests nothing, and abstaining is a result.",
    "The Hero's Journey's Shapeshifter was drafted as a reading and withdrawn. It is the mask of a figure whose allegiance the other characters cannot fix, and its shadow pole is worded on this site in terms of betrayal. Applied to a living person on the strength of other people's accounts of him, it is a classification of deceit dressed as a narrative mask, whatever disclaimer is attached, and this portrait does not make it.",
    "Pearson's Innocent — the optimist of his biographer's title — was considered and not adopted. The essays that would support it reached this research only in quotation, and the same man asked the Senate to license his industry.[e51][e22] No Enneagram or Myers-Briggs type is offered; this atlas does not type living people from outside. Astrology and the chakras are not applied.",
  ],

  mirrors: [
    {
      slug: "steve-jobs",
      similarity:
        "A founder who lost a contest with his own board and came back to lead the company. In 1985 Apple's board took Jobs's division from him and he resigned, later saying he had been fired; in 2023 the other directors of OpenAI's board removed Altman outright.[e24] Jobs's exit has been told both as a resignation and as a firing; Altman's removal both as a board's blunder and as a board doing its job.",
      difference:
        "Time, and the means of return. Jobs was gone eleven years, built another company, and came back when Apple bought it. Altman was gone five days before his return was agreed and twelve before it was formal, and came back after most of the staff threatened to resign and an investor offered to hire him.[e25][e26]",
      reveals:
        "What an absence tests. Eleven years let the company and the man be seen without each other, so that the return could be measured against something. Five days tested only how much the organisation feared losing him. That is evidence of his importance to it, and of nothing about whether its board was right.",
      misleads:
        "It lends a finished story to an unfinished one. Jobs's return is remembered through what followed, and the comparison invites the reader to assume a comparable sequel and to cast the directors of 2023 as the people who got it wrong. It invites the opposite error as well — that exile would have improved him — for which there is no evidence at all. And Jobs came back with a company Apple wanted to buy; nothing was being bought here.",
    },
    {
      slug: "faust",
      similarity:
        "A man who takes up a power he says is dangerous, on the reasoning that his purposes are good and the terms can be kept. Altman asked the Senate to license systems like his company's, has proposed limits on how capable they should become, and leads a company that builds them.[e22][e65]",
      difference:
        "Faust bargains alone and in secret. This wager is an institution's, made in public, under a board, two attorneys general and, lately, outside evaluators.[e52][e64]",
      reveals:
        "The oldest objection to the calculated bet: that the bargain changes the one who makes it. Here the party to it began as a nonprofit, became a capped-profit company, and is now a public benefit corporation of which a foundation holds about a quarter.[e9][e13][e52] Whether that is a purpose adapting or a purpose giving way is what the legend asks, and no court has answered.[e59]",
      misleads:
        "There is no devil here and no damnation, and the legend assumes its conclusion. This is the unflattering mirror, and it is the same one this collection holds up to the chief executive of the company whose models wrote this portrait; it is used so that both are measured against one figure. It bears on the wager, and on no contested fact about his conduct.",
    },
  ],

  unresolved: [
    "What each body decided can be said plainly. The board of 2023 removed him, gave a reason without particulars, and within five days agreed to his return.[e24][e26] The next board's committee published conclusions from a review whose text it kept: the removal was within the old board's discretion, was hurried, and was not required by his conduct, which it did not describe.[e29] The court of 2026 decided that claims of breach of charitable trust and unjust enrichment were brought too late. It did not decide whether a trust was breached, and was never asked whether he had been candid with his board.[e57][e59]",
    "This portrait's own weighing is narrow. That the directors who removed him believed they had been misled is well supported: two have said so under oath, and a third wrote it at the time.[e58] That they were right is not established; the only body that read the documents published no account of his conduct.[e29] Nor is the opposite: a finding that removal was not required is not a finding that nothing was wrong.",
    "The larger question is structural. The authority on record does not rest on ownership; he says he holds no direct stake.[e22] It appears to rest on being hard to replace: the one body able to dismiss him did so, most of the staff threatened to resign, and within days his return was agreed.[e25][e26] Since then the nonprofit has kept the power to appoint the company's board, two attorneys general have obtained changes, and outside evaluators have been admitted.[e52][e47][e64] Whether any of those checks would hold against a chief executive the organisation believes it cannot lose is not known, because since November 2023 none has been tried.",
  ],

  mirrorQuestions: [
    "What would I need to publish for someone who doubts me to be able to check?",
    "When people follow me, what else might explain it besides my being right?",
    "Where have I asked to be trusted in place of being checked?",
  ],

  adversarial: [
    {
      objection:
        "This portrait was researched, drafted, reviewed and edited with models made by Anthropic, a direct competitor of the company its subject runs. Beside the collection's portrait of Anthropic's own chief executive, comparable conduct was read differently: a rewritten safety policy there was a gatekeeper's lapse, a changed policy view here was a betrayer's; a founder with voting control there was offered the King, a chief executive once dismissed by his board here was offered an emperor; the question there was a paradox of guardianship, the question here was whether one man is honest.",
      resolution:
        "The disclosure opens the portrait, now covers the review, and tells the reader to assume the tilt runs against the subject. The reported memo is described in the same hedged words as in the other portrait, with its author's full retraction. The central question was rewritten as a structural one, to match the stated tension; the Shapeshifter reading and shadow, the KWML shadow, and the Odysseus, Augustus and Talleyrand mirrors were removed; the caveat that most of the record is a company's now opens the section on the person, as it does in the other portrait; and the same unflattering mirror, Faust, is set before both men. The other portrait was not edited in this pass, so any softness there stands. All of this was done by the same maker's models. The portrait stays provisional until a reader without the conflict has checked it with the court record open.",
      unresolved: true,
    },
    {
      objection:
        "The central claim, that each body able to say whether trust was kept had stopped short, rested on a pun. The jury in the Musk case was asked about a charitable trust — a legal duty to a purpose — and was never asked whether his colleagues could rely on his word. And the stated tension, possibility versus concentrated authority, was not what the draft argued; it argued about his honesty.",
      resolution:
        "The jury was taken out of that list. The closing section now states what each body did and did not decide — board, committee, court, attorneys general — and says in terms that the court was never asked about his candour. The limitations ruling is stated without belittlement: unanimous, adopted by the judge, silent on the merits. The central question and the closing argument were rebuilt around concentrated authority. The dispute over candour is still recorded at length, and the counter-reading says a reader may find the old frame surviving inside the new one.",
      unresolved: true,
    },
    {
      objection:
        "Three shadows from three traditions all found the same fault, deceit, and the Shapeshifter — whose shadow pole on this site is worded as betrayal — appeared three times, as a reading, a shadow and a mirror. A mask said to describe only other people's accounts of him, built from those accounts, is a verdict on a person with a disclaimer attached.",
      resolution:
        "The Shapeshifter is no longer assigned anywhere. It is recorded once, among the readings considered and not adopted, with the reason. The shadow built on his two Senate appearances was removed; the change of position is reported in the narrative with the concern he gave for it. One shadow remains, on his own Senate answer about equity and his own later acknowledgement. It is still a reading about candour, which is the part of this objection that stands.",
      unresolved: true,
    },
    {
      objection:
        "The KWML shadow placed him at the Manipulator's pole if his accuser was right and at the Denying Innocent's pole if he was. A reading that convicts on either version of the facts tests nothing, and the draft said as much while printing it. It also left out that he had written that the matter was his responsibility and that he should have known, and it cited a litigant's epithet as evidence.",
      resolution:
        "Removed. No KWML shadow is offered, and the section on divergence says why. His acceptance of responsibility is now in the account of the episode, beside the relayed report of his signature and the untested allegation, with the setting in which that allegation was made; the epithet was taken out of the ledger.",
    },
    {
      objection:
        "Sworn testimony was overstated and its givers' interests ignored. The draft had three people saying under oath that he misled the board or showed a pattern of lying; the record has two former directors testifying that he misled the board, and a third confirming that he wrote a memo saying so in 2023 — the same man who regretted the dismissal within days and signed for the return. All three had voted for the dismissal they were describing, and they testified in a suit brought by a competitor. The draft weighed the present chair's interest and not theirs. In the other direction, it dropped a former director's plainest charge, that he had in some cases lied.",
      resolution:
        "Each sentence now says what each witness did, and several days of testimony are no longer staged as one scene with his statement as a reply. The interests of both sets of witnesses are stated, and the ledger records that the plaintiff headed a rival company. The former director's charge is given in full, as her account, with the reply made to it. The closing section now does some weighing — that the directors believed they were misled is well supported; that they were right is not established; nor is the opposite — and goes no further. The objection that this caution favours whoever is in office is kept in the counter-reading.",
      unresolved: true,
    },
    {
      objection:
        "Several passages accused by arrangement. A donation to an inaugural fund was placed beside a change in Senate testimony, out of order, so that one explained the other. A 2026 valuation of his outside investments was set against a 2023 answer about equity in OpenAI. The directors' departure and an employment clause he says was never enforced were listed as costs falling on those who doubted him. An attack on his home was told after, and punned with, his word for a magazine article. The summary of an unpublished review was said not to uphold a dismissal it had found to be within the board's discretion.",
      resolution:
        "Each was separated and put in order. The donation is reported in the section on the person with the other executives who gave; the investment figure was removed from the reading of the Senate answer; the cost section says three of four directors left in a negotiated settlement and no longer lists the exit clause; the attack is told first and without the pun. The review's summary is given in full, including its findings that the board acted within its discretion, in haste, after an examination of some 30,000 documents. Costs to people outside the company, which the draft omitted, were added. Facts in his favour that the draft had left in the ledger — his departures from two outside boards as dealings with OpenAI began, the delayed public offering, the origin of the billion-dollar figure — are now in the text.",
    },
    {
      objection:
        "The civil suit brought by a family member was reported in one neutral sentence, but inside an act whose argument was that no forum ever rules on him — which made a private dispute an exhibit.",
      resolution:
        "The sentence was moved to the end of the section on the person and now ends by saying the portrait draws nothing from it. The ledger records only filing, denial and that the case ended on procedural grounds with no ruling on the allegations; its sources are cited without headlines or links, the encyclopedia article that carries further detail is no longer cited for it, and the later rulings are known here from that encyclopedia, not from the docket.",
    },
    {
      objection:
        "The gift was the charge sheet seen from the other side: getting people to commit and to sign. Nothing the record credits to him — a product released, a company built — appeared except as an occasion for doubt, and every mirror was an accusation: a liar-hero, an autocrat behind republican forms, a turncoat. The epithet, with its astrological ring, and several headings did the dramatising the text disclaimed.",
      resolution:
        "The gift now states what was delivered as well as what was promised, with the caution that both are a company's, and records his public admissions of error. All three mirrors were replaced by two: a founder from within the collection who was removed by a board and returned, and the one unflattering mirror the collection also uses for his rival. Headings were made plainer and two of the three quotations were kept, both from the bodies' own published statements; his courtroom statement is paraphrased. The epithet is the collection's assigned working title and was kept, under challenge in the counter-reading. Whether a portrait written from this record, by these tools, can be fair to its subject's abilities is left open.",
      unresolved: true,
    },
  ],

  evidence: SAM_ALTMAN_EVIDENCE,
  sources: SAM_ALTMAN_SOURCES,
  verifiedOn: "2026-12-22",
  verification: {
    level: "search-corroborated",
    note: "Researched, drafted, adversarially reviewed and edited on 22 December 2026 with Anthropic models. Anthropic is a direct competitor of the subject's company, and its chief executive is reported to have accused the subject of lying; the reader should assume the tilt runs against him. The research pass opened, by direct fetch, the pages it cites on openai.com, blogs.microsoft.com, TechCrunch, Fortune (including AP and Bloomberg copy carried there), NPR, MIT Technology Review, three TIME articles and three Wikipedia articles. It did not open: the trial transcript or any filing in Musk v. Altman; the WilmerHale report, which is unpublished; either Senate hearing transcript; the New Yorker investigation of April 2026; the Washington Post, Vox and Economist pieces, known only as other outlets relay them; either 2025 book; his own essays and blog posts, read only in news quotation; or any report of the 2026 rulings in the family suit, which are known from Wikipedia alone. One critical investigation, of the identity scheme, was read only in its lead section. Several records (birth, the venture firm, the 2021 essay, earlier political donations) lean wholly or mainly on Wikipedia. The portrait carries two verbatim quotations, both from OpenAI's own published statements, which were opened; his courtroom statement and other relayed phrases are paraphrased or marked as an outlet's rendering. The research file holds eight quotations, six of them reproductions by news outlets not checked against the original. The ledger also notes, without relying on them, third-hand reports that exist: that his announced chairmanship at Y Combinator never took effect, a later magazine account of that departure, and a book excerpt's report of directors' concerns before November 2023. The fuller wording of the rival chief executive's apology comes from this collection's file on him, not from a page opened for this one. Links to reports of the family suit are deliberately omitted. Several 2026 matters were pending when this was written and their status may have changed. A confirming pass by a reader without the competitive conflict, with the court record open, is owed.",
  },
};
