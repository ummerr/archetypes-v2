import type { Dossier } from "../../types";
import { ILYA_SUTSKEVER_EVIDENCE, ILYA_SUTSKEVER_SOURCES } from "./ilya-sutskever.evidence";

export const ILYA_SUTSKEVER: Dossier = {
  slug: "ilya-sutskever",
  epithet: "The Chief Scientist",
  tension: "reputation versus record",
  centralQuestion:
    "How much of what is credited to a chief scientist can be checked, when most of the reputation is other people's testimony and his own recorded statements run from flat forecasts to plain admissions that he did not know?",
  summary:
    "Second author of the paper describing the network that won the 2012 ImageNet challenge, first author of a 2014 paper on machine translation, chief scientist of OpenAI, one of four directors who removed its chief executive and the one who regretted it within three days, and founder of a company that, on the pages found, had shown nothing by mid-2026. A portrait of how much of a reputation is on the record — written, it should be said first, with a competitor's models.",

  opening: {
    heading: "Three days",
    paragraphs: [
      "A disclosure first. This atlas is researched, drafted, reviewed and edited with models made by Anthropic: a competitor of OpenAI, which Ilya Sutskever helped to found, and of Safe Superintelligence, which he now runs; a company itself founded by former OpenAI staff; and one whose chief executive is reported to have made his own accusation against OpenAI's chief executive, Sam Altman, in a leaked memo for whose tone he apologised and which he said did not reflect his considered views. This collection's portraits of Altman and of Dario Amodei carry those records.[e19][e63][e108] The reader should assume a stake in how the events of November 2023 are told below. The tilt could run either way, and the portrait is provisional until someone without that interest has checked it.",
      "On Friday 17 November 2023 the board of OpenAI's nonprofit removed Altman as chief executive and as a director. Sutskever, the company's chief scientist, was one of the four directors who acted, and by Greg Brockman's public account it was he who told Altman, and then told Brockman that he was no longer the board's chairman. The board's statement said Altman had not been consistently candid with it, and gave no particulars.[e43] That afternoon, as reported from a staff meeting, Sutskever defended the removal as necessary to the company's mission.[e44]",
      "On the Monday he posted that he regretted his part in what the board had done and had not meant to harm the company, and he signed the employees' letter calling on his own board to resign and reinstate Altman.[e46] On the pages read for this portrait he has explained the change once: at a trial in 2026, by a wire service's account, he said he had signed to try to keep the company from being destroyed.[e70] His deposition, which is reported to bear on the point, was not opened.[e46][e64]",
      "Late that week, after the board had agreed to take Altman back, Marc Andreessen and Elon Musk asked in public what he had seen. Neither was a bystander: Musk had co-chaired OpenAI and, by this collection's file on Altman, founded a rival that year, and Andreessen's firm later invested in Sutskever's next company.[e101][e19][e55] Their question assumed there was something to see. So did this portrait's first title, The Seer, which has been dropped.",
    ],
  },

  acts: [
    {
      title: "Toronto",
      years: "1986–2012",
      paragraphs: [
        "He was born in 1986 in Gorky, now Nizhny Novgorod, and moved to Canada at sixteen, both by Wikipedia's account; a magazine that interviewed him says he was brought up in Jerusalem from the age of five.[e1][e4][e2] By Wikipedia's dates he took three degrees at the University of Toronto, the doctorate in 2013 under Geoffrey Hinton.[e6]",
        "In 2012 he was a co-author of the paper that introduced dropout, and a network entered by Alex Krizhevsky, Sutskever and Hinton won the ImageNet challenge; the paper lists them in that order, and the network carries Krizhevsky's name.[e10][e11] Accounts of who did what differ. A magazine that interviewed Sutskever has the three building it together; the account Wikipedia gives, from a page that was not opened, has Sutskever urging the attempt, Krizhevsky writing the code and Hinton supervising. What he did beyond proposing it is not documented here.[e7]",
      ],
    },
    {
      title: "Google",
      years: "2013–2015",
      paragraphs: [
        "In March 2013 Google bought the company Hinton had formed with his two students, and Sutskever went there as a research scientist.[e12] Within a year from that October he was second author of the second word2vec paper, a co-author of the paper that described adversarial examples, and first author, with Oriol Vinyals and Quoc Le, of a paper reporting that a recurrent network could translate English into French well.[e13][e14][e16] It is the plainest case of work published under his name first. In 2015, named by MIT Technology Review among its young innovators, he said he had shown that the approach which worked for images also worked for translation.[e17][e16] Tomas Mikolov, first author of the word2vec paper, claimed in 2023 that the idea had been his and had gone unacknowledged. The claim is known here only from Wikipedia's account of an unopened post.[e49]",
      ],
    },
    {
      title: "A research director",
      years: "2015–2022",
      paragraphs: [
        "OpenAI was announced in December 2015 with Sutskever as research director; the title of chief scientist appears in the company's own text by 2019.[e19][e30]",
        "Emails later published by OpenAI, as a litigant, show a view that changed and a refusal. In February 2016 he wrote to Musk that the laboratory lacked key ideas and that large clusters of machines mattered less.[e22] By mid-2017 he was writing that it needed ten times as many graphics processors within a month or two, and that there was reason to believe AGI could ultimately be built with less than ten billion dollars of hardware.[e26]",
        "In September 2017 an email from his address, signed by Brockman and him, declined a structure that would have given Musk sole control of what the laboratory built; the goal, it said, was “to avoid an AGI dictatorship”. The same email told Altman that the two had not been able to trust his judgement fully, credited him as a real counterweight to Musk, and admitted that the prospect of financial return had driven some of the signatories' own decisions.[e28]",
        "His name is on the papers describing GPT-3, DALL-E, CLIP and Whisper, on the last three as final author; the pages opened do not say who did what.[e32]",
      ],
    },
    {
      title: "Chief scientist",
      years: "2023",
      paragraphs: [
        "In July 2023 OpenAI announced a team, led by him and Jan Leike, that was to solve the technical problem of aligning superintelligent systems within four years, and the company committed to it a fifth of the computing power it had then secured.[e40] That autumn he told an interviewer that this work was his priority, and said of the company's best-known product: “when we made ChatGPT, I didn’t know if it was any good.”[e42]",
        "What came before the vote is known mainly from testimony. He wrote a memo to OpenAI's board, whose text has not been published. In the words a wire service reports from his testimony in 2026, it characterised Altman as showing a consistent pattern of lying and as setting executives against one another. That is Sutskever's allegation, and it has never been adjudicated.[e36][e70] Altman has denied dishonesty. At the same trial he said he did not agree with testimony depicting him as dishonest and believed himself honest and trustworthy; by this collection's file on him, he also doubted that candour was the whole reason for his removal, since the board had asked him back the next morning. The present chair of OpenAI's board, the board that reinstated him, testified that he had found nothing warranting termination.[e107] Helen Toner, a fellow director, testified that the board's decision began with Sutskever bringing her his concerns; who asked for the memo is not established here.[e70] A second memo, about Brockman, contained allegations that OpenAI has called untrue.[e36]",
        "One inquiry has read the documents. In March 2024 a committee of the reconstituted board published its summary of a law firm's review of more than 30,000 documents and dozens of interviews. By that summary the firm found a breakdown of trust between the old board and Altman; that the board's public statement accurately recounted its decision and reasons; that the board believed its action would ease internal management problems and did not expect it to destabilise the company; that the decision did not arise from concerns about product safety or security, the pace of development, finances, or statements to investors, customers or partners; that the board acted on an abridged timeframe, without notice to key stakeholders, without a full inquiry and without giving Altman an opportunity to answer; and that it acted within its broad discretion, though his conduct did not mandate removal. The summary does not name Sutskever or say what the conduct was, and the report was not released.[e102] The trial of 2026 concerned breach of charitable trust and unjust enrichment; the court was never asked to rule on what the memo alleged.[e72]",
        "When Altman's return was agreed, Sutskever posted that he was happier than he could say. He left the board and kept his title, and Altman wrote on returning that he bore him no ill will.[e47]",
      ],
    },
    {
      title: "Six months",
      years: "2023–2024",
      paragraphs: [
        "Between the reinstatement and the following May he is reported not to have returned to the company's offices, and accounts differ on whether he still directed his team, on whose paper of that December he is a listed author.[e48][e50] Whether the absence was his choice is not established, and no account of his was found.[e48] He left in May 2024, writing that he was sure the company would build AGI safely under its leaders, whom he named.[e52] Leike resigned days later, saying, as a magazine reported it, that safety had come second to products. The company dissolved the team, and a magazine reported, from about six unnamed sources, that the promised computing power had never arrived; OpenAI did not answer its questions and said the team was being integrated into its research.[e53]",
      ],
    },
    {
      title: "One product",
      years: "2024–2026",
      paragraphs: [
        "In June 2024, with Daniel Gross and Daniel Levy, he announced Safe Superintelligence, a for-profit company whose founding statement, signed by the three, promised a single goal and a single product.[e54] The company said that September that it had raised more than a billion dollars; every valuation printed for it comes from unnamed sources and is left to the ledger.[e55][e60][e61] When Gross left in 2025, Sutskever became chief executive.[e63] As of early 2026 the company had released no model and had no revenue.[e68] In July 2026 it announced an investment from Nvidia. The statement under his name in the joint release was: “We have research that is worthy of scaling up”. The release reported no model, and nothing later was found by which the statement could be checked.[e74]",
        "In December 2024 he told a conference that pre-training in its present form would certainly end.[e58] A year later, as magazines quote a podcast, he said that today's models generalise much worse than people do, that the field had returned to a period of research, and that his company's plan might change.[e66]",
        "Deposed in Musk's suit in October 2025, he testified at the trial in May 2026.[e64] There he confirmed that he had written the 2023 memo and how it had characterised Altman; the one wire account opened does not say whether he repeated the charge. He also said that Musk's push for a controlling stake had felt aggressive, which cut against the plaintiff.[e70] The plaintiff's lawyers pointed to the multibillion-dollar value of the founders' stakes, his included.[e71] A week later the claims were dismissed as out of time, with no ruling on their merits.[e72]",
      ],
    },
  ],

  person: [
    "Very little of this is his own testimony about himself. The magazine that interviewed him at length in 2023 remarks that he does not give many interviews.[e103]",
    "What others say of him is plentiful, and the largest claims come from people with a part in the story. Musk testified that in 2015 Sutskever was perhaps one of the three best researchers in the field; he was describing his own recruit, in his own lawsuit, as the head of a rival laboratory.[e106][e18][e101] Altman, announcing the departure of a colleague who had voted to remove him, called him one of the greatest minds of a generation, and a press release issued jointly with a company investing in his credits him with breakthroughs beginning with AlexNet.[e106] Hinton said he was particularly proud that a student of his had fired Altman. The verb makes one man's act of a vote by four, and the remark is not testimony to foresight.[e56][e43]",
    "Recognition from bodies with no part in the story is thinner here, but exists: the magazine's list of 2015 and, by Wikipedia's account, a fellowship of the Royal Society in 2022 and two conference awards for papers that had stood the test of time.[e17][e33][e13][e16]",
  ],

  gift: [
    "The capacity the record documents best is an early conviction about what larger neural networks would do, held before the results were in and then tested by building. The translation paper is the clearest instance, because he is its first author and the result could be checked, though a claim known here only at second hand disputes whose idea it was.[e16][e49]",
    "It should be put no higher than the record does, and no lower. He is one name among many on OpenAI's papers, and the year before the 2017 emails he had ranked ideas above machines, a change a reader may count against his foresight or, as revision on evidence, for it.[e32][e22][e26] The breadth is real: more than a dozen papers in this ledger, most known here only by their bylines.[e10][e13][e14][e15][e23][e32][e50] He is on record three times saying that he did not know — of ChatGPT, of machine consciousness, of whether his company's plan will hold — and on record forecasting flatly.[e42][e34][e66][e26][e58]",
  ],

  cost: [
    "The cost on the record fell on an institution. The board's act, in which his was one vote of four, removed one colleague as chief executive and another as chairman, and most of the staff signed a demand that the board resign. Within a fortnight the decision was undone, and three of the four directors, he among them, had left the board.[e43][e46][e47] He has said that he regrets his part, and has confirmed under oath that he wrote the memo that came before it.[e46][e70] The two do not contradict each other: the regret, as he worded it, is for his participation and for harm to the company, and says nothing of the judgement in the memo.",
    "A second cost was the company's doing: the team he co-led was dissolved within a year, and no public comment of his on the promised computing power was found.[e40][e53]",
  ],

  shadow: [
    {
      system: "jungian",
      archetypeSlug: "sage",
      grammar: "unipolar trap — one characteristic way the archetype's own gift curdles",
      episode:
        "Two emails to the man then funding the laboratory, sixteen months apart and each without qualification: in February 2016, that it lacked key ideas and that large clusters of machines mattered less; in mid-2017, that it needed ten times the graphics processors within a month or two, that hardware spending would have to grow exponentially, and that there was reason to believe AGI could ultimately be built with less than ten billion dollars of hardware.[e22][e26]",
      evidence: ["e22", "e26", "e58", "e66"],
      reading:
        "The trap the site records for Pearson's Sage includes intellectual arrogance, and its shadow, the Dogmatist, defends a position against new evidence. The second does not fit: he changed his position. The first fits narrowly. Each view was put as settled to a reader deciding what to pay for, the second with a figure attached, and they pointed in opposite directions. The same manner recurs in public, in the statement of December 2024 that pre-training in its present form would certainly end.[e58] A reputation for foresight is made partly of sentences like these, and these are his own and not his admirers'.",
      limits:
        "These are working emails to a funder, published eight years later by a litigant that chose which to publish, and a request for machines is advocacy, which is written flatly. Changing one's mind on evidence is what the site's Sage is praised for; its expression is holding knowledge loosely enough to revise it. The 2016 view has not been shown wrong: by magazines' quotation of a 2025 interview he said the field had returned to a period of research, which is near where he began.[e66] The figure of 2017 is qualified by the word ultimately and cannot be tested. The same record has him declining to be certain, about his own company's best-known product and about machine consciousness.[e42][e34] Two emails and a conference sentence are not a habit of mind, and this reading does not make them one. None of that makes the sentences tentative. They were offered as what was known.",
    },
  ],

  counterReading: [
    "The strongest objection is to the title, and it has already defeated one. This portrait began as The Seer, organised around insight versus uncertainty. That title was tested and dropped. On this record the seer is a mystique that other people built around a reticent man: a question two interested men asked on a social network, superlatives from a recruiter, his former chief executive and an investor, anecdotes from one unopened article, and lately a character in a feature film.[e101][e106][e35][e75] No page opened has him calling himself one, and the old tension granted the insight in its first word. The replacement has faults of its own. Chief scientist is a job title, conferred by a company; he held it from some date before 2019 until May 2024 and holds it no longer, being now a chief executive.[e30][e52][e63] It names an office and not a pattern of character, and so concedes what an atlas of archetypes should be slow to concede: that the archetypal frame may not apply to him, and that what is described here is a position in an industry. Whoever held that office at that laboratory would be credited with its bets, and a magazine in 2020, as the research file summarises it, described the laboratory's advances as largely the scaling-up of ideas developed elsewhere.[e31] Nor is the new title neutral. It borrows the authority of science for a portrait that could open only abstracts.",
    "The second objection is that the portrait, having decided the legend was made by others, replaced it with its negative. The largest claims do come from interested parties, but not all recognition does: a magazine's list in 2015 and, by Wikipedia's account, a Royal Society fellowship and two conference awards.[e17][e33][e13][e16] The translation paper is real and he is its first author.[e16] A profile written after interviewing him has him building the 2012 network with the other two.[e7] Three papers came within a year, and a fourth, on dropout, the year before.[e13][e14][e16][e10] Author order is a convention and does not measure contribution, and the pages this atlas opened were abstracts.[e32] When the head of the company that made the graphics cards, since an investor in his own, told a flattering story about him and a car full of them, Sutskever was the one who contradicted it.[e8][e74] That he has said little is not evidence that he saw little. Part of the thinness is the research's: the papers' texts, the podcast, the university address and the deposition transcript all exist and were not read.[e66][e62][e64]",
    "The third cuts the other way. A tidy division, in which the insight is other people's claim and the doubt is his own, does not survive his sentences. He wrote in 2017 that there was reason to believe AGI could be built for under ten billion dollars of hardware. He signed, in 2023, forecasts of expert-level systems within ten years and of superintelligence possibly within the decade. He told a conference in 2024 that pre-training would certainly end. And in 2015 he said of a three-author paper that he had shown its result.[e26][e39][e40][e58][e16] Part of the reputation was made with his own flat sentences.",
    "The fourth is interest. Each of his stated views was put by an officer of an institution that stood to gain from it: more machines, when writing to the laboratory's funder; less openness, as the work advanced; a return to research, once he led a research company with nothing to sell.[e26][e21][e66][e68] The record does not let that be pressed far. On the day his company released its newest model he said slower releases would be desirable; in 2017 he refused the funder the control the funder wanted; in 2023 he wrote against his own chief executive.[e38][e28][e36] The same doubt attaches to those who describe him. Nvidia supplies his company and invests in it, and its chief executive tells the story of the graphics cards.[e74][e8] And most of his bylines are joint work, which may describe the field and not the man.[e32]",
    "The fifth is that November 2023 says nothing about foresight at all. The question asked at the time supposed a discovery. The board's statement, the committee's summary and his own sworn description of his memo all concern a chief executive's dealings with colleagues and directors.[e43][e102][e70] Read that way the episode is a dispute over governance in which he was one vote of four and the messenger.[e43] As a witness he was not disinterested, since the plaintiffs pointed to the value of his stake. But his testimony cut against both sides: he confirmed a memo adverse to the chief executive of the company in which that stake is held, and described the plaintiff's push for control as aggressive.[e71][e70]",
    "The last concerns the instrument. A portrait made with a competitor's models, which opens on a co-founder's doubts about OpenAI's chief executive, may serve that competitor. So may a portrait that deflates the founder of another rival. In review this one was found to have done some of each: it repeated the memo's charge without its subject's answer, and it cut the man down past its own evidence. Both faults were then worked on with the same maker's models, which are badly placed to say what remains. Where this portrait now agrees with the collection's portrait of Altman, one instrument is agreeing with itself.",
  ],

  readings: [
    {
      system: "jungian",
      archetypeSlug: "sage",
      claim:
        "The site's Sage is marked by a willingness to say that one does not know and by holding knowledge loosely enough to revise it; his recorded remarks on ChatGPT, on machine consciousness and on his own company's plan, and his changes of view in 2016–17 and 2024–25, can be read that way, beside forecasts in the same record that are not loosely held at all.",
      evidence: ["e42", "e34", "e66", "e22", "e26", "e58"],
      theory: "Pearson, Awakening the Heroes Within (1991).",
      illuminates:
        "The gap the title names. A reputation says he knows; in the one long interview that was opened, and in remarks relayed from a later one, he says three times that he does not. The lens gives those admissions a place as the discipline of a type, where a legend would have to treat them as lapses.",
      cannotEstablish:
        "That the changes of view are revision on evidence and not inconsistency, or positions taken for an employer. The reading is hard to fail, since a scientist who is quoted often enough will be found saying he does not know, and the same man said that pre-training would certainly end and put a figure on the hardware AGI would need.[e58][e26] What would count against it is a documented refusal to revise, the Dogmatist of the site's file, and a record made of a few interviews would not show one. The Sage's greatest fear, in the site's words, is being duped or misled. That line must not be laid over November 2023 in either direction, since doing so would presuppose that someone misled him.",
      alternative:
        "Position. Each view was stated by an officer of an institution with an interest in it, hardware to a funder and research from the head of a research company, and on that account the revisions follow his post and not the evidence. Against it stand the occasions on which he spoke against his institution's interest: the wish for slower releases on a launch day, and the email of 2017.[e38][e28]",
      confidence: "contested",
    },
    {
      system: "jungian",
      archetypeSlug: "magician",
      claim:
        "Where the record shows work under his own name — a first-author paper carrying a method from images to language, and emails arguing that hardware would decide the outcome — it can be read through Pearson's Magician, whom the site describes as having the capacity to convert insight into action.",
      evidence: ["e16", "e17", "e26", "e7"],
      theory: "Pearson, Awakening the Heroes Within (1991); Mark & Pearson, The Hero and the Outlaw (2001).",
      illuminates:
        "What the reputation would be if it were kept to what can be checked. By his own description in 2015 the translation result showed that an approach which worked in one domain also worked in another, and that is a claim about underlying pattern of the kind the site's Magician makes.",
      cannotEstablish:
        "That the insight was his, or was rare. The paper has three authors, and by a claim known here only at second hand another researcher says the idea was his; the conviction about scale was the laboratory's as much as his.[e49][e31] Pearson's types were refined for brands, and a reputation for having foreseen a field is a brand, which this record shows others building around him and his own flat forecasts feeding.[e106][e26] The reading also flatters, because it belongs to the family of the title this portrait dropped.",
      alternative:
        "Selection. Many researchers held the same conviction in those years, and the ones now remembered for it worked at laboratories that could pay for the machines.",
      confidence: "speculative",
    },
    {
      system: "jungian",
      archetypeSlug: "creator",
      claim:
        "Safe Superintelligence's founding terms — a single product and no product cycles, in a statement signed by three founders when another of them was chief executive — can be read through Pearson's Creator, for whom the task is to make a vision real under the maker's own control; the reading is of a company's plan, and of him only so far as he signed it and now leads the company.",
      evidence: ["e54", "e63", "e59", "e68", "e74", "e66"],
      theory: "Pearson, Awakening the Heroes Within (1991).",
      illuminates:
        "Why a company would choose to show nothing. In the site's file the Creator's strategy is to develop control and skill and make the vision real; a reported refusal to be acquired and a chief scientist who became chief executive are consistent with that.[e59][e63]",
      cannotEstablish:
        "Whether anything is being made. The site gives the Creator's trap as perfectionism, never finishing and precious isolation, and describes its shadow as a vision held sacred because it is never tested against reality. As of early 2026 the company had released no model, its announcement of July 2026 reported none, and nothing later was found; from outside, the gift and the trap look the same until there is a result.[e68][e74] The plan is three founders' and a company's, not his alone, and he has said it might change.[e54][e66]",
      alternative:
        "A financing structure. A firm with no product cannot be compared with its competitors, and the description of its research as closely guarded comes from a release issued jointly with an investor.[e74] On this account the secrecy belongs to the business model.",
      confidence: "contested",
    },
  ],

  divergence: [
    "The two Pearson readings nearest the dropped title pull against each other. The Sage is valued for not claiming to know, and the Magician for acting on what he sees. The record has him doing both, sometimes in the same year, and neither archetype describes a seer. Seers in myth know. That was an argument for changing the title, and it is not a finding about him.",
    "All three readings are Pearson's, which is a weakness of this portrait. The Creator stands outside the family that either title suggests. A reading from the Hero's Journey, the Ally, was drafted against the old title on the ground that most of his bylines are second or later, and was withdrawn. The site's Ally is defined first by loyalty and exists in relation to a hero. Co-authorship is neither, and the reading named no hero. The point it carried, that most of the record is joint work, is made in the counter-reading without a mask.",
    "Moore and Gillette's Magician was considered and is not applied. The site describes him in his fullness as one who sees through denial and deception. To apply that to the memo of 2023 would assume that there was deception to see through, which no body has found. The active shadow in the site's file withholds vital information, and to apply that to a company that publishes nothing would assume the opposite. A lens that decides the case by which pole is chosen should not be used on an undecided case. KWML is in any event a theory of masculine initiation, and nothing in this record concerns initiation.",
    "A shadow drafted on the trap of Pearson's Magician, for the board's act of November 2023, was withdrawn. It used his apology as his confession, depended on a reading rated speculative, and treated as his a haste that the review's summary ascribes to a board. The question it raised is left open below, with the evidence on both sides. Pearson's Sage was tested as a shadow for the months in which he is reported to have stayed away from the office, and withdrawn, because the record cannot say whether he withdrew or was kept out.[e48] The Creator's trap is not offered as a shadow either: withholding the work is the company's announced plan, and a plan that is being kept is not yet a gift gone wrong.",
    "Tarot was considered and declined. The High Priestess, a card of knowledge behind a veil, is the mystique itself: the site names her active shadow as a defended mystique, and the card cannot tell a veil with something behind it from a veil with nothing. The Hermit would rest on one sentence about a simple life in one interview.[e103] The Hero's Journey's Herald was also left aside, because the announcements that would support it are company posts with several authors.[e39][e40] Two seers, Tiresias and the Pythia at Delphi, were drafted as mirrors and removed with the title. The first myth guarantees its prophet and so prejudges the one question this record leaves open; the second is the High Priestess's exemplar on this site, a card already declined.",
    "No Enneagram or Myers-Briggs type is offered; this atlas does not type living people from outside. Astrology and the chakras are not applied.",
  ],

  mirrors: [
    {
      slug: "socrates",
      similarity:
        "The site files Socrates under Pearson's Sage, for wisdom as knowing that you do not know. In Plato's telling a friend brought back an oracle's word that no one was wiser, and the man's own account was that he knew nothing of importance. Here too the large claim is other people's and the disclaimers are the subject's own: of his laboratory's best-known product he said he had not known whether it was any good.[e106][e42]",
      difference:
        "Socrates made the disclaimer his method and wrote nothing. Sutskever has a first-author paper that anyone can read, and he also forecasts flatly, which the Socrates of that story does not.[e16][e26][e58] Socrates was the accused. In 2023 Sutskever was the author of an allegation about a colleague, and in 2026 a witness; nothing here is a trial of him.[e36][e70]",
      reveals:
        "That the distance between what is said of a man and what he says of himself can be the best-documented thing about him, and that it tells an observer nothing about which of the two is right.",
      misleads:
        "It flatters, and is offered as the flattering mirror. It lends him a philosopher's irony where his recorded statements are plain, and the dignity of a martyr where there is no martyrdom. It makes a discipline of three remarks in two interviews. And in that story the oracle turns out to be right, which is the vindication two other mirrors were removed for supplying.",
    },
    {
      slug: "nikola-tesla",
      similarity:
        "The site files Tesla as a figure whose public persona outran his engineering career. Here, too, there is early engineering that can be checked, and a reputation that other people have enlarged.[e16][e106]",
      difference:
        "The site's line is about a finished life, and this one is not finished. Sutskever leads a company whose announced plan is to release nothing until its one product is done, so that showing nothing is, so far, the plan being kept.[e54][e63] The company says it has raised more than a billion dollars, and no deadline of its own is on the pages read, so neither want of money nor a missed date is in this record.[e55] And the persona is largely not of his making: he gives few interviews, and he contradicted the most vivid story told about him.[e103][e8]",
      reveals:
        "What would have to be published, and by when, for the comparison to fail. As of early 2026, some twenty months after its founding, his company had released no model; its announcement of July 2026 reported none, and nothing later was found.[e54][e68][e74] A single result that outsiders could check would end the comparison. No date for one is on the pages read.",
      misleads:
        "It is a wager on an ending that has not happened, put to a man whose only failing in this respect is not yet having published. However carefully it is dated, that is closer to a forecast than a comparison should be. It imports a showman, which the record does not show him to be. And the site files Tesla under the Magician, so that even the unflattering mirror concedes the gift and stays within the family of the title this portrait dropped.",
    },
  ],

  unresolved: [
    "What did he see? On the record since, not a technical discovery but a dispute about a chief executive's dealings with colleagues and directors.[e43][e102][e70] Whether what the memo alleged was accurate has never been tested in public: the one inquiry that read the documents published only its conclusions, the memo is unpublished, and the court was not asked.[e102][e36][e72]",
    "Why he reversed has one short answer in his own reported words, that he signed to keep the company from being destroyed, and at least three readings.[e70] On the first, that is all of it. On the second, he gave way to colleagues, most of whom had signed, in a company where plaintiffs later said his holding was worth a great deal; nothing shows what he held in 2023.[e46][e71] On the third, he came to doubt the act or the way it was done, which the summary called abridged.[e102] Against the second and third, in 2026, no longer employed there, he confirmed the memo under oath.[e70] His deposition may say more, and was not read.[e64]",
    "A harder question sits behind it: whether a director who believes what such a memo says is bound to act whatever follows, and what he owed the other three when he changed course. On one side, he defended the act as necessary to the mission; the board stood by it two days later; he had put doubt about the same man's judgement in writing in 2017; a fellow director testified to the same concerns; and the summary says the board acted within its discretion.[e44][e45][e28][e70][e102] On the other, the summary calls the process abridged and says Altman was given no opportunity to answer, and what Sutskever told the other directors before he signed is not recorded here.[e102][e46] This portrait does not decide it.",
    "As for the title, his reputation rests on a real paper, a part in a famous one, a long list of bylines and a great deal of other people's testimony.[e16][e7][e32][e106] He may know something. This record cannot tell a man who sees further from a man of whom that is said.",
  ],

  mirrorQuestions: [
    "Which of my reputations was made by other people, and what would I have to show for it to be mine?",
    "When I have changed course, whom did I owe an explanation, and did they get one?",
    "What am I asking others to take on trust because I say the work is not ready to be shown?",
  ],

  adversarial: [
    {
      objection:
        "The draft was out of step with this collection's portrait of Sam Altman on the events the two share. It repeated the memo's charge of lying, against a rival's chief executive, without his denial, his testimony or the present chair's. It left out of the narrative the review summary's conclusions that the board acted within its discretion but in haste and that his conduct did not mandate removal. It counted Sutskever among witnesses who testified that Altman lied, where the other file records only that he confirmed writing the memo. It said no court had ruled on the memo and that the suit ended on a time bar, when the court was never asked. And it relied on details known only from search excerpts, among them that most of the memo's material came from a named colleague and that he had not checked it.",
      resolution:
        "The memo passage was rewritten. The charge is stated once, as his allegation, never adjudicated, and the same paragraph carries Altman's denial, his testimony and the present chair's, with the note that the chair leads the board that reinstated him. The page carrying the review's summary was opened again during editing and all six of its conclusions are now given in its own order, which is fuller than the other portrait's extract and consistent with it. The witness count, the excerpt-only details and the report that he had declined to answer questions about his stake were cut from the text and the ledger. The trial paragraph says what the claims were and that the court was never asked about the memo. Both portraits were made with the same maker's models, so agreement between them is not independent confirmation.",
    },
    {
      objection:
        "The one shadow offered used a man's apology as his confession. It read his statement that he never meant to harm the company as evidence that he had ignored consequences, named two harsher terms from the same list in order to disown them, depended on a reading rated speculative, and took its only corroboration from another file's note on a later board's summary of an unpublished report. The opposite reading, a director doing what he thought his duty, was given a sentence and no evidence.",
      resolution:
        "That shadow is withdrawn, and the question it raised now stands in the unresolved section with the evidence on both sides. A dossier in this collection carries at least one shadow episode, so a different one was written, on his own words only: two flat and opposed emails to a funder, read through the Sage's trap of intellectual arrogance. The objection to it is as strong as the objection to the first. These are working emails chosen for publication by a litigant; advocacy to a funder is written flatly; and what the episode shows on its face, a change of mind, is what the tradition praises in the Sage. It is the least bad shadow this record allows, and a reader may fairly conclude that the record allows none.",
      unresolved: true,
    },
    {
      objection:
        "The draft said he had never explained his reversal, had given no account of his months away and had said nothing of the promised computing power, and it headed its opening as a regret unexplained. The research behind it says only that no such statement was found on the pages opened, and that his deposition, which is public and reportedly bears on the first point, was not read.",
      resolution:
        "Each sentence now says what was and was not found, and the opening is headed Three days. The objection proved stronger than the review knew. When the one wire account of his testimony was opened again during editing, it contained his own explanation, missed by the research: that he signed the letter to try to keep the company from being destroyed. That sentence is now in the opening and the ledger. A file that missed a sentence on a page it had opened should not be trusted on what is absent from pages it did not open; the deposition and the trial transcript remain unread.",
      unresolved: true,
    },
    {
      objection:
        "The title called him a seer, and two of the three mirrors were seers, in a portrait whose first objection is that the seer is other people's construction. The draft admitted this three times and left it in place.",
      resolution:
        "The starting title, The Seer, with the tension insight versus uncertainty, was tested and dropped as a mystique built by others around a reticent man. The epithet is now The Chief Scientist and the tension reputation versus record. Tiresias and the Pythia were removed; Socrates was added and is marked as the flattering mirror. The new title is challenged in the counter-reading and the challenge stands: it is a job title he no longer holds, and choosing an office in place of a figure concedes that the archetypal frame may not apply to him.",
      unresolved: true,
    },
    {
      objection:
        "Having decided that the legend was made by others, the draft deflated past its own evidence. It left out recognition from bodies with no stake in him, the breadth of his published work, and his own denial of a flattering story told by an investor. It preferred an unopened relay to an opened profile on who built the 2012 network, and restated an unverified quip about who made it work in the atlas's own voice. It also left out his own flat predictions, which are part of how the legend was made, and argued that his views followed his employers' needs without the occasions on which they did not.",
      resolution:
        "The honours and papers the draft left uncited are now in the narrative, hedged where they rest on Wikipedia, and two paper records dropped at selection were restored to the ledger. The account of the 2012 network gives both versions and says what is not documented; the quip is cut from the text and from the ledger's claim. Mikolov's claim is hedged wherever the translation paper is credited. The counter-reading sets his forecasts beside his admissions, and the argument from institutional interest carries its counter-examples. Whether the balance is now right is not something its makers can certify.",
      unresolved: true,
    },
    {
      objection:
        "The unflattering mirror, Tesla, asks what becomes of a reputation when later work is announced and not shown. Put to the founder of a company whose stated plan is to show nothing until it is finished, and which has money and no deadline, that is closer to a forecast than a comparison. The draft also stated as fact that nothing had been published in two and a half years, on a record that stops at early 2026.",
      resolution:
        "The claim is dated to the record, the differences are stated, and the mirror is reworded as a question about what would have to be published for the comparison to fail. It says of Tesla only what the site records. It remains a wager on an ending that has not happened, and it is the only unflattering mirror offered.",
      unresolved: true,
    },
    {
      objection:
        "The disclosure was incomplete and carried an unverified story. It did not say that the review was also made with Anthropic's models, that Anthropic was founded by people who had left OpenAI, or that Anthropic's chief executive is himself reported to have accused Altman of lying in a leaked memo. In its first paragraph it relayed, from search excerpts alone, a deposition account of merger talks with Anthropic, with one director's position and another's denial.",
      resolution:
        "The disclosure now covers research, drafting, review and editing, states the three facts in the same hedged words as the collection's other portraits, tells the reader to assume a stake, and says the tilt may run either way. The merger report was cut from the text and its record removed from the ledger. One matter could not be settled from any page opened: whether the co-leader of his former team, whose resignation statement the ledger records, afterwards joined Anthropic. The portrait therefore draws no contrast between that statement and Sutskever's silence, and the verification note says so. The portrait stays provisional until a reader without the conflict has checked it against the deposition and the trial record.",
      unresolved: true,
    },
    {
      objection:
        "Several passages accused or presumed by arrangement. The cost section itemised a board's act as his own part and judged his reversal from the other directors' side only. Two men who asked what he had seen were called outsiders, though one had co-chaired the laboratory and ran a rival and the other's firm later invested in his company. One reading of the reversal narrated a deliberation that no source records. One mirror question presumed that he reversed under pressure and told his fellow directors nothing; another imputed vanity. A slogan was printed in quotation marks that appears in no source.",
      resolution:
        "The cost section now assigns the act to the board, with his vote as one of four. The two men's interests are stated once, as facts, and the date of their posts was corrected from the page. The reversal is given three readings and his own reported sentence. The first two mirror questions were replaced and the invented quotation removed. The verification note now counts three verbatim quotations, which is what the text carries.",
    },
  ],

  evidence: ILYA_SUTSKEVER_EVIDENCE,
  sources: ILYA_SUTSKEVER_SOURCES,
  verifiedOn: "2026-12-22",
  verification: {
    level: "search-corroborated",
    note: "Researched, drafted, adversarially reviewed and edited on 22 December 2026 with models made by Anthropic: a competitor of OpenAI and of Safe Superintelligence, his present company; itself founded by former OpenAI staff; and a company whose chief executive is reported to have made his own accusation against Sam Altman in a leaked memo, for whose tone he apologised and which he said did not reflect his considered views (see this collection's portraits of Altman and of Amodei). The reader should assume a stake in how the events of November 2023 are told; the tilt may run for the subject or against him. The research pass opened pages on eight hosts only: MIT Technology Review, Fortune (including Associated Press and Bloomberg copy carried there), TechCrunch, NPR, openai.com, Nvidia's newsroom, arXiv (abstract pages, not paper bodies) and Wikipedia (raw wikitext, as a finding aid). Of the 120 sources cited below, 102 were opened: 66 news or magazine pages (28 TechCrunch, 25 Fortune, 10 MIT Technology Review, 3 NPR), 11 OpenAI posts, 16 arXiv abstracts, 8 Wikipedia articles and one Nvidia press release. Eighteen were not opened and are marked so in the list: the 2012 ImageNet paper and his thesis; the transcript of his deposition of 1 October 2025; Reuters and Bloomberg reports of his trial testimony; the New Yorker investigation of April 2026; The Atlantic's article; the New York Times, Wall Street Journal, CNBC and Reuters reports of pay, funding and investment; the Dwarkesh Patel podcast of November 2025; the Bloomberg launch interview; Safe Superintelligence's own website; the Royal Society and University of Toronto pages; and coverage of his convocation address. During editing three pages were opened again: OpenAI's summary of the law firm's review, the Associated Press account of the trial testimony of 11 and 12 May 2026 as carried by Fortune, and Fortune's report of 25 November 2023. The first two held material the research pass had not recorded, including the six conclusions of the review's summary and the one sentence in which he explains signing the employees' letter; a file that missed these may have missed more. TechCrunch could not be reached during editing, so the board chair's testimony is taken from this collection's ledger for Sam Altman, which read the same report. No trial transcript or court filing was opened; his trial testimony is known from one wire account. His deposition was not read, and nothing in the portrait rests on reports of its contents. Keach Hagey's book is known only through one outlet's summary of an excerpt, which is not relied on. Records that rest wholly on Wikipedia or on search-result excerpts include his birth, his move to Canada, his degree years, one of the two accounts of the division of labour on AlexNet, the Royal Society fellowship, the conference awards, Mikolov's claim, the honorary degree, the New Yorker's account of a dossier, and the reported value of his OpenAI stake. Every valuation of Safe Superintelligence, the size of Nvidia's investment and the Meta approach come from unnamed sources relayed by the press; the portrait gives none of the valuation figures. The portrait carries three verbatim quotations, each from an opened page that is the original publication: MIT Technology Review's 2023 interview, an email of September 2017 as published by OpenAI (a litigant's publication of a jointly signed email), and the joint Nvidia and Safe Superintelligence press release. Everything else is paraphrased, including the wire service's rendering of his testimony about the memo and the committee's summary of the review, whose wording the text follows closely without quotation marks. His posts on X were read only as embedded or quoted by news sites; his conference talk and podcast are known from reports. Quoted fragments inside the ledger are as printed on opened pages. Where the co-leader of his former team went to work after resigning from OpenAI was not established by this research. Because that is unsettled, the portrait draws no contrast between his reported criticism of OpenAI and Sutskever's silence. The status of Musk's announced appeal, and anything at Safe Superintelligence after July 2026, could not be established. A confirming pass by a reader without the competitive interest, with the deposition and trial record open, is owed.",
  },
};
