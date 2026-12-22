import type { Dossier } from "../../types";
import { JENSEN_HUANG_EVIDENCE, JENSEN_HUANG_SOURCES } from "./jensen-huang.evidence";

export const JENSEN_HUANG: Dossier = {
  slug: "jensen-huang",
  epithet: "The Forge Master",
  tension: "craft versus dependence",
  centralQuestion:
    "What does the maker of the tools owe to those who have come to rely on them — and who can hold him to it?",
  summary:
    "His company built a general-purpose tool years before the use that came to matter was shown, by other people. A portrait of a chief executive, his customers and a licensing government, each of whom came to need the others — and of the evidence that “the Forge Master” describes a product and a brand more than a man. Its last pages record, without interpretation, events that are weeks old and unresolved.",

  opening: {
    heading: "A machine delivered by hand",
    paragraphs: [
      "A disclosure first, because it bears on several pages below. This atlas is researched, drafted and reviewed with models made by Anthropic. Anthropic's chief executive and Jensen Huang have quarrelled in public; Nvidia holds Anthropic's shares; Anthropic's models run on Nvidia's hardware; and Anthropic is a party to the argument about export controls and chip smuggling that this portrait records.[e45][e47][e105] Every sentence here on those subjects was written by one side's product, and no reader without that stake has yet checked it.",
      "In August 2016 Huang delivered in person the first DGX-1, an AI computer his company had built, to a laboratory in San Francisco called OpenAI. Even this small episode comes in two versions: one report calls the machine a donation, while his own later account has him fearing that a non-profit could not afford it.[e21]",
      "Nine years later, in September 2025, Nvidia signed a letter of intent to invest up to a hundred billion dollars in OpenAI. He said afterwards that the figure had never been a commitment; by late 2026 the company had put in about thirty billion.[e49] Some investors and analysts called Nvidia's investments in its own customers circular financing; he rejected the description, and no regulator has made a finding.[e50]",
      "A chief executive delivered his company's machine to a customer; within a decade that company was financing customers who bought from it. Who relies on whom in such an arrangement is not obvious. The title's question — what a maker owes to those who rely on what he makes — may run in more than one direction, and the reliance itself is asserted by critics more than it is recorded.",
    ],
  },

  acts: [
    {
      title: "What he says of the beginning",
      years: "1963–1984",
      paragraphs: [
        "He was reported to have been born in Taipei in February 1963, the second of three sons.[e1] By his own account his parents sent him at nine, with his older brother, to an uncle in Tacoma, Washington, after political unrest, and the boys were then enrolled at Oneida Baptist Institute, a boarding school in Kentucky.[e3] He has said that his chore there was cleaning the dormitory bathrooms and that he was bullied. What the school was is disputed — a reform academy in some profiles, a Baptist mission school by an encyclopedia's account of its founding — and his summary of it to a radio interviewer in 2012 does not match the story of hardship that he and others have built on it: “The ending of the story is I loved the time I was there.”[e4]",
        "He was reported to have finished high school in Oregon at sixteen and to have worked at a Denny's from the age of fifteen.[e5] He took a degree in electrical engineering at Oregon State University in 1984.[e6] The childhood and restaurant stories are recorded because he tells them often, and because the telling has become part of a company's identity: the restaurant where the founders later met now has a commemorative booth.[e104] Nothing later in this portrait relies on them.",
      ],
    },
    {
      title: "Three founders and a failed chip",
      years: "1984–1999",
      paragraphs: [
        "He worked at Advanced Micro Devices as a microprocessor designer and then at LSI Logic, where he worked with two Sun Microsystems engineers, Chris Malachowsky and Curtis Priem, and was reported to have risen to run a business unit; he completed a master's degree at Stanford part-time in 1992.[e7][e8] On the account this research relays, the idea of a graphics-chip company was brought to him by the other two late that year. The three incorporated Nvidia in April 1993, each putting in two hundred dollars, and he became president and chief executive.[e10]",
        "The company's first product, the NV1, sold poorly.[e11] After Sega dropped Nvidia from a console contract, a Sega executive was reported to have arranged a five-million-dollar investment in it. Huang was reported to have laid off more than half the staff — the sources differ on the year and the number — and to have redirected the company to a different kind of chip.[e12] The RIVA 128, released in 1997, was reported to have sold about a million units in four months; by his account the company had about a month of payroll left when the chip was released.[e13] Nvidia went public in January 1999.[e14]",
      ],
    },
    {
      title: "A tool before its use",
      years: "1999–2016",
      paragraphs: [
        "In 2006–07 Nvidia introduced CUDA, a programming platform that let its graphics chips be used for general-purpose computation.[e16] The use that came to matter most was demonstrated by people outside the company. In 2012 three researchers at the University of Toronto won an image-recognition competition with a neural network trained on two consumer Nvidia cards, using CUDA. Nvidia did not commission the work.[e19] The order matters to any claim of foresight: the platform came first, at a cost an encyclopedia puts above a billion dollars; outsiders showed its most valuable use; and by his own account the company committed to deep learning after that.[e16][e19]",
        "The same years hold the ordinary legal record of a listed company: derivative suits naming him and other officers over stock-option grants, reported settled in 2008 without admission of wrongdoing, and a securities class action over failing notebook chips, dismissed and affirmed on appeal.[e17][e18] According to Morris Chang's memoir, as reported, Chang asked him in 2013 to become chief executive of TSMC, the company reported to have manufactured Nvidia's chips since the late 1990s; he declined.[e20][e102]",
      ],
    },
    {
      title: "Regulators and licences",
      years: "2019–2026",
      paragraphs: [
        "Nvidia agreed in 2020 to buy the chip designer Arm for forty billion dollars; the Federal Trade Commission sued to block the purchase, and the companies abandoned it in 2022.[e24][e25][e26] In December 2025 it licensed the technology of the start-up Groq, bought about twenty billion dollars of its assets and hired its founder, a structure analysts criticised as a way round merger review.[e54] The SEC charged Nvidia over its disclosure of crypto-mining revenue, and the company paid $5.5 million without admitting or denying the findings; a parallel investor suit, in which he was a named defendant, reached a 2026 agreement to settle, reported at $290 million, with no admission of liability and court approval pending.[e27][e22] Competition authorities in France and China opened inquiries into the company, and an American subpoena was reported and denied. China's regulator announced a preliminary finding of violation; this research located no penalty or final decision anywhere.[e30][e36][e39]",
        "The sharpest dispute was over who might buy. Huang was reported to have given a million dollars to the president's inaugural fund in January 2025.[e40] That April the government imposed a licence requirement on Nvidia's H20 chip for China, at a cost the company put at about $5.5 billion.[e42] The next month, in Taipei, Huang called the export controls a failure; the same month he said there was no evidence of AI-chip diversion.[e44] His stated reason was that the controls had cost Nvidia about half its share of a market and were speeding the rise of Chinese rivals — a view some administration officials were reported to share.[e107] In August President Trump said Nvidia would pay the government fifteen percent of its H20 revenue from China in exchange for licences, and that Huang had bargained him down from twenty; the account is Trump's, and the company's chief financial officer later said the agreement had not been finalised.[e48] In December the administration said it would permit sales of a more advanced chip to approved Chinese customers, with a quarter of the proceeds going to the government; Chinese authorities then told firms to pause orders, and deliveries were reported largely not to have occurred.[e53] In March 2026 Huang was appointed to the President's Council of Advisors on Science and Technology.[e56] No record here connects the donation, the licences or the appointment.",
        "In Paris in June 2025 he said he disagreed with almost everything the chief executive of Anthropic says, and described him as believing AI so dangerous that only Anthropic should build it. Anthropic said its chief executive had never claimed that; the chief executive later called the description an outrageous lie. Two months before Paris an Nvidia spokesperson had accused Anthropic of telling tall tales about chip smuggling.[e45][e47] Nvidia, the company, was reported to have committed up to ten billion dollars to Anthropic in 2025 and to have bought ten billion dollars of its shares at its 2026 offering.[e105] This atlas is drafted with Anthropic's models; see the disclosure above.",
      ],
    },
    {
      title: "Resignation and reinstatement",
      years: "November–December 2026",
      paragraphs: [
        "What follows is weeks old and unresolved, and nothing interpretive in this portrait is built on it. On 8 November 2026 Nvidia's board was reported to have opened an independent investigation of his conduct, saying it had no reason to believe secrets had been compromised.[e60] On 11 November it accepted his resignation as president, chief executive and director and named an interim chief executive and the company's first board chair.[e61] On 23 November the company announced that the board had voted unanimously to reinstate him. The announcement said the board was satisfied as to his candour — which a commentary reports it had faulted five days earlier — and, on the basis of input from senior levels of the United States government, confident that his return posed no national-security risk.[e61][e64]",
        "In early December he testified under oath before the Senate Banking Committee, after a closed House interview. In a prepared statement he said he had never provided sensitive or confidential information and that he had been insufficiently attuned to Nvidia's place in geopolitics; what he meant to concede by that is not known. He also said he believed systems containing Nvidia chips were being smuggled. Committee chairs criticised the number of answers he did not recall, and some lawmakers said his account differed from the general counsel's.[e65] The national-security question had been raised by a newspaper's report of suspicions held by unnamed American officials. Those are allegations, which he and the company deny in the terms recorded above, and no charge has been brought in respect of them.[e59][e60]",
        "Nvidia was then reported to have disclosed, in filings this research did not see, that his salary had been cut to one dollar, that he would receive no new equity through fiscal 2028 and that he had forfeited about $189 million of unvested awards on resigning. The same filings were reported to list investigations by the SEC, the Justice and Commerce Departments and state authorities into export compliance, sales to one customer and his conduct: all open, none with a finding. Eight shareholder suits are undecided.[e67] A congressional inquiry opened in November has no reported outcome, and whether the board committee's investigation has finished is not known here.[e108][e64] Three people have been indicted in New York over diversion of Nvidia equipment, and he is not one of them.[e59] At the time of writing no court or regulator has made any finding against him, he has been charged with nothing, and nothing has been closed.",
      ],
    },
  ],

  person: [
    "By his own account he keeps no fixed office, and once had the company's logo tattooed on his shoulder to keep a promise to staff.[e103] Fortune reported in 2024 that he had about sixty direct reports and held no one-to-one meetings, giving executives their feedback in front of one another; his stated reason is that information should not sit in silos, and he has said he criticises all the work he is shown.[e37] He has said he prefers not to dismiss people who are struggling: “I'd rather torture you into greatness because I believe in you” — a phrase he called tongue-in-cheek. The same report relays, at second hand, former employees' accounts of very long hours and of shouting in meetings, without saying by whom.[e32] A 2026 newspaper report, which this research could not open, alleged that he routinely berated subordinates in front of others and that Nvidia paid a seven-figure sum in the mid-2000s to settle with a former human-resources executive, without admission of liability; the company denied wrongdoing.[e63]",
    "In 2024 he told students at Stanford that people with very high expectations have low resilience and that resilience matters to success, adding — in what the source prints as part of a longer sentence — “I wish upon you ample doses of pain and suffering.”[e33] A few months earlier he had said that building Nvidia had been far harder than he expected and that, knowing what he now knows, he would not start a company again.[e31] This portrait does not try to reconcile the two remarks.",
    "He and his wife were reported to have given fifty million dollars to Oregon State University.[e28] The New York Times was reported to have described estate-planning structures, among them a foundation funded with Nvidia shares, that it estimated would reduce the family's eventual estate tax by about eight billion dollars. These are lawful devices and no violation was alleged; about two-thirds of the foundation's grants were reported to have gone to donor-advised funds.[e38] A later report, seen here only in syndicated excerpts, said about twenty-six billion dollars of family shares had been moved into companies held by trusts, and that Nvidia had corrected filings that misdescribed their ownership; his spokesperson said he pays all tax legally owed.[e66] Asked in October 2026 about a proposed wealth tax — a different tax — he said he did not mind paying taxes and called being able to pay eight billion dollars over five years a privilege.[e58]",
  ],

  gift: [
    "The capacity the record shows most plainly belongs to a company: persistence with a thing whose most valuable use had not yet been shown, and beginning again after a failure. A first chip sold poorly, and the company was cut down and pointed at another design.[e11][e12] CUDA existed for some five years before the result that showed what it was best for.[e16][e19] These are acts of three founders and of engineers this portrait cannot name. His documented part is the reported decision of 1995 or 1996 and thirty-three years in one post.[e12][e101] The gift is also partly read back from the outcome. Had the 2012 result not come, the same five years would now be recorded as waste.",
    "A second, smaller thing: feedback given in front of everyone is also information that is not hoarded, which is his stated reason for the practice.[e37] Whether those who receive it experience it as openness is a separate question.",
  ],

  cost: [
    "The first cost fell on staff. More than half of them were reported to have lost their jobs in 1995 or 1996.[e12] Those who stayed in later decades worked under a chief executive who by his own description criticises everything he is shown, in a company from which second-hand accounts of very long hours and of shouting have emerged.[e37][e32]",
    "The second is harder to assign. Until November 2026 Nvidia was reported to have had no board chair, no chief compliance officer and no disclosed succession plan; the company had made no visible provision for working without him.[e101] That omission was the board's as much as his. Directors, not one man, decide whether a company has a chair.",
  ],

  shadow: [
    {
      system: "jungian",
      archetypeSlug: "ruler",
      grammar: "unipolar trap — authoritarianism; rigidity; loss of connection with the governed",
      episode:
        "His management practice as he has himself described it: some sixty direct reports and no one-to-one meetings, feedback given to executives in front of one another, criticism of all the work he is shown, and his remark — which he called tongue-in-cheek — that he would rather torture struggling staff into greatness than dismiss them.[e37][e32]",
      evidence: ["e37", "e32", "e33"],
      reading:
        "Pearson's Ruler holds standards for the whole, and the site's entry names rigidity as part of its trap, with rigid enforcement where discernment is needed among the signs. A rule that all work is criticised, and that the criticism is always delivered before an audience, is on his own description a rule without exceptions: one standard applied to every person alike, with no private channel for whoever is on the receiving end. Read through this lens, the practice is the place where a keeper of standards risks the trap's rigidity.",
      limits:
        "This is his description of a method, not evidence of its effect. He gives a reason for it, and has given his own account of where the habit of criticism comes from; this reading sets both aside in favour of a category, and reading open criticism as rigidity is one culture's reading of it. The harshest phrase is his own joke about himself. Sixty people with direct access are arguably more connection with the governed, not less, and nothing in the record shows the trap's other signs — a punished messenger, fear of successors, a declining organisation. The one second-hand report of shouting does not say who shouted. Against all that, a practice described by the person who holds the power is described from the side that does not receive it, and the opened record holds no account from those who do.",
    },
  ],

  counterReading: [
    "The first objection is that the premise is unrecorded. Nothing in the evidence here shows customers who cannot leave; it shows customers who have not. Some records point the other way. By his own figure Nvidia's share of one large market fell by half; Chinese regulators told firms not to buy, and later to pause orders, and deliveries were reported largely not to have occurred.[e44][e48][e53] A supplier that finances its buyers is as plausibly the dependent party.[e49][e50] The company has been touched by inquiries in France and China and by a reported, and denied, American one; none has reached a final decision.[e30][e36][e39] “Owe” supposes a moral relation where the record shows contracts. And this forge is not his: the chips are reported to be manufactured by another company, the right to sell them abroad is licensed by a government that has said it will take a share, and an acquisition was cleared in China subject to conditions.[e102][e48][e53][e23]",
    "The second is that the portrait may have chosen the wrong tension. The best-evidenced story of 2025–26 is of a chief executive and a government: licences, a percentage, a seat on an advisory council. The donation, the dinner and the advisory seat are of a kind with what suppliers in that position do.[e40][e41][e56] “Craft versus dependence” has thin evidence for both of its terms; “a company and its licensing state” has more, and would describe a market's structure and not a man's obligations.",
    "The third is that the epithet flatters a brand. “The Forge Master” is this collection's phrase, not his, but the image of the smith at his forge is close to his own and his company's branding. His own brand is the worker: the dishwasher, the cleaned bathrooms, the tattoo, the company a month from failure. These are stories he and his company tell, and one of them now has a commemorative booth and a tie-in breakfast.[e4][e5][e13][e103][e104] An epithet of manual craft takes that telling at its word. The record after 1993 shows a chief executive. The acts in it are hiring and dismissing, raising money, buying companies and negotiating with governments; the ledger shows no chip design of his after his years as an engineer at AMD and LSI.[e7][e10] The title may describe what the company sells.",
    "The fourth is that the story of foresight is not supported by the record and the story of persistence is selected. The decisive use of the tool was shown by three researchers the company had not commissioned.[e19] The near-failure of the mid-1990s was survived with another company's money.[e12] Founders who are still chief executives after three decades are the ones who did not fail; what looks like character from inside one life may be what the survivors of a category look like.",
    "The fifth is to the image behind the title. A forge suggests arms, and the image lends the weight of weapons to licensed commercial sales, prejudging the argument about export controls that it pretends to illustrate. The administration itself reopened sales to China.[e53] On the other side is his own later statement, under oath, that he believed smuggling was occurring, nineteen months after he had said there was no evidence of it.[e44][e65]",
    "The sixth concerns this page. Its hardest judgement of him, in earlier drafts, was on export controls and diversion — the one subject on which the maker of the models that drafted it has an interest. Those sentences have been cut or attributed, but a reader should weigh whatever remains accordingly.",
  ],

  readings: [
    {
      system: "jungian",
      archetypeSlug: "creator",
      claim:
        "The sequence from the failed NV1 to the RIVA 128, and the years spent on CUDA before its most valuable use was shown, can be read as Pearson's Creator at the level the site calls expression: practised, able to finish and to begin again.",
      evidence: ["e11", "e12", "e13", "e16", "e19"],
      theory: "Pearson, Awakening the Heroes Within (1991); Mark & Pearson, The Hero and the Outlaw (2001).",
      illuminates:
        "How a failed first product and a platform without a proven use belong to one story: the tradition's Creator is known by the return to the bench, not by the first object.",
      cannotEstablish:
        "That any of this is his making. The chips were designed by engineers; his documented hand is in the reported decision of 1995 or 1996. Pearson's Creator is moved by a vision that insists on being made, and nothing in the public record shows such a motive as distinct from a business trying not to close. The idea for the company was brought to him by others.",
      alternative:
        "Survival. A firm with a failed product and a month of payroll changes its product or ends. And CUDA's importance was shown by outsiders; persistence without that result would now be recorded as waste.",
      confidence: "contested",
    },
    {
      system: "heros-journey",
      archetypeSlug: "mentor",
      claim:
        "By his own account the 2016 machine was paid for, not given. With that said first, the hand delivery of a first machine to a young laboratory has the outward form of the Mentor's bestowal of a tool on someone else's undertaking, and the later financing of that laboratory is where the form stops fitting.",
      evidence: ["e21", "e49", "e50"],
      theory: "Campbell, The Hero with a Thousand Faces (1949); Vogler, The Writer's Journey (1992).",
      illuminates:
        "Only where the central question comes from. The site's entry says the Mentor's great work is to become unnecessary; the portrait's question about what is owed to those who rely on a tool borrows its moral shape from that sentence, and the reader should know of the loan.",
      cannotEstablish:
        "Almost everything. A mask is a function in a story about someone else's growth, not a disposition. A sale is not a gift, a vendor is not a mentor, and no business's work is to become unnecessary. The tradition's text speaks of stepping aside, not of a debt. Its trap is over-reliance by the hero, or an inability to let them face their own ordeal, and no record here states that any customer cannot work without Nvidia's products. The reading also casts customers as heroes, which they have not asked to be.",
      alternative:
        "Salesmanship. Placing a first unit with a prominent customer, in person, is marketing, and financing large buyers is how a supplier protects its order book.",
      confidence: "contested",
    },
    {
      system: "jungian",
      archetypeSlug: "ruler",
      claim:
        "From outside the craft family: thirty-three years as president, chief executive and director, with no chair above him and some sixty people reporting to him, can be read through Pearson's Ruler — responsibility for the whole, held at the centre.",
      evidence: ["e101", "e37"],
      theory: "Pearson, Awakening the Heroes Within (1991).",
      illuminates:
        "What the title cannot: that the documented life after 1993 is one of holding an organisation, not of making an object.",
      cannotEstablish:
        "Much that would distinguish him. The description fits most founders who are still chief executives after three decades. Sixty direct reports are a form of delegation as well as of control. Whether the order served those inside it, which is what separates the Ruler's gift from its trap, the record cannot say, and the structure was the board's choice as much as his.",
      alternative:
        "A founder-led company that had performed well and whose directors saw no reason to change what worked.",
      confidence: "speculative",
    },
  ],

  divergence: [
    "The two readings closest to the title pull against each other. Pearson's Creator is fulfilled by the made thing; Vogler's Mentor, as the site records the mask, by becoming unnecessary. Neither was written for the case. Both describe persons in stories, and neither has a figure for a position in a supply chain, where the maker is himself supplied and licensed by others. The portrait's tension sits roughly in the gap between the two, which is one more reason to doubt it.",
    "The Ruler reading was added from outside the craft family because the title selects its own evidence. It is rated speculative because it would fit most founders still in post after thirty years. Even so, a reader who concluded that this is a portrait of a long-serving chief executive with a smith's reputation would not be misreading it.",
    "A KWML reading was drafted and withdrawn. KWML is a theory of masculine initiation, and its Magician's mastery of technology is closer to a shaman's craft than to semiconductor design; the reading rested on a pun. The smith behind the epithet belongs to none of the systems this atlas maps: the title borrows from myth directly, which no reading here can check. One mirror, Prometheus, is filed on this site among the exemplars of an astrological author; he is used here as a figure of myth only. This atlas offers no Enneagram or Myers-Briggs type for Huang, and applies neither astrology nor the chakras.",
    "No reading, shadow episode or mirror draws on the events of November–December 2026. They are unadjudicated and weeks old, and a tradition's vocabulary applied to them would be rumour in costume. The counter-reading cites one sentence of his sworn testimony, on smuggling, because it bears on the export argument; it is used for nothing else.",
  ],

  mirrors: [
    {
      slug: "prometheus",
      similarity:
        "A figure who passes on a transforming capacity and is then drawn into a dispute with the highest authority about who may have it.",
      difference:
        "Prometheus stole and gave. These tools are sold, under licences for which a government has said it will take a percentage, by a company whose chief executive sits on a presidential advisory council.[e48][e53][e56]",
      reveals:
        "That the modern dispute is not defiance but negotiation: the seller and the authority bargain over the terms of distribution, and each needs the other.",
      misleads:
        "The myth makes the giver a benefactor who suffers for humanity. Nothing in the record shows a gift, and the comparison lends nobility to a commercial position. The titan also had foresight in his name; the decisive use of these tools was shown by others.[e19]",
    },
    {
      slug: "willy-wonka",
      similarity:
        "A maker whose factory runs on his own exacting presence, and whose story turns on who will run it after him.",
      difference:
        "Wonka's whole plot is the deliberate search for an heir. Nvidia had disclosed no succession plan in thirty-three years.[e101]",
      reveals:
        "That the question of what a maker owes includes an institution that can outlast him — and that Dahl thought even an eccentric sole proprietor knew it.",
      misleads:
        "It makes a public company with a board and a large workforce into one man's property, and it makes harsh treatment of visitors comic. Wonka answers to nobody; a chief executive answers to directors, regulators and courts, and whether a company has a succession plan is a board's decision as much as his.",
    },
    {
      slug: "jay-gatsby",
      similarity:
        "A self-made origin story told so well that everything later is read through it. The dishwasher, the cleaned bathrooms and the company a month from failure are told often, by him and by his company, and one of them now has a commemorative booth.[e4][e5][e13][e104]",
      difference:
        "Gatsby invented his past and hid it. Nothing in the record suggests these stories are invented; they are told openly, and he has himself complicated the hardest of them by saying he loved the school.[e4] Behind Gatsby's story there was only money. Behind this one there is a company with products.",
      reveals:
        "How an origin story becomes an asset. Once it has a booth and a breakfast it works for the company whether or not the man still needs it — and a portrait titled for humble craft is among its customers.",
      misleads:
        "Badly, if taken whole. The novel supplies a false name, criminal money and a concealed past, and none is in evidence. It is included because the other two mirrors are kind, and a portrait should carry one that is not.",
    },
  ],

  unresolved: [
    "The public record cannot separate craft from dependence in this life. It shows no chip design of his after his years as an engineer, and it shows customers who have not left, not customers who cannot.[e7][e44] The proceedings recorded in the last act are open; this portrait draws nothing from them, and will need revising when they close.[e67]",
    "What can be said is narrower: a company built a general-purpose platform; outsiders showed its most valuable use; the company then became a financier of some of its buyers and a petitioner to its government.[e16][e19][e50][e48] Whether he built that web of reliance, inherited it from a market, or is himself caught in it is not available from outside. The question left for everyone else is plainer: when others have come to rely on what you make, is that the success of the work or the beginning of an obligation?",
  ],

  mirrorQuestions: [
    "Which story about where I started do I keep telling because it is useful to me now?",
    "When I say I criticise someone's work because I believe in them, how do I know that is how it lands — and have I asked?",
    "Of the people I think rely on me, which could leave tomorrow, and why have I preferred not to find out?",
  ],

  adversarial: [
    {
      objection:
        "This atlas is researched, drafted and reviewed with models made by Anthropic. Anthropic's chief executive and the subject have attacked each other's views in public; Anthropic has argued against the chip exports he lobbied for; Nvidia holds Anthropic's shares; and Anthropic's models run on Nvidia's hardware. The draft's hardest judgement of him — on export controls and diversion — was the one its drafter's maker has an interest in, and the disclosure sat near the end of a source note.",
      resolution:
        "The disclosure is now the first paragraph of the portrait and the first sentences of the source note, and is repeated where Anthropic enters the narrative. His stated argument against the controls, and the officials reported to share it, were added as a ledger record and a sentence. The unattributed sentence about a maker's duty was cut. Both sides' words in the 2025 quarrel are given, including the Nvidia spokesperson's earlier remark. The editor and the reviewer were also Anthropic models and cannot certify that the result is even.",
      unresolved: true,
    },
    {
      objection:
        "The last act is weeks old and wholly unadjudicated, and the draft did not keep to its own rule about it. The prose named no one, but the ledger and its source titles and links carried wording that asserted what the prose declined to say, about him and about a third party. The draft also said no archetypal reading was drawn from the matter while a shadow, two readings, two mirrors and a cost paragraph cited the resignation, the reinstatement and the testimony.",
      resolution:
        "The act was cut to three paragraphs of governance fact: what the company announced, that he testified under oath, and which proceedings are open, each with its status. No third party is described in it. The officials' suspicions are given as allegations with the denials. A sentence reporting what unseen filings said about the reason for the resignation was cut because it could not be pinned to an opened page. In the ledger the record of the newspaper report was reworded, fourteen source citations were replaced with neutral descriptions and their links withheld, and two sources whose titles could not be neutralised were removed. Every shadow, reading, mirror, gift and cost sentence and question now rests on the record before November 2026; the one mirror that could not be rebuilt on it was replaced.",
    },
    {
      objection:
        "The draft called two statements about chip diversion “his own change of testimony”. The first was a remark to reporters in May 2025; only the second, nineteen months later and after indictments of other people, was under oath. The draft also tied his lobbying for licensed sales to other people's smuggling, placed a 2025 donation beside a 2026 appointment, and read one line of a prepared statement as a confession of the portrait's thesis.",
      resolution:
        "Corrected. The two statements are given with their dates and settings. The portrait now says that three other people have been indicted and that he is not among them, that the licensed deliveries he argued for were reported largely not to have occurred, and that no record connects the donation, the licences and the appointment. The cost paragraph built on diversion was removed altogether. What he meant by saying he had been insufficiently attuned is recorded as unknown.",
    },
    {
      objection:
        "The Mentor reading makes a vendor into a giver of gifts in order to fault him for not stepping aside. By his own account the 2016 machine was paid for. No business's great work is to become unnecessary, and the tradition's text speaks of a function in someone else's story, not of a debt. The central question was derived from this reading.",
      resolution:
        "The Mentor shadow was cut. The reading is kept as contested, states the sale first, and now says that its only use is to show where the central question was borrowed from. The central question no longer says customers cannot work without his products, which no record shows. The objection that the question still takes its moral shape from a mask that does not fit a supplier is not answered.",
      unresolved: true,
    },
    {
      objection:
        "The epithet is the subject's own brand in mythic dress. The record after 1993 shows a chief executive: hiring, dismissing, financing, acquiring, negotiating with governments. The portrait itself says the title describes a product more than a man. The draft's title, “The Smith”, also duplicated another figure's in the same collection, and a mythic smith brings stories the portrait has no business alluding to.",
      resolution:
        "The epithet was changed to the collection's assigned one, “The Forge Master”, which removes the duplication and nothing else. References to a forge-god and to arming every side were removed and the craft vocabulary in the atlas's own voice was cut back. The counter-reading now says that the image is close to his and his company's branding. A reader who thinks a portrait should not keep a title it has argued against is right.",
      unresolved: true,
    },
    {
      objection:
        "Two of the draft's three shadow episodes were, on its own account, not his acts: a company's investments and a board's governance structure. A shadow belongs to a person. The third took a trap about never finishing and applied a third of it to a man whose company ships every year, partly on an allegation in an article the research could not open. A fourth reading, from KWML, admitted it was a pun.",
      resolution:
        "All three shadow episodes and the KWML reading were cut. One shadow episode was written in their place, on his management practice as he has himself described it, read through the Ruler's trap and resting on his own statements only. The Ruler reading was lowered to speculative and no longer cites anything after October 2026. The new episode is still a reading of a method from its author's description, with no account from those on the receiving end; its limits say so.",
      unresolved: true,
    },
    {
      objection:
        "The portrait's tension is craft versus dependence, and the ledger has evidence for neither: no craft of his after the 1980s, and no record that any customer cannot leave. Some records point the other way — his own figure for a market share halved, customers who stopped buying when told to, a supplier that finances its buyers. The better-evidenced story of 2025–26 is of a chief executive and a government.",
      resolution:
        "The counter-reading now leads with this and gives the alternative tension a paragraph of its own; the opening says the reliance is asserted by critics more than it is recorded; the closing section says the record shows customers who have not left, not customers who cannot. The organising tension was kept by editorial decision.",
      unresolved: true,
    },
    {
      objection:
        "The research could open neither biography, no filing, no court record and none of the newspaper investigations it relies on for the workplace and tax material. One encyclopedia article it used for the 2026 events had been flagged by its own editors as possibly machine-written. Several records about a living man's conduct were marked established on the strength of one news report of a filing nobody here read.",
      resolution:
        "The flagged article was removed as a source and what rested on it alone was cut: a reported meeting before the December 2025 licence decision, a 2026 trip, and a spokesman's remark. Records resting on unseen filings were downgraded to reported and the prose says so. The birth record was downgraded likewise. The portrait remains provisional, and its last act should be expected to be wrong in some particular within months.",
      unresolved: true,
    },
  ],

  evidence: JENSEN_HUANG_EVIDENCE,
  sources: JENSEN_HUANG_SOURCES,
  verifiedOn: "2026-12-22",
  verification: {
    level: "search-corroborated",
    note: "A disclosure first. This portrait was researched, drafted, reviewed and edited with models made by Anthropic. Anthropic's chief executive and the subject have attacked each other's views in public; Anthropic has argued against the chip exports he lobbied for; Nvidia has invested in Anthropic and holds its shares; and Anthropic's models run on Nvidia's hardware. Each sentence here about export controls, smuggling or AI risk was written by a party's product, and a reader without that stake has not yet checked it. On the sources: stage-1 research opened and read sixty-one of its seventy-seven sources — four Nvidia press releases and the company's official biography, NPR, Fortune, TechCrunch, one TIME article and encyclopedia articles used as finding aids. It could not open either biography (Kim 2024; Witt 2025), the New York Times, Wall Street Journal, Reuters, Bloomberg and New Yorker articles, any SEC filing or any court record; those are cited only as relayed by an opened page or by search excerpts, and the records that rest on them say so. Childhood and early-career detail therefore reaches this portrait through an encyclopedia's citations of unopened books. One reference article used for orientation on the events of late 2026 had been flagged by its own editors as possibly machine-written; it has been removed from the ledger, and nothing here rests on it. The three verbatim quotations are from pages that were opened. The events of November–December 2026 were checked only against the company's two press releases of that period and contemporaneous NPR, Fortune and TechCrunch reports; the filings of 9 December were not seen, every inquiry and suit is open, and that section should be expected to date quickly. Fourteen sources are cited by a neutral description, without a link, because their headlines or addresses characterise the subject or a third party in terms this portrait does not adopt. A confirming pass with the unopened sources is still owed.",
  },
};
