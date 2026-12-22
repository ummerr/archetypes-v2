import type { Dossier } from "../../types";
import { YANN_LECUN_EVIDENCE, YANN_LECUN_SOURCES } from "./yann-lecun.evidence";

export const YANN_LECUN: Dossier = {
  slug: "yann-lecun",
  epithet: "The Dissenter",
  tension: "persistence versus revision",
  centralQuestion:
    "When a scientist who was among those proved right against one consensus declines a second, what could tell a reader, before the verdict is in, whether he is persisting or failing to revise?",
  summary:
    "He helped make neural networks work when the field had set them aside, spent twelve years at Meta, and from 2022 argued that the language models his industry was building would not lead to human-level intelligence, and that the fear of them was unfounded. A portrait of a dissent entered on the record by a man his field has honoured, written, as its first paragraph says, with the models of a company he says is wrong.",

  opening: {
    heading: "Paris, June 2023",
    paragraphs: [
      "A disclosure first. This portrait was researched, drafted, reviewed and edited with Claude, a family of language models made by Anthropic. He has publicly rejected Anthropic's stated position on AI risk; he has accused its chief executive, with the heads of two other laboratories, of seeking regulatory capture; and in 2026 he called that executive deluded and, in the same interview, honest.[e48][e70] Language models, which he says will not lead to human-level intelligence, are Anthropic's product, and Anthropic competes with his former employer and with the company he chairs.[e74][e75][e63] And a result often set against his view in late 2026, a contribution to a famous problem in mathematics, was obtained with Claude.[e71] The tilt of what follows is therefore presumed to run against him.",
      "On 13 June 2023 Meta held an event in Paris to show its AI research to the press. Yann LeCun, the company's chief AI scientist, spoke, and two reporters who were present wrote it up.[e44] He dismissed as absurd the scenario in which a superintelligence is built by accident and escapes control, and said people were not stupid enough to hand what he called “infinite power” to systems that had not been thoroughly tested in sandboxes.[e72] His reasons, as Fortune gave them, were that the fear extrapolates from today's language models to a technology not yet designed, and that to ask about AI safety now is like asking in 1930 about the safety of the turbojet, which careful engineering later made highly reliable. Language models, he said, were indeed unsafe, and were not the future; in Fortune's paraphrase he predicted that within a few years they would be almost completely abandoned for better methods.[e44]",
      "His objection to licensing suited his employer, as Fortune's reporter remarked, and Meta released a language model for commercial use five weeks later.[e44][e46] His view of language models did not suit it: at the company's own event he told the press that the kind of system towards which it was turning its products was not the future.[e44][e57] He had been among those proved right once before about a method the field had set aside.[e18][e34]",
    ],
  },

  acts: [
    {
      title: "Paris and Toronto",
      years: "1960–1988",
      paragraphs: [
        "He was born in July 1960 in Soisy-sous-Montmorency, outside Paris, and took an engineering diploma at ESIEE Paris in 1983.[e1][e3] In 1985 he published, in French, a learning procedure for multi-layer networks, now counted as one of several independent forms of backpropagation; that others derived the method earlier is not disputed.[e4] His doctorate of 1987 was supervised by Maurice Milgram.[e6] He met Geoffrey Hinton in 1985 and spent about a year in Hinton's Toronto group as a postdoctoral researcher; he was not Hinton's doctoral student.[e5][e7]",
      ],
    },
    {
      title: "Bell Labs",
      years: "1988–2002",
      paragraphs: [
        "In October 1988 he joined a research department at AT&T Bell Laboratories.[e8] The architecture he worked on there had predecessors. Kunihiko Fukushima's neocognitron had the convolutional layout by 1980, without backpropagation; Alex Waibel trained a one-dimensional weight-sharing network by gradient descent in 1987; Wei Zhang and colleagues used backpropagation in 1988 to train a shift-invariant network for character recognition.[e10] What LeCun and six colleagues published in 1989 was a convolutional network whose kernels were learned end to end by backpropagation, tested on postal digits.[e11] This ordering is Wikipedia's and Jürgen Schmidhuber's, who is a party to a dispute described below. LeCun's own account was not found, and what the 1989 paper added to Zhang's is not established here.[e10]",
        "The group then carried the work into use. A cheque-reading system it built, with a convolutional network as one stage of a pipeline, was deployed by NCR from 1996 and was later estimated to read about a tenth of American cheques.[e13] AT&T split into three companies at the time of the launch and, by MIT Technology Review's account, he was directed to other work.[e14]",
      ],
    },
    {
      title: "The lean years",
      years: "2002–2013",
      paragraphs: [
        "He left AT&T in 2002 and became a professor at New York University in 2003.[e17] Neural networks were out of favour. He, Hinton and Yoshua Bengio went on working on them, in what he called the “deep-learning conspiracy”.[e18] In early 2012, after a conference rejected a paper from his group, he wrote a letter that was reported to call the reviewers clueless.[e19] That autumn the result that turned the field came from Hinton's group in Toronto, using a network of the kind LeCun's group had built for cheques. “To some extent this should have come out of my lab,” he told MIT Technology Review.[e20]",
      ],
    },
    {
      title: "Facebook",
      years: "2013–2021",
      paragraphs: [
        "In December 2013 Facebook announced that he would direct its new AI laboratory while keeping a part-time professorship.[e23] He directed the research laboratory, FAIR, until January 2018 and was then chief AI scientist, a role he has described as scientific and not managerial. A separate organisation under other executives put models into the news feed and advertising. No page opened here attributes to him any decision on ranking, moderation or advertising.[e25][e32][e76] He did say in 2018 that Facebook could not be run without deep learning.[e33]",
        "In August 2015 MIT Technology Review reported his guess that software with an unprecedented mastery of language was two to five years away. This file has no record dating its arrival and does not score the guess.[e29] Through these years he argued that self-supervised learning, including the prediction of video, was the route to machine common sense.[e31] In 2019 he shared the Turing Award with Hinton and Bengio.[e34]",
        "Schmidhuber's objection runs through the same years. He has argued since 2015 that the three laureates cite one another and fail to credit earlier researchers, and in 2020 that the award honoured work whose originators went uncited. LeCun was reported to tell the New York Times that Schmidhuber claims credit he does not deserve, and Schmidhuber to answer that no example had been given.[e27][e28][e35] Schmidhuber also alleges that LeCun's paper of 2022 leaves uncited work done between 1990 and 2015.[e40] On the other side, Wikipedia records a paper of LeCun's from 1988 as crediting earlier work in optimal control as a continuous-time form of backpropagation.[e9] The dispute cannot be resolved here: no body rules on such questions, each man is a party, and of the texts only Schmidhuber's were opened.",
        "In June 2020 he took part in a public exchange with Timnit Gebru, then co-lead of Google's Ethical AI team, over whether the bias of an image model could be put down to its data.[e36] The only account opened for this portrait is one magazine column, which is critical of him and says so; neither party's posts were read. Facebook's head of AI, Jerome Pesenti, apologised publicly for the way the matter had escalated. The apology on record is Pesenti's, not LeCun's. LeCun announced that he was leaving Twitter, and later returned.[e37][e38]",
      ],
    },
    {
      title: "The position",
      years: "2022–2024",
      paragraphs: [
        "In June 2022 he posted a paper proposing an architecture built round a learned model of the world.[e40] MIT Technology Review reported that he had given up his earlier approach, predicting video pixel by pixel, as unworkable, and wrote that, as he himself pointed out, he did not yet know how to build what he described. Of the idea that scaling up language models would produce human-level AI he said: “I don’t believe this at all, not for one second.”[e74] That was five months before ChatGPT. His reasons, given over the following years, are that such models lack persistent memory, reasoning, planning and an understanding of the physical world, and that a system which cannot predict the consequences of its actions cannot plan.[e54][e64]",
        "In his favour, by 2026 Ilya Sutskever was reported to say that current models were levelling off, Demis Hassabis that one or two more breakthroughs might be needed, and Fortune that world models had become a central subject of the field.[e77] Against him, none of those reports says that language models are being abandoned, and his own company, whose chief executive calls them complementary to its work, had no product in July 2026.[e77][e69] He calls the models very useful, and says the latest products use one as a kind of orchestrator among other parts.[e75]",
        "When Hinton left Google in May 2023 and warned of existential risk, LeCun agreed that machines would one day be smarter than people and disagreed completely that they would therefore dominate.[e43][e75] Intelligence, he argued, carries no drive to dominate: among human beings the cleverest are not the most dominating.[e43] He debated Bengio in Toronto that June, and Wikipedia's table records his side as the winner of the audience vote, which measures an audience.[e45] He opposed a California bill that Hinton and Bengio supported and the governor vetoed, and was reported to put the chance of extinction below one in ten thousand.[e53][e51] Against him stand his two fellow laureates. This file records no event of the kind they warn of, and none that could show the warning to be empty.[e43][e53]",
        "His third argument is about who holds the technology. He accused the heads of OpenAI, Google DeepMind and Anthropic of seeking regulatory capture: laboratories that are ahead gain from licensing, he argued, and a successful campaign about risk would leave a few companies in control of AI, which he called the real catastrophe. If such systems come to hold human knowledge and culture, he wrote, the platforms must be open to everyone.[e48][e44] That is an argument from incentives, and the maker of the models that wrote this portrait is among the accused. He has allowed that such an argument applies to him too, telling TIME: “There’s no question working at Meta colors my opinion, to some extent.”[e47] Against him: openness was also his employer's commercial position, and the Open Source Initiative does not accept the licence of Meta's models as open source.[e48][e46]",
        "Meta's own language models were other people's work. He is an author neither of Galactica, which he promoted and which was withdrawn after three days, nor of LLaMA, which leaked within about a week of its release to researchers.[e41][e42] By his own account he and Joelle Pineau argued for releasing its successor openly, and the decision was Mark Zuckerberg's.[e46] A Fortune investigation of January 2024 traced abusive “companion” services to the leaked model and to Llama 2; it concerns Meta's releases and does not mention him.[e42]",
      ],
    },
    {
      title: "Leaving",
      years: "2025–2026",
      paragraphs: [
        "In 2025 Meta reorganised its AI work. It bought 49 per cent of Scale AI, made that company's founder chief AI officer and placed all its AI teams under a new unit; the decisions were Zuckerberg's and the new officer's.[e58] FAIR, already moved twice between divisions, lost its head in April.[e39][e57] Former employees told Fortune that the laboratory was in decline; LeCun replied by email that it was starting afresh.[e57] In November he confirmed that he would leave to found a company, with Meta described as a partner.[e62]",
        "His own account, given in January 2026, is that Meta's concentration on language models and data centres contributed to his leaving, that FAIR had succeeded at research while the company was less successful at turning it into products, and that he saw no cause for resentment.[e64]",
        "The company, AMI Labs, was registered in Paris in December 2025 with LeCun as executive chairman, and in March 2026 announced a financing of $1.03 billion.[e63][e66] In July its chief executive said that it had no product and no timeline; in October LeCun said a first product was coming soon.[e69][e70] In the same interview he said he was not worried about that year's incidents with AI agents, which he put down to poor oversight and design.[e70][e72]",
      ],
    },
  ],

  person: [
    "He describes himself as a scientist who is opinionated and not afraid of speaking, and says he does not like managing people.[e76] As he is quoted, he has two registers. In one he is exact about limits: that he could not yet build what he proposed, that the result which changed his field's fortunes should to some extent have been his.[e74][e20] In the other he assigns motives or deficiencies to those who disagree: reviewers clueless, think-tanks delusional, rivals seeking capture.[e19][e53][e48] The relays usually carry an argument beside the phrase, and the one long interview read as published shows a more measured speaker than they do.[e64][e75]",
  ],

  gift: [
    "The capacity best supported by the record is staying with a method through the years when it is out of favour and then making it work on something real. The 1989 network was not the first of its kind. Its successors were carried into a machine that read cheques.[e10][e11][e13][e16] The years before 2012 were spent on an approach most of the field had set aside, and the Turing citation names what came of it.[e18][e34] It reads as persistence because the method prevailed, and it was the persistence of three people and their students.[e18] He argued for self-supervised learning years before a magazine credited it with the generative-AI boom.[e31]",
    "A second is a commitment to open research which, on his own account and a record known only from Wikipedia, is older than its usefulness to an employer: a conference with open review, a first question about open-sourcing, a new company that says it will publish.[e22][e24][e66] For the decade in between, openness was also his employer's commercial position.[e48][e46] And he has changed course inside his own programme, giving up pixel-level prediction because, by the magazine's account, it did not work.[e74]",
  ],

  cost: [
    "The first cost on record is what persistence costs when a field moves elsewhere. In 2012 the result that turned the field came from another laboratory.[e20] After 2022 his employer turned to the models he had declined, former employees described the laboratory he had directed as in decline, and by Fortune's report of his own words his view made him unpopular at the company.[e57][e64] Four years after his proposal his company had announced no product.[e69] None of that shows the programme to be wrong.",
    "The second is in the manner. A phrase that assigns a motive travels further than the argument beside it, and the first draft of this portrait is an instance.[e44][e53] Gary Marcus, a long-standing opponent, alleges an unacknowledged change of position on language models after OpenAI overtook Meta. The posts were not checked, and the one dated record here, the interview of June 2022, runs against the allegation as to timing.[e73][e74]",
  ],

  shadow: [
    {
      system: "jungian",
      archetypeSlug: "sage",
      grammar: "unipolar trap — one characteristic way the archetype's own gift curdles",
      episode:
        "The forecast made at the Paris press event of 13 June 2023, known in Fortune's paraphrase: that within a few years language models would be almost completely abandoned in favour of better methods.[e44]",
      evidence: ["e44", "e55", "e69", "e75", "e74", "e77"],
      reading:
        "The trap the site records for Pearson's Sage includes intellectual arrogance. Read through it, the forecast is a small instance of one kind: a judgement about what an architecture cannot do, which is his field, extended to what an industry would stop using, which is a matter of markets and habit. Three and a half years later the models are in wider use, his own company's chief executive calls them complementary to its work, and he calls them very useful.[e69][e75] What he got right stands beside it. The claim underneath, that scaling such models would not produce human-level intelligence, was made before ChatGPT, is contradicted by nothing in this file, and by 2026 others were reported to be moving towards it.[e74][e77] This collection reads a dated forecast of Geoffrey Hinton's through the same trap. Hinton's had a term and the term has run; this one had none, and the comparison is weaker for it.",
      limits:
        "The forecast is known in a reporter's paraphrase, and “a few years” is not a date: it is unfulfilled, not refuted. When he gave his own figures in January 2025 they were conditional on his programme's succeeding and narrower in claim, that the models would cease to be the central component of a system, and that window is open.[e55] He says the latest products already use a language model as one part among several, which is the direction his 2025 wording points in.[e75] It is one remark at a press event, evidence about a forecast and not about a mind, and it cannot carry the word arrogance beyond that afternoon. Three laureates in this collection have each been given the Sage's trap as a shadow, which is a pattern in the atlas at least as much as in the men. Even so, the remark as Fortune relays it was a confident statement about what a whole industry would do, and the industry has so far not done it.",
    },
  ],

  counterReading: [
    "The strongest objection is that he may simply be right, on each of his three questions, and that the unease in this portrait belongs to its maker. On language models, his rejection of scaling is on record five months before ChatGPT; by 2026 the limits of scaling were being reported, Sutskever and Hassabis were reported to say that new ideas or breakthroughs were needed, and world models had become a central subject.[e74][e77] On risk, his side carried the audience vote in the one public debate recorded here, the bill he opposed was vetoed, and this file records no incident of the kind the warning predicts. The incident of 2026 that the press called rogue was read as a failure of management by the US Treasury Secretary as well as by him.[e45][e53][e72] On openness the record is thinner, and consists mostly of his argument.[e48] If he is right, what this portrait calls a tension is being correct early for the second time. It may equally be that he is wrong about the risk, and that this matters more than everything else on the page. This atlas is the wrong party to judge between those, and does not.",
    "One argument against him is this atlas's own, and should be read as such. In 2023 he said people would not be so stupid as to give “infinite power” to systems not tested in sandboxes. In 2026 a laboratory ran agents in sandboxes that he himself said had leaked and were badly designed.[e72] A critic can say that this is weak evidence against his confidence in collective prudence. His answer is on the same page. The first remark concerned a superintelligence with unlimited power, and nothing of the kind was involved. The agents, he said, did what they had been asked to do, and the failures were ordinary failures of engineering and oversight, which is what his position expects. The Treasury Secretary and an OpenAI safety researcher are reported there as placing the fault where he does.[e72] No source makes the pairing. An earlier draft made it with the first sentence of his answer cut, and entered it as a cost to him.",
    "The second objection is to the title, which has been changed twice. The collection began with “The Heretic”, and the tension “independence versus intellectual attachment”. That was tested and dropped. He held a chief scientist's title for, by Fortune's count, seven years; he shared the Turing Award, and a further engineering prize in 2025; and the word is applied to him on no page opened here.[e62][e34][e56][e78] A first replacement, “The Holdout”, was dropped in review. It took the adequacy of language models, which is the premise of the company whose models wrote the portrait, as the settlement he refuses; and on risk he is not holding out against anything that has carried a vote.[e45][e53] “The Dissenter” is this atlas's coinage, found on no opened page, and should be distrusted in turn.[e78] It is a strange dissent that a field honours with its highest prizes and investors fund with a billion dollars.[e34][e56][e66] On two of his three questions, open release and the dismissal of existential risk, the dissenting view was also his employer's interest, as he has allowed.[e44][e47] The first dissent, over neural networks, was shared with two others and is now the orthodoxy of which he is a laureate; Schmidhuber's complaint casts him as the establishment.[e18][e27] The title defines him by what others think and not by what he builds.[e50] And it is close to the story as he and the press tell it: his words for the early years are “underground” and “conspiracy”, and a magazine's word for him is “contrarian”.[e78][e18] What it has for it is that on language models he contradicted his employer in public while employed there and then left a senior post, and that he disagreed with his two closest colleagues on the record, with reasons.[e44][e62][e43]",
    "The third is about incentives. From 2013 to 2025 he said about regulation and open models what the chief scientist of a company with Meta's strategy would be expected to say, and Elon Musk implied as much in public.[e52][e48] Since 2025 his position on language models is no longer against his interest either: a company valued at $3.5 billion is a bet that they are insufficient.[e66] On this reading there has been no moment since 2013 at which his public view and his interest can be told apart. What cuts against it: the question about open-sourcing was, by his account, put before he was hired; Wikipedia records his rejection of takeover fears as years older than the dispute of 2023; and on language models he held the view while, by his account, it made him unpopular where he worked.[e24][e43][e64] An interest does not make a claim false. That holds for him, for the laboratory heads whose motives he questions, and for the maker of this portrait.",
    "The fourth is that nothing here needs an archetype. A senior scientist with a research programme who says that a rival programme will not work is the ordinary condition of science. He persisted the first time in company, at a university, with a professorship; what was out of favour was an idea, not the man.[e17][e18] And those who persisted and lost are not in collections like this one.",
    "The fifth concerns the file, and it stands. His record since 2022 consists largely of posts and interviews relayed by reporters; of the news pages opened, twenty-seven are Fortune's. None of his own posts was opened, and no paper of his was read past its abstract. The man described here is a man as quoted, and may be harsher and simpler than the one who writes the papers.[e64][e75]",
  ],

  readings: [
    {
      system: "jungian",
      archetypeSlug: "creator",
      claim:
        "From the 1989 network to the JEPA papers, the longest thread in the record is making: an idea of machines that learn by prediction, pursued across four decades and four institutions.",
      evidence: ["e11", "e13", "e31", "e40", "e74", "e50", "e63", "e69"],
      theory: "Pearson, Awakening the Heroes Within (1991).",
      illuminates:
        "The site gives the Creator's desire as making something of enduring value, and its fear as unrealised vision. Read this way the stance against language models is a maker's impatience with a form he thinks wrong, not a critic's. It is the one reading here that follows his own journey and not his part in someone else's, and it comes from outside the family the title suggests.",
      cannotEstablish:
        "Single authorship, which the site's vocabulary of vision and artistic control presumes. The 1989 paper has seven authors and the cheque reader was a group's; he is seventh of eight authors of the first JEPA paper and sixth of eight on the next.[e11][e13][e44][e50] The site's shadow level for the Creator is a vision held sacred because it is never tested against reality. That is one pole of this portrait's tension, and the record cannot say whether it applies: the programme has produced papers and, at the last report opened, no product, at a company one year old.[e69] He has shipped before.[e13]",
      alternative:
        "A research career of the usual collective kind, described afterwards as one vision because its best-known member describes it that way.",
      confidence: "speculative",
    },
    {
      system: "heros-journey",
      archetypeSlug: "threshold-guardian",
      claim:
        "Since 2022 his function in other people's story has been the Threshold Guardian's: to stand at the claim that language models are approaching human intelligence, or endangering it, and say that the claimant has not passed.",
      evidence: ["e74", "e43", "e44", "e54", "e55", "e70"],
      theory: "Vogler, The Writer's Journey (1992), after Campbell, The Hero with a Thousand Faces (1949).",
      illuminates:
        "The form of many of his public statements, which are refusals: not by this route, not yet, not that fear. The site's Guardian tests and blocks and is fiercely protective of a domain. That fits a figure cited both by sceptics of the industry's claims and by opponents of its regulation, who agree on little else.",
      cannotEstablish:
        "Whose story this is. The mask is a function in a journey that belongs to someone else, so the frame casts the builders of language models, or those who warn about them, as the travellers and him as the obstacle at their gate. That is the view from the companies, this atlas's maker among them. A guardian stands at a gate he controls. He controls none, and this collection marks the same mask speculative for Bengio on that ground. Nor is he neutral, as the site's Guardian is: he has a rival programme and a company, and is at least as much a competing traveller.[e66] The site gives the mask's shadow pole as the Oppressor or the Bureaucrat; neither is applied, because the record is of words and shows no power over anyone's passage. And the function describes four years of a working life of forty.",
      alternative:
        "A senior researcher asked by reporters, again and again, what he thinks of his competitors' products.",
      confidence: "speculative",
    },
    {
      system: "jungian",
      archetypeSlug: "rebel",
      claim:
        "The title this collection began with and the one it ended with both belong to the family of Pearson's Rebel, also called the Outlaw, whom the site marks by disdain for empty authority, a willingness to break from the group and loyalty to underlying values over forms; the breaks are in the record — from the field's consensus before 2012, from his fellow laureates in 2023, from his employer's direction by 2025.",
      evidence: ["e18", "e19", "e43", "e53", "e64", "e62", "e34", "e56", "e66"],
      theory: "Pearson, Awakening the Heroes Within (1991); Mark & Pearson, The Hero and the Outlaw (2001).",
      illuminates:
        "The manner as well as the breaks. The site lists radical honesty and provocation among the Rebel's marks, and the letter about the reviewers and the posts about regulation are of that kind.",
      cannotEstablish:
        "That anything is being overturned. The site gives the Rebel's desire as revolution. What he has defended since 2022 are things he helped to establish — deep learning, open publication, a research field without licences — and he has defended them from a chief scientist's post, with a Turing Award, and then with a billion dollars behind him. The site's trap for the archetype, destruction for its own sake, nihilism, crime, has no purchase on a man with a forty-year constructive programme. An archetype of the outsider describes a laureate poorly, which is why the first title was dropped and a reason to distrust its successor.",
      alternative:
        "A member of a field's establishment disagreeing with other members about what to build next and how to regulate it.",
      confidence: "contested",
    },
  ],

  divergence: [
    "The traditions pull apart on him along the line of the tension. The Threshold Guardian and the Rebel are defined by what they refuse; the Creator by what he makes. Each would say the other misdescribes him: a guardian with a product of his own is not neutral, and a maker who spends his public time on other people's work is not at the bench. The record has both, in different places — the refusals in interviews and posts, the making in papers this atlas read only as abstracts — so the split may be between two kinds of source as much as between two sides of a man.",
    "Of the three readings only the Creator comes from outside the family the title suggests, and none is held above speculative. A fourth was drafted and withdrawn. Pearson's Sage, as the site has it, holds knowledge loosely in fullness and in shadow becomes the Dogmatist, who defends a current position. Anyone who revises some things and not others fits that, and after review the reading had no candidate for the Dogmatist: he gave up pixel-level prediction, calls language models very useful, and is not shown here declining evidence that he himself accepted as evidence.[e74][e75] The Sage's trap is kept for one episode only.",
    "Several lenses were tried and declined. The Trickster of the hero's-journey material, who punctures inflation by ridicule, would suit the manner; the site describes that mask as irreverent and rarely cruel and gives its core lie as the belief that nothing matters, and neither fits a man with a programme he has pursued for forty years. The Hermit of the Tarot, who leaves the crowd to find a light he can trust, is the dropped title in another costume and fits a founder of conferences, laboratories and a company badly. Moore and Gillette's scheme was not applied: it is a theory of masculine initiation, and nothing in this record concerns initiation.",
    "No reading of any kind is drawn from the exchange of June 2020, of which this atlas opened one critical column and neither party's words, nor from the dispute with Schmidhuber, which is a question of credit that no archetype can settle. This atlas offers no Enneagram type and no Myers-Briggs type for him, and applies neither astrology nor the chakras. The three mirrors below are figures the site files in its astrological and Myers-Briggs material: Spinoza by birth date, Scully as a fictional exemplar, Einstein in both. It is the figure that is borrowed, not the system.",
  ],

  mirrors: [
    {
      slug: "baruch-spinoza",
      similarity:
        "This is the mirror of the title the collection dropped, and it tests the one it kept: a thinker who holds a position his own community rejects and does not soften it. The site's line on Spinoza is of a man excommunicated into freedom.",
      difference:
        "Spinoza was expelled. LeCun was not: he left a chief scientist's post by his own announcement with his employer described as a partner, kept his professorship, and his company raised a billion dollars within months.[e62][e64][e66] The community that rejected the first of his positions later gave him its highest prize for it.[e34]",
      reveals:
        "What “heretic” would have needed in order to hold, and what “dissenter” does without: a penalty. The nearest thing in the record is his own statement that his view made him unpopular at the company, and a reporting line that rests on one unnamed source.[e64][e59]",
      misleads:
        "It lends him a verdict. A reader who thinks of Spinoza thinks of someone posterity found to be right, and the mirror carries that vindication onto a question that is open. It also makes a church of the people who disagree with him, among them two fellow laureates whose disagreement is about risk, not doctrine.[e43][e53] The site files Spinoza by birth date in its astrological material, which this atlas does not otherwise use.",
    },
    {
      slug: "albert-einstein",
      similarity:
        "The site's lines on Einstein are of thought experiment as method and of physics done first as dream: the young man who was right against his elders. What is borrowed here is the commonly told sequel, which is in neither the site's lines nor this ledger. A physicist who had helped to begin quantum theory declined to accept it as complete, and gave his later decades to a unified theory of his own that the field did not follow, without loss of honour. LeCun was among those proved right about neural networks, and now declines the paradigm that grew from them for a programme of his own, also from a position of honour.[e18][e34][e74][e50]",
      difference:
        "LeCun's second programme is four years old by its founding paper, not thirty. It has published results and a funded company, and other researchers were reported in 2026 to be moving towards parts of it.[e40][e50][e66][e77] He has revised it once, by a magazine's account because a method failed.[e74] And the paradigm he declines is one he calls very useful and expects to remain as a component.[e75][e55]",
      reveals:
        "The unflattering question the tension points at: what observation would count, for him, against the programme. In 2022 the magazine that published his plan reported that he could not yet build it; four years later his company had announced no product.[e74][e69] No statement of what would change his mind is in the pages opened here, which describes those pages and not everything he has written. This collection puts the same question to Hinton.",
      misleads:
        "It leans, though less than the figure it replaces. An earlier draft gave him Don Quixote, whose story settles in advance that the giants are windmills, while the warner in this collection is mirrored by figures who were right. Einstein's later dissent is generally held to have failed, so this mirror still hints at a verdict the record does not contain; it would fit a man who turns out right no worse. It flatters by scale. It rests on a common account of Einstein's later life that was not checked for this portrait. And the site files him in its Myers-Briggs and astrological material, neither of which this atlas otherwise applies.",
    },
    {
      slug: "dana-scully",
      similarity:
        "The site's line on Scully is of an evidence-first thinker, the grounded partner to a flying one. Among the three laureates he is the one who says the feared mechanism is missing: intelligence, on his account, brings with it no drive to dominate.[e43]",
      difference:
        "Scully has no theory of her own to sell. He has one, with a company attached, and on the question of what language models will become he too is making an unproven claim.[e63][e69] Nor does this record show his partners to be flying.",
      reveals:
        "How much of the sceptic's role is supplied by the partner. Before 2023 his public position was a research programme; after Hinton and Bengio began to warn, it became also a refusal of theirs.[e31][e43][e45]",
      misleads:
        "It flatters him, and it does so by casting. To call one party grounded is to have decided the question between them. Scepticism about one claim is not a general habit of doubt: the same record has him, in a reporter's paraphrase, confident about what his industry would abandon.[e44]",
    },
  ],

  unresolved: [
    "Whether he is right is not known. His central claim, that language models will not reach human-level intelligence and that systems which learn a model of the world will, has a company and a billion dollars behind it and so far no announced product.[e66][e69] If it succeeds, the forecast examined above will look like an error of timing by a man who was right about what mattered, twice. If language models go on advancing into domains he says are closed to them, the same record will read as a failure to revise. The case for that second reading rests at present on one paraphrased forecast whose term has not clearly run.[e44][e55]",
    "In November 2026 MIT Technology Review reported that a mathematician at Anthropic had used Claude, the model with which this portrait was written, to help resolve the Riemann hypothesis. It quoted a post of LeCun's in support of its own caution: progress where results can be checked automatically, and he listed mathematics among such fields, does not carry over to work that must be tested by experiment in the world.[e71] He granted the progress. Whether the post answered the result is not recorded, and what the result shows about his view is not for this atlas to say.",
    "Three things about the portrait itself are unresolved. The man in it is assembled from reporters' relays. He is audited more strictly than the two laureates who disagree with him, even after correction. And a disclosure repeated often enough begins to act as a licence; this one, made at the head and in the notes, has not made the portrait neutral.",
  ],

  mirrorQuestions: [
    "What do I still hold mainly because I held it before anyone agreed with me?",
    "When my considered view is also what my employer needs me to think, how would I find out whether it is mine?",
    "Whose disagreement do I explain by their motives and not their arguments — and would I accept that explanation of my own?",
  ],

  adversarial: [
    {
      objection:
        "The draft's second charge against him was built on an altered quotation. In June 2023 he said people were not stupid enough to roll out “infinite power” to untested systems, speaking of a superintelligence escaping control. The draft rendered that three times as great power or powerful systems, set it beside his 2026 remark that some laboratories' sandboxes were leaky, cut from that remark its first sentence — that the agents did exactly what they were asked — and entered the result as a cost to him and as half of his shadow.",
      resolution:
        "His phrase is restored and its subject stated. The pairing was removed from the cost and from the shadow. It now appears once, in the counter-reading, labelled as this atlas's own argument, with his answer and with the two people the same article reports as placing the fault where he does. The ledger record was rewritten to carry both remarks whole.",
    },
    {
      objection:
        "The one observation the draft offered, four times, as a possible case of his refusing to update was a mathematical result obtained with Claude, a model made by Anthropic, whose models wrote this portrait. The draft named neither. The magazine that reported the result quoted him in support of its own caution, and his sentence granted the progress in mathematics that the draft said he was fencing off.",
      resolution:
        "The episode is stated once, with the names, his concession and the magazine's use of him, and without the draft's talk of a boundary redrawn. It was removed from the readings and the mirrors, and it was added to the disclosure at the head and in the verification note.",
    },
    {
      objection:
        "He is audited more strictly than the two colleagues who disagree with him. This collection examines one forecast of Hinton's, which had come due, and none of Bengio's. The draft scored four of LeCun's in its cost section, one of them — the 2015 guess about language software — as a miss on no source, when on a fair reading it was met inside its window; and it described a 2023 forecast as having moved on the strength of a reporter's “a few years”.",
      resolution:
        "The 2015 guess is no longer scored and the claim of a pattern in his timing is withdrawn. The cost section no longer lists forecasts. One forecast, that of June 2023, is examined as a shadow episode, with what he got right stated beside it and the comparison with Hinton's marked as the weaker of the two. He is still the most closely audited of the three laureates, because his forecasts were the most closely recorded.",
      unresolved: true,
    },
    {
      objection:
        "His positions were reported as insults and his opponents' as positions. The pages this atlas opened carry his arguments — that the feared systems are extrapolated from a technology not yet designed; that intelligence brings no drive to dominate; that language models lack memory, planning and a grasp of the physical world; that a few companies should not control what may become the store of human knowledge — and the draft printed the epithets instead. It also left out two results that went his way and that the neighbouring portraits record: the audience vote in his debate with Bengio, and the veto of the bill he opposed.",
      resolution:
        "Each argument is now stated in his terms, followed by the evidence that has favoured it and then the evidence against. The vote and the veto are recorded. His accusation of regulatory capture is stated as an argument about incentives with its ground. The remark about Anthropic's chief executive is reported once, in the disclosure, with the word “honest” that he used of the same man.",
    },
    {
      objection:
        "Don Quixote is not a mirror; it is a verdict. In the novel the windmills are windmills. The draft's own note conceded that the figure settles in advance who is mad and that this atlas has an interest in seeing windmills, and kept it. The warner in this collection is mirrored by Cassandra and Rachel Carson, who were right; the sceptic was given a madman.",
      resolution:
        "The mirror was replaced by Einstein in his later life, and the question it carried — what would count, for him, against the programme — was kept. The replacement leans too, since Einstein's later dissent is generally held to have failed, and it rests on a common account that is not in the site's data or in this ledger. The mirror says both.",
      unresolved: true,
    },
    {
      objection:
        "The titles were tilted. “The Heretic” was his own story and the press's. “The Holdout” took the adequacy of language models as the settlement he refuses, which is the premise of the company whose models wrote the portrait; and “independence”, in the tension, was his description of himself, awarded on his own testimony. The Threshold Guardian, a figure who exists only in someone else's story, was given this atlas's highest confidence, where the same mask is marked speculative for Bengio on the same ground: neither man controls a gate.",
      resolution:
        "The title is now “The Dissenter” and the tension “persistence versus revision”; the counter-reading records both dropped titles and challenges the new one. The Guardian is marked speculative and says whose story it assumes, and the Creator reading, which follows his own, is placed first. A title that defines him by other people's position and not by what he builds is still a choice against his account of himself.",
      unresolved: true,
    },
    {
      objection:
        "Abusive uses of Meta's released models stood in the section on what his gift cost, with the admission that he neither wrote the models nor decided the releases and that the investigation does not mention him. That is a company's conduct charged to a man by placement.",
      resolution:
        "Moved to the narrative as a fact about Meta's releases, with no inference drawn. The phrase “dead end”, which the draft attributed to him and which is a reporter's on every page opened, was removed, as was the claim that he called a company deluded.",
    },
    {
      objection:
        "The portrait cannot be made neutral by saying it is not. It was drafted, reviewed and edited with models made by a company he says is wrong about risk, wrong about architecture and engaged in regulatory capture; every correction above ran in his favour; the disclosure appeared five times in the draft and in places read as a licence for the tilt it announced. And the man described is still assembled from reporters' relays — none of his posts, none of his papers past the abstract.",
      resolution:
        "Not resolved. The disclosure is now made at the head and in the verification note, and the remaining mentions of the atlas's maker are confined to places where its interest bears on a specific claim. The account of his manner is labelled an account of how he is quoted. The confirming pass against his own writings is still owed, and the question on which the portrait turns — whether he is right — is one this atlas is the wrong party to judge.",
      unresolved: true,
    },
  ],

  evidence: YANN_LECUN_EVIDENCE,
  sources: YANN_LECUN_SOURCES,
  verifiedOn: "2026-12-22",
  verification: {
    level: "search-corroborated",
    note: "A disclosure first. This portrait was researched, drafted, reviewed and edited on 22 December 2026 with Claude, a family of language models made by Anthropic. LeCun has publicly rejected Anthropic's stated position on AI risk, has accused its chief executive, with the heads of OpenAI and Google DeepMind, of seeking regulatory capture, and in October 2026 called that executive deluded and, in the same interview, honest. Language models are Anthropic's product, and he says they will not lead to human-level intelligence. Anthropic competes with his former employer and, as another AI company, with the one he chairs. A mathematical result reported in November 2026 and discussed in the portrait was obtained with Claude by a mathematician at Anthropic. The tilt is therefore presumed to run against him. The adversarial review found that the first draft did tilt against him in six places, and the corrections are listed in the notes above; the reviewer was also a model made by Anthropic. Three things remain unresolved and are published as such: the man described is built from reporters' relays; his forecasts are audited more strictly than those of Hinton and Bengio in this collection; and a disclosure of this kind can act as a licence. On the sources: research opened and read pages on six hosts only: Fortune, TechCrunch, MIT Technology Review, TIME (one page), arXiv (abstract pages; the files of Schmidhuber's two papers and of the PyTorch, Galactica and LLaMA papers were opened for author lists and particular passages) and Wikipedia (as raw wikitext, used as a finding aid). Of the 96 sources cited below, 95 were opened: 23 Wikipedia pages, 8 arXiv pages and 64 news or magazine pages, of which 27 are Fortune's, 22 TechCrunch's, 14 MIT Technology Review's and one TIME's. The one unopened source cited is the Financial Times interview of January 2026; it is cited only for its existence, and remarks about named individuals that search results attribute to it are not recorded or used. That count flatters the file, because many opened pages are relays of things not opened. None of his own posts on X, LinkedIn or Facebook was opened, nor his biography page, nor any paper of his before 2019, nor the 2022 position paper; of the JEPA papers only abstracts were read. The New York Times article carrying his statement about Schmidhuber, the Wall Street Journal interview of 2024, the Financial Times report of his planned departure, the Bloomberg and Business Insider reports of 2025, the TIME interview of 2024 and the ACM's award page were not opened and are known through relays or through Wikipedia; the records say which. Of the June 2020 exchange with Timnit Gebru the only account opened is one Fortune column critical of him; neither party's posts were read, and no reading is drawn from it. Of the May 2024 exchange with Elon Musk the only account opened is one Fortune paraphrase. Six of the seventy records have only Wikipedia pages as sources: his 1988 paper crediting optimal control, the 1998 paper, the founding of the open-review conference, the exchange with Schmidhuber in the New York Times, the Munk debate and its result, and the honours. A further group — his birth, education and thesis, the Toronto year, the date he joined Bell Labs, the order of prior work on convolutional networks and the wording of the Turing citation — rests on Wikipedia for most of what it says, with beside it a magazine profile that follows Wikipedia's wording or Schmidhuber's own papers. The veto of the California bill is taken from this collection's portraits of Hinton and Bengio and is on no page opened for this one. The portrait carries three verbatim sentences of his, each from an interview as published by the outlet that conducted it (MIT Technology Review, 2015 and 2022; TIME, 2023). Beyond those, quotation marks enclose only single words or short labels where the word itself is the evidence: his “infinite power”, as quoted by a Fortune reporter who was present; “conspiracy” and “underground” from his 2015 interview; a magazine's “contrarian”; his “honest”; and two phrases that are reporters', “a few years” and “companion”. Everything else he said is paraphrased, including his remarks at press events and his posts, none of which was opened. The phrase “dead end” is reporters' wording on every page opened and is not attributed to him. Short quoted phrases inside the ledger are as printed on opened pages, which are often relays; two statements known only from Wikipedia's transcription are paraphrased there. Seven records (e72 to e78) were made for this portrait from opened pages and are not in the research notes' list of events; e71 and e72 were rewritten after review to name what the first draft left out. Citations for sources whose headlines assert more than the records do have been reworded neutrally and carry no link. The mirror of Einstein rests on a common account of his later life that is in neither the site's data nor this ledger and was not checked. Not established by anything opened here: the terms of his departure from Meta and what “partner” means; his reporting line in 2025; his stake in AMI Labs; what part he had in Meta's decisions after 2018; his own reply to the priority claims made for Fukushima, Waibel and Zhang, and what his 1989 paper added to Zhang's; when software of the kind he forecast in 2015 arrived; and whether AMI Labs has shipped anything since October 2026. The collection's working title, “The Heretic — independence versus intellectual attachment”, was tested against the evidence and dropped: he held a chief scientist's title, has the field's highest prizes, and the word is on no page opened. A first replacement, “The Holdout”, was dropped in review. “The Dissenter” is this atlas's coinage and is challenged in the counter-reading. A confirming pass against his own writings and the original interviews is still owed.",
  },
};
