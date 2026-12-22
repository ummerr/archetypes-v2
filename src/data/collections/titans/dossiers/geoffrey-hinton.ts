import type { Dossier } from "../../types";
import { GEOFFREY_HINTON_EVIDENCE, GEOFFREY_HINTON_SOURCES } from "./geoffrey-hinton.evidence";

export const GEOFFREY_HINTON: Dossier = {
  slug: "geoffrey-hinton",
  epithet: "The Warner",
  tension: "creation versus responsibility",
  centralQuestion:
    "What is owed by someone who helped make a technology and now warns against it — and how should a warning be weighed when its author calls his own number a guess?",
  summary:
    "He helped make neural networks work, was honoured for it by two fields, and from 2023 warned, from that standing, that the technology might end badly. A portrait of some three years of public warning set against fifty of research — and of the evidence that “godfather”, the Cassandra this collection first proposed and the Warner it settled on each describe him less well than they sound.",

  opening: {
    heading: "A resignation, explained more than once",
    paragraphs: [
      "In late April 2023 a reporter from MIT Technology Review visited Geoffrey Hinton at his house in London. He was seventy-five and had spent ten years dividing his time between the University of Toronto and Google, where he was a vice-president and engineering fellow.[e1][e31] By the magazine's account he said that he was getting too old for technical work, that a new language model had made him suddenly change his mind about whether machines would become more intelligent than people, and that he wanted to talk about safety without worrying about Google's business: “As long as I’m paid by Google, I can’t do that.”[e39]",
      "Four days later the New York Times reported that he had left Google so that he could speak about the risks of AI, and that he felt some regret about his life's work — the newspaper's characterisation, in an article this atlas could not open.[e37] The same day he disputed one implication of the report, in a post known here from Wikipedia's transcription: he had not left in order to criticise Google, which he said had acted very responsibly, but so that he could speak without weighing the effect on it.[e38] Two years later, in an interview with the Financial Times that this atlas knows only through Fortune's report, he said he had left because he was seventy-five, could no longer program as well as he had, and wanted to retire (Fortune's version ends on what reads as a joke about unwatched television), and that since he was leaving anyway he had decided to talk about the risks.[e61]",
      "These accounts do not flatly contradict one another: a man can be too old to program and also unwilling to speak freely while on a payroll. One headline that day was flatter than any of them — Fortune's had him regretting his life's work — and nothing in this record has him renouncing it.[e37] The question the episode poses is not only what is owed by someone who helped make a thing he now fears. It is how to weigh a warning whose author cannot say how likely the danger is, and says so.",
    ],
  },

  acts: [
    {
      title: "Beginnings",
      years: "1947–1972",
      paragraphs: [
        "He was born in Wimbledon in December 1947.[e1] His father was an entomologist, later a Fellow of the Royal Society; his mother was a teacher.[e2] Through his father he descends from George Boole and Mary Everest Boole.[e3] He entered King's College, Cambridge, in 1967, moved between natural sciences, history of art and philosophy, and graduated in 1970 in experimental psychology.[e6]",
      ],
    },
    {
      title: "Neural networks",
      years: "1972–1987",
      paragraphs: [
        "At Edinburgh from 1972 he studied under Christopher Longuet-Higgins, who by then favoured symbolic AI over neural networks; the doctorate was awarded in 1978.[e8] Posts at Sussex, San Diego and Cambridge followed.[e9] At San Diego he belonged to the group, with David Rumelhart and James McClelland, whose two volumes set out the connectionist programme.[e10]",
        "Two pieces of work from these years matter most to what follows. With Terrence Sejnowski and David Ackley he devised the Boltzmann machine, published in 1985.[e12] In 1986, while on the faculty at Carnegie Mellon, he was an author, with Rumelhart and Ronald Williams, of a paper in Nature showing by experiment that multi-layer networks trained by backpropagation learn useful internal representations.[e11][e13] By Wikipedia's account Rumelhart had developed the method independently in 1982, and Hinton at first preferred Boltzmann machines, accepting backpropagation about a year later.[e13]",
        "The method was older than that. Seppo Linnainmaa had set out the underlying technique in a thesis of 1970 and Paul Werbos its application to neural networks in a thesis of 1974. By Wikipedia's account the Nature paper did not cite them, and the same account says its authors did not know of the earlier publications; the paper itself was not opened.[e14] No claim by Hinton to have invented backpropagation appears in this record. As quoted by Wikipedia from a book this atlas has not opened, he has said that the basic idea was Rumelhart's invention.[e15] Jürgen Schmidhuber has argued since 2015 that Hinton and two close colleagues, Yoshua Bengio and Yann LeCun, cite one another and neglect earlier work, and has objected that the 1985 paper did not cite earlier work by Amari and Ivakhnenko — an objection known here only from search excerpts.[e17][e12] The dispute cannot be resolved here. No body rules on such questions, the papers of 1985 and 1986 were not opened, Schmidhuber is an interested party, and so are those who answer him.[e17]",
      ],
    },
    {
      title: "Toronto",
      years: "1987–2011",
      paragraphs: [
        "He moved to the University of Toronto in 1987, as a fellow of the Canadian Institute for Advanced Research.[e18] He has given more than one reason, among them the Iran-Contra affair and research money without ties to the American defence department.[e19] LeCun spent about a year in Toronto as his postdoctoral researcher.[e20]",
        "It would be easy to tell the decades that followed as exile. The record does not support it. He was elected to the Royal Society in 1998, was founding director of a neuroscience unit at University College London for three years, and from 2004 led a Canadian research programme whose members included LeCun and Bengio.[e23][e24] On this record what was out of favour was an idea, not the man's standing, and the description of the idea as out of favour is largely his own: he said in 2020 that most of his contrarian views from the 1980s had become mainstream.[e104]",
      ],
    },
    {
      title: "Google",
      years: "2012–2022",
      paragraphs: [
        "In September 2012 a network submitted by Alex Krizhevsky, Ilya Sutskever and Hinton won the ImageNet challenge by more than ten points. Krizhevsky, who was in his group, is listed by Wikipedia as its principal developer.[e28][e103] Hinton had spent that summer as a visiting researcher at Google, which before the acquisition had also given his group a research award.[e27][e30] That December, according to one journalist's account that this atlas has not opened, he auctioned the company the three had formed and ended the bidding in Google's favour.[e29] Google acquired the company in March 2013 without disclosing terms. The price has since been reported as forty-four million dollars, a figure that traces to the same account.[e30] He stayed ten years.[e31]",
        "During them he co-founded the Vector Institute in Toronto, by Wikipedia's account called for an international ban on lethal autonomous weapons, and shared the Turing Award with Bengio and LeCun.[e33][e34] He also told a Toronto conference in 2016 that people should stop training radiologists, since within five years, or ten at most, AI would obviously do the job better. Fortune reported a decade later that the number of American radiologists had grown by about a tenth, and that he had since said he meant image analysis only.[e32] In 2018 he was recorded as saying that talk of general intelligence was misleading and that AI would not replace people.[e104]",
      ],
    },
    {
      title: "The interviews",
      years: "2023",
      paragraphs: [
        "By his own account the change of view was sudden, and a later report places it early in 2023.[e39][e102] In March he told CBS, as relayed by Fortune, that general-purpose AI, which he had thought twenty to fifty years off, might be twenty years away or fewer, and that it was not inconceivable that it could wipe out humanity. He did not sign that month's open letter calling for a six-month pause; an unopened report gives his reason as that the research would otherwise go on in China.[e36]",
        "After the resignation he signed a one-sentence statement placing the risk of extinction from AI alongside pandemics and nuclear war, told a television audience that he could see no path that guarantees safety, and was second author of a consensus paper on extreme risks.[e41][e42] He told the Guardian, as relayed by Fortune, that Google was behaving as responsibly as could be expected within a capitalist system, and that he was not a policy person.[e40] LeCun, his former postdoc and fellow Turing laureate, said he completely disagreed with the idea that machines would dominate people merely because they were more intelligent.[e43]",
      ],
    },
    {
      title: "Honours and warnings",
      years: "2024–2026",
      paragraphs: [
        "In October 2024 the Royal Swedish Academy of Sciences gave him and John Hopfield the Nobel Prize in Physics, citing the Boltzmann machine. He said he was surprised, not being a physicist, and Fortune has him adding that a prize in computer science would have been the more natural one.[e48] Some physicists objected that the work was not physics, an objection to the committee's choice; Schmidhuber and others objected that earlier contributors, among them Shun-Ichi Amari and Paul Werbos, had been passed over; the committee's chair defended the award.[e50][e17] At his press briefing he thanked Sejnowski and Rumelhart as mentors, and said he was particularly proud that one of his students had fired Sam Altman. Fired is his verb: the student, Sutskever, had voted to remove Altman, and later said he regretted it.[e49]",
        "The number has been steadier than its object: ten to twenty per cent, attached by report to catastrophe in June 2024, to human extinction within three decades that December, and the following April to AI taking over — a figure which, as relayed by Fortune, he called a wild guess.[e46][e54][e58] He has said that forecasting AI ten years out is like driving in fog.[e63] At the end of 2025 he said he was probably more worried than when he left Google, because the technology had moved faster than he expected.[e65] On 16 September 2026 he addressed a closed briefing for members of Congress. He was reported, in accounts this atlas has not opened, to have told reporters afterwards that Congress might have about a year in which to legislate.[e68]",
        "The advocacy has been more specific than the forecast. He supported a California safety bill that the governor vetoed, twice lent his name to efforts against OpenAI's restructuring, signed a call to prohibit the development of superintelligence until there is scientific consensus that it can be done safely, and asked for independent government evaluators.[e47][e55][e57][e62][e69] He co-founded a lecture series on AI safety that carries his name; a university chair in his name is reported to be funded half by Google and half by the university; a foundation is reported to have given the university money in support of his advocacy. The details of all three are known here only from search excerpts.[e52][e64][e66] He advises a start-up that uses AI to design materials for carbon capture.[e45] In December 2026 a senator quoted him on the floor of the Senate.[e106]",
      ],
    },
  ],

  person: [
    "What the record shows at most length is a supervisor. Those who passed through his group include Sutskever, Krizhevsky, Ruslan Salakhutdinov, Alex Graves, Radford Neal and Yee Whye Teh. These are names listed by Wikipedia; nothing in this file comes from a student.[e103]",
    "He has two public registers, and a portrait that kept only one would mislead. In the first he hedges and jokes. Asked in 2026 how he compared with Oppenheimer, he answered, as Fortune reported it, that Oppenheimer never won the Nobel Prize in Physics.[e105] In the second he is flat and partisan. He saw the MIT Technology Review reporter out of his house in 2023 by telling him to enjoy himself, because he might not have long left.[e107] He said at the Nobel briefing that Altman had turned out to be much less concerned with safety than with profits — his characterisation, not a finding.[e49] He called publicly for Elon Musk to be expelled from the Royal Society.[e56] A wry speaker's lines, relayed without their tone, are easily taken straight, and that is a difficulty for any reader of this file.",
  ],

  gift: [
    "The capacity most visible in the public record is going on doubting an idea once it has won. With deep learning established and a Turing Award shared for it, he posted in 2021 a paper whose abstract says at once that it describes no working system, and in December 2022 a proposed alternative to backpropagation, the procedure his name is attached to.[e34][e35] He had begun under a supervisor who preferred the rival approach.[e8] That reads as persistence because the idea prevailed; someone who stayed with one that lost would not be in this collection, and by Wikipedia's account he at first resisted the method that won.[e13]",
    "A second capacity is declining credit and precision he could have claimed. He is quoted as saying that backpropagation was Rumelhart's invention.[e15] He disputed a newspaper's account that made his resignation a protest.[e38] He calls his own probability a guess.[e58] What these are worth, the record does not settle. Crediting a co-author reads as modesty from one side and, on Schmidhuber's account, as crediting one's own circle from the other; this atlas cannot decide between them.[e17] And the uncertainty is stated often, not always. The advice about radiologists was given as obvious, a reporter was told flatly that he might not have long, and Congress was reportedly given about a year.[e32][e107][e68]",
  ],

  cost: [
    "The costs are of two kinds, and the record supports the first better. It falls on the warning. The same figure has been attached in turn to catastrophe, to extinction and to AI taking over, so that a listener cannot be sure what is being estimated.[e46][e54][e58] One dated statement of his has come due: the advice about radiologists, which the profession's growth has not borne out, and which he has since narrowed. Fortune's figure tests the advice; the claim about reading images is not assessed anywhere in this file, and nor is a prediction he made for 2026.[e32][e65] In the other direction, he says the technology has moved faster than he expected, and his stated timelines have shortened.[e65][e36] What a listener cannot tell is whether he is hearing knowledge of the subject or the authority of prizes won for building the thing, which is not the same as forecasting it.",
    "The second is harder to document. He co-founded a company that Google bought, and he worked there for ten years.[e30][e31] By the New York Times's report, as relayed by Fortune, he said of his life's work that he consoled himself with the ordinary excuse that if he had not done it, someone else would have.[e37] The context of the remark is not available to this atlas, and a speaker who calls something the normal excuse may be mocking it. Whether there is a cost here, and whose it is, the record does not show.",
  ],

  shadow: [
    {
      system: "jungian",
      archetypeSlug: "sage",
      grammar: "unipolar trap — one characteristic way the archetype's own gift curdles",
      episode:
        "The 2016 statement at a Toronto conference that people should stop training radiologists, because AI would obviously outperform them within five to ten years.[e32]",
      evidence: ["e32", "e65"],
      reading:
        "The trap the site records for Pearson's Sage includes intellectual arrogance. Advising a profession to stop training, on the ground that the outcome was obvious, is a small, clear instance: a judgement about what a network can do with an image, extended without the same care to what hospitals would do with the network.",
      limits:
        "This is one remark at one conference, known here from a single magazine report ten years later, and he has since narrowed it to image analysis. The magazine's figure is a head-count: it tests the advice, not the capability. It is evidence about one forecast, not about a mind, and it cannot stand for his record as a forecaster, since his other recorded misjudgement runs the opposite way — he says progress outran him.[e65] None of that makes the remark a slip of the tongue. It was offered as obvious, with a date attached, to people choosing what to train for.",
    },
  ],

  counterReading: [
    "The first objection is to the portrait, not to its title. Nearly every inner fact in it — the change of view, the regret, the consolation, the worry — is something he is reported to have said in an interview, and most of those interviews are known here at one or two removes.[e37][e38][e61][e65] Of the thirty-one news and magazine pages this atlas opened, twenty-one are Fortune's, most of them carrying the same press label in the headline.[e34] The figure described here may be largely one magazine's running character: remarks made loosely, some of them jokes, each then reported as a position. A file with one opened interview from the months in question can establish that a change of mind, a regret and a consolation were reported. It cannot establish that they occurred.",
    "The second is to the title. The collection's starting hypothesis was “The Cassandra”. It was tested and dropped, because Cassandra was right and was disbelieved, whereas he is widely heard and honoured, and whether he is right is unknown.[e48][e106][e63] “The Warner” is this atlas's replacement. It is not his name for himself, and it is not the press's, whose “godfather” is applied to three laureates.[e34] It has a fault of its own: it puts the warning at the centre of a scientific life of some fifty years, of which the warning occupies about three, and those three are the years known mostly by relay.[e8][e39] Nor should it be read as saying that he is heeded. Honour for the research is not belief in the warning. The bill he backed was vetoed, a fellow laureate rejects his premise, and a magazine that interviewed him has labelled him a figurehead of doomerism.[e47][e43] He has been heard more than he has been heeded, and on that axis the dropped title was nearer the record than its dropping suggests.",
    "The third is that there may be no conversion to narrate. His reasons for leaving Google include age, retirement and a wish to do philosophy, alongside the wish to speak.[e39][e61] He said the same day that Google had acted responsibly.[e38] He did not sign the pause letter.[e36] He has not said that the technology should not be used: he advises a start-up that uses it, said on joining that AI would solve some problems as well as cause others, and has likened regulation to a steering wheel.[e45][e69] On this reading he is a scientist who retired at seventy-five and was asked what he thought. What cuts against it is also in the record. He told the one reporter whose interview of that spring this atlas has read that he wanted to talk about safety and could not while Google paid him; he described a sudden change of mind; and in 2025 he signed a call for something stronger than a pause.[e39][e62]",
    "The fourth is that the tension's first term is overstated. “Creation” assumes a creator. The press title is shared; the central method, in the statement attributed to him, was another man's invention and had been published before that; the network that changed the field's fortunes was principally a student's; the products were built by companies.[e34][e15][e14][e28] If he did not make it, the debt of a maker does not arise in the form the question supposes. This objection has the same shape as the consolation relayed from 2023, and a reader is entitled to notice that. They are not the same claim. The first is supported by the publication record as far as this atlas could see it; the second is a counterfactual and cannot be checked.[e14][e37]",
    "The fifth is structural, and it concerns those who honour him more than it concerns him. On this reading the laboratories decide what is built and he does not, so that an honoured warning costs the industry nothing; and a warning that machines will become beings more intelligent than people is also, read coldly, a statement of how powerful the product is. That observation is this atlas's. His critics reject the premise on other grounds: LeCun the step from intelligence to domination, Gary Marcus the description of these systems as beings.[e43][e67] The incentive argument applies least to Hinton himself. The chair in his name is reported to be half funded by his former employer, and it endows a university post; the reported foundation gift went to a university; no record here shows money reaching him for the warning; he left paid employment, and by report gave prize money away.[e64][e66][e39][e51] What the record shows is an industry with reason to honour him. It does not show a man paid to warn.",
    "The sixth runs the other way: he may simply be right. A stated ten to twenty per cent is the content of the warning and not a defect in it, and where his record can be checked, one of his errors was to expect too little too slowly.[e58][e65] If he is right, this portrait's attention to hedges, relays and incentives is itself the mistake — the habit of asking of an unwelcome warning a certainty asked of nothing else.",
    "The record supports neither a conversion story nor a debunking. Where he has been right, it is on the largest question of his working life: the approach his supervisor did not favour is the one for which the Turing Award was given.[e8][e34] Where he has been wrong, it shows the advice about radiologists.[e32] Where he has been inconsistent, it shows a pause letter unsigned in 2023 and a prohibition called for in 2025.[e36][e62] In his telling, political objections lay behind the move of 1987, and by Wikipedia's account his call for a weapons ban dates from 2017 — both before 2023.[e19][e33] None of this bears on whether the forecast is correct.",
  ],

  readings: [
    {
      system: "heros-journey",
      archetypeSlug: "herald",
      claim:
        "Since 2023 his public function has been the Herald's: to carry news the hearer did not ask for and to say that the ordinary world cannot continue as it is.",
      evidence: ["e41", "e42", "e65", "e106", "e107", "e56"],
      theory: "Vogler, The Writer's Journey (1992), after Campbell, The Hero with a Thousand Faces (1949).",
      illuminates:
        "Why who is speaking has mattered to the reception of his statements at least as much as what they say. The site lists the Herald as often a stranger or unexpected arrival; here the call comes from inside the field, from a Turing laureate.",
      cannotEstablish:
        "Whether the news is true. The mask is a storytelling function: it judges a message by what it does to a plot, and so cannot tell a false messenger from a true one who is early. For that reason, and because the one remark that might bear on it — a reported deadline for Congress — is known only from accounts this atlas has not opened, the mask's shadow pole is not applied here; an earlier draft did apply it, and that was withdrawn. The site also lists the Herald as objective and impersonal, which a public call for a named man's expulsion from a learned society is not. It is unclear who the hero of this story is — legislators, laboratories, the public. A Herald delivers a message and leaves; he has stayed in the story as adviser, signatory and laureate. And the function describes three years of a career of fifty.",
      alternative:
        "A retired scientist answering the questions journalists put to him. Much of the record consists of interviews he gave, not campaigns he ran, and he has said he is not a policy person.",
      confidence: "moderate",
    },
    {
      system: "jungian",
      archetypeSlug: "sage",
      claim:
        "The site's Sage is marked by a willingness to say that one does not know and by holding knowledge loosely enough to revise it; the sudden change of mind in 2023, the figure called a guess and the image of fog can be read that way.",
      evidence: ["e39", "e58", "e63", "e15", "e104", "e32"],
      theory: "Pearson, Awakening the Heroes Within (1991).",
      illuminates:
        "How the same man could be recorded in 2018 as saying that AI would not replace people and in 2023 that it might end them, without either statement being a pose: revision is what the archetype values.",
      cannotEstablish:
        "That the movement in his statements is revision in the light of evidence and not simply imprecision. The object of the estimate changes from one interview to the next without a stated reason for each change, and the radiology advice was offered as obvious, not as a guess. The reading is also hard to fail, which counts against it: someone who changes his mind and says he does not know describes most scientists who are interviewed often enough. What would count against it is a documented refusal to revise in the face of evidence — the Dogmatist of the site's file. None is in this record, but this record is mostly interviews, where such refusals would not show.",
      alternative:
        "A researcher speaking loosely in interviews, each remark then treated by the press as a formal estimate. The variation may belong to the genre more than to the man.",
      confidence: "contested",
    },
    {
      system: "heros-journey",
      archetypeSlug: "mentor",
      claim:
        "The longest-running role in the record is the Mentor's: a supervisor whose students and postdocs went on to do work that changed the field, one of whom now publicly rejects his position.",
      evidence: ["e103", "e20", "e28", "e49", "e43"],
      theory: "Vogler, The Writer's Journey (1992), after Campbell.",
      illuminates:
        "The part of the record the title leaves out. The site's Mentor bestows tools and accepts becoming unnecessary; a student listed as the principal developer of the decisive network, and a former postdoc who rejects his premise, are consistent with that.",
      cannotEstablish:
        "What kind of teacher he was. The list is of names, compiled by a reference work from his own records; nothing in this file comes from a student, and one of the names rests on about a year as a postdoc. The site's trap for the mask is over-reliance by the hero, or an inability to let them face their own ordeal. Nothing here shows either, and nothing shows their absence. His remark at the Nobel briefing is evidence of pride in a former student's own act, not of any part in it.",
      alternative:
        "Selection. A leading group at a leading department in a field about to expand will list famous alumni whoever leads it.",
      confidence: "speculative",
    },
    {
      system: "jungian",
      archetypeSlug: "creator",
      claim:
        "From the Boltzmann machine to a paper at seventy-five proposing an alternative to his own best-known method, the record is of someone who keeps making new forms.",
      evidence: ["e12", "e13", "e35", "e14", "e15", "e28"],
      theory: "Pearson, Awakening the Heroes Within (1991); Mark & Pearson, The Hero and the Outlaw (2001).",
      illuminates:
        "That the first term of the portrait's tension is at least partly earned: what he contributed was a series of learning procedures and the persistence to test them, and this continued up to the months before the warning began — including an idea paper that says of itself that it describes no working system.",
      cannotEstablish:
        "That he is the creator of the thing he warns about. He is quoted assigning the central invention to Rumelhart; it had been published earlier by others; the decisive network was principally a student's; the systems he fears were built by companies after his main work was done. The site describes the Creator in terms of vision, craft and artistic control, a vocabulary of single authorship that fits a research programme with hundreds of hands poorly. The site also files Victor Frankenstein under this archetype, as creation severed from care; whether that applies is the question the Frankenstein mirror below asks and does not settle.",
      alternative:
        "A normal scientific career in a field that happened to succeed, described after the fact in the vocabulary of authorship because prizes require an author.",
      confidence: "contested",
    },
  ],

  divergence: [
    "The traditions pull apart on him in a useful place. The Herald is judged by urgency and effect; the Sage, in the site's file, by discernment and the willingness to say “I don't know”. His public manner attempts both — flat statements and disclaimers, sometimes within the same year — and each tradition would say the other half spoils it: the Herald who hedges is not heard, the Sage who announces has stopped being one. Neither vocabulary has a figure for what he is most distinctively doing, which is warning with the uncertainty stated. Mythic seers know. Cassandra and Tiresias are never described as putting the odds at ten to twenty per cent. That is a limit of the lenses, not a finding about him.",
    "Two of the four readings — Mentor and Creator — come from outside the family the epithet suggests, and they rest on the longer and better-documented part of the record. The title describes roughly three years of a working life of fifty, and the years it describes are the ones known mostly through interviews relayed at second hand.",
    "Two traditions were tried and withdrawn, and the abstention is the result. An earlier draft read a relayed remark through the passive pole of Moore and Gillette's Magician. The site's file describes that pole by envy, sabotage and a lack of commitment to teaching, which the rest of this record contradicts; the remark's context could not be checked; and two utterances made months apart are a stance, not an episode, so that the reading classified a person. The Magician in his fullness — in the site's words a master of technology who sees through denial — would suit a builder who warns too well to be tested while the warning itself is untested. KWML is in any case a theory of masculine initiation, and nothing in this record concerns initiation. In Tarot, Judgement was tried and withdrawn because the card presupposes a reckoning that the record does not show.",
    "This atlas offers no Enneagram type and no Myers-Briggs type for him; both are instruments of self-report. Astrology and the chakras are not applied either. The site's own Cassandra entry sits in the chakra material, as an image of true vision that cannot be heard; the mirror below borrows the myth, not that system.",
  ],

  mirrors: [
    {
      slug: "cassandra",
      similarity:
        "A warning of ruin given from inside the city, about something the hearers would prefer not to be true.",
      difference:
        "Cassandra is certain, is not believed, and is right. He calls his figure a guess, holds a Turing Award and a Nobel Prize and has been quoted in a legislature, and is not yet either right or wrong.[e58][e34][e48][e106] This was the collection's first title for him, and it was dropped for that reason.",
      reveals:
        "That being heard and being heeded are different things. Honour for the research is not belief in the warning: the bill he supported was vetoed, and by his own account the technology has since advanced faster than he expected.[e47][e65]",
      misleads:
        "Nearly everything, which is why the mirror is kept. The myth guarantees the prophecy, so her name lends him a vindication that has not happened, and it casts those who disagree with him — a fellow laureate and former postdoc among them — as the people who would not listen.[e43] It lends the standing of a disbelieved woman, whose disbelief in the myth is a punishment, to a much-decorated man who has not lacked a hearing. And Cassandra had no part in making what she warned of.",
    },
    {
      slug: "victor-frankenstein",
      similarity: "A maker who comes to fear what was made, after the making, and says so.",
      difference:
        "Frankenstein works alone and in secret and abandons what he made. Hinton's work was published, done with colleagues and students, and one contribution among many; and he has not left it. He has argued that developers should give such systems maternal instincts — the one model he offers of a more intelligent thing controlled by a less intelligent one being a mother and her baby — and he advises a company that uses them.[e13][e103][e60][e45]",
      reveals:
        "The unflattering question the novel puts to any maker: whether the fear arrived only when the thing worked, and what was owed in the years before. On his own account the change of view came suddenly, when a language model impressed him.[e39]",
      misleads:
        "The novel has one creator; this field has a great many, and he is quoted disclaiming its central invention.[e15] It presumes the creature is dangerous, which is exactly what is disputed.[e43] And it imports a horror of making as such that the record does not show in him: his research continued to within months of the warning.[e35]",
    },
    {
      slug: "rachel-carson",
      similarity:
        "A scientist's public warning about the consequences of a technology, given to hearers who had not asked for it.",
      difference:
        "The site records Carson's warning as a book. In this record, which is mostly interviews, his has no single fixed text: probabilities he calls guesses, about a harm that has not occurred.[e58] That describes what this atlas read, not what he has written. He is second author of a consensus paper of which only the abstract was read here, and he co-founded a lecture series of which nothing was read.[e42][e52]",
      reveals:
        "What his warning would need in order to be assessed on its merits and not on his name: a single statement of what he expects, by when, and what would count against it. Whether such a statement exists among the texts this atlas did not read is not known.",
      misleads:
        "It borrows a verdict: a reader who holds Carson to have been vindicated will lend him that, and nothing in this file earns it. The site's line on her has the call announced to an unprepared country; his hearers include a senator who quotes him in the chamber.[e106] And he worked inside what he warns about: he co-founded a company that Google bought, and Google employed him for ten years.[e30][e31]",
    },
  ],

  unresolved: [
    "The central fact is not yet available. Whether the warning is right will be known later or not at all. Until then a portrait can only describe its form: a warning from a man honoured by his own field and a neighbouring one, who says the odds are a guess, who did not sign the 2023 pause letter and did sign, in 2025, a call for a prohibition, and who by his own statement at the end of 2025 was probably more worried than when he began.[e34][e48][e58][e36][e62][e65]",
    "What is owed is easier to state than what he made. If the idea was Rumelhart's, the network principally Krizhevsky's and the products the work of companies, then the debt is spread so widely that nobody holds it — which is the consolation reported of him, and the reason it should not console.[e15][e28][e37] He has given something: his time, his name on letters, by report some money.[e57][e51] Whether that is what was owed, the record cannot say. The reader is left with a problem that is not about him: how to act on a warning whose author says he does not know, says it in one register and speaks flatly in another, and reaches you mostly through other hands.",
  ],

  mirrorQuestions: [
    "What have I gone on contributing to while saying that it worries me?",
    "When I tell myself that someone else would have done it anyway, what exactly am I asking to be excused from?",
    "Whose warnings do I believe because of their prizes — and whose do I dismiss for the same reason?",
  ],

  adversarial: [
    {
      objection:
        "The collection's working title, “The Cassandra”, could not be defended on the portrait's own evidence. Cassandra was right and was not believed; here neither is established, and wherever the epithet appeared without the counter-reading the myth's guarantee travelled with his name — lending the standing of a disbelieved woman to the most decorated man in his field.",
      resolution:
        "The epithet was tested and dropped; the title is now “The Warner”, and Cassandra is kept only as a mirror, for what it misleads about. The replacement is not safe either, and the counter-reading says why: it still makes about three years of warning the centre of a fifty-year scientific life, and it names a press persona more surely than a person.",
      unresolved: true,
    },
    {
      objection:
        "Two of the three verbatim quotations were not from originals: they were Fortune's reproductions of interviews given to the New York Times and the Financial Times, neither of which was opened. One of them — the remark about consoling himself — was placed after the sale of his company, although in every relay it refers to his life's work, and the original context could not be checked. A scare-quoted “penitent” had no source at all.",
      resolution:
        "Both are now paraphrased and attributed to the relay; the consolation remark is restored to its referent, and the page says that its context is unavailable and that the speaker may have been mocking the excuse. “Penitent” is gone. One quotation remains, from MIT Technology Review's own interview.",
    },
    {
      objection:
        "The draft declined the conversion story and installed its mirror image: the rewarded emeritus whose one checkable forecast failed. The radiology remark, known from a single magazine article ten years later, was cited eight times; a remark about regret for which no page was opened was cited seven times and carried a shadow, a reading and a mirror. Phrases such as “the story that travelled” and “often told as exile” described a press consensus for which there is no record. In the other direction, the draft called his crediting of others “against his own interest”, said the warning was “not delivered with false precision”, and left his flat and partisan public statements out of the ledger.",
      resolution:
        "The radiology advice is no longer called his one checkable entry; wherever it is argued the page now says what the magazine's figure does and does not test, and sets beside it the record that his other misjudgement ran the opposite way. The regret remark is no longer cited anywhere in the portrait; its record stays in the ledger, marked as unopened. The unsupported connective claims were cut or rewritten as the atlas's own inference; the incentive paragraph now says that the argument applies least to him. The gift section no longer claims he acted against interest or without false precision, and four of his flatter statements are now in the text, two of them newly entered in the ledger. The tilt is reduced, not removed: the counter-reading still gives five paragraphs to objections and one to the possibility that he is right.",
      unresolved: true,
    },
    {
      objection:
        "The KWML shadow read two remarks made nineteen months apart, neither from an opened original, through the Denying “Innocent” One — a pole whose other marks (envy, sabotage, no commitment to teaching) the draft itself said the record contradicts. That classified a person on the strength of one relayed sentence. The Tarot reading admitted in its own text that it established nothing and presupposed the reckoning the portrait denies. The Herald was used twice, as a reading and as a shadow built on a remark from a search excerpt with its object — time to legislate — removed.",
      resolution:
        "The KWML shadow and the Judgement reading were deleted, and the divergence section records both traditions as tried and abandoned, with reasons. The Herald is now a reading only; the Capitol remark is marked as reported and unopened in both text and ledger, with its object restored. One shadow episode remains.",
    },
    {
      objection:
        "On credit the draft was fair to Hinton and careless of others. It said the 1986 paper “did not cite” Linnainmaa and Werbos without the note that its authors are said not to have known of them; it left out Rumelhart's independent derivation and Hinton's initial preference for another method; it answered Schmidhuber with the absence of a finding by bodies that make no findings; it never named Amari, whose work is the subject of the objection to the prize-winning paper; and it attributed to LeCun and Marcus an argument about hype that was the atlas's own.",
      resolution:
        "Each point is corrected in the text, and the record of what the 1986 paper omits is downgraded to “reported”, since it rests on Wikipedia alone. The dispute itself is not resolved and cannot be here: the papers of 1985 and 1986 were not opened, every party quoted is an interested one, and the same act — crediting Rumelhart — reads as modesty from one side and as crediting one's own circle from the other.",
      unresolved: true,
    },
    {
      objection:
        "Nearly every inner fact in the portrait — the change of mind, the regret, the consolation, the worry — is an interview utterance, most of them relayed by one magazine under one running headline. This may be a portrait of a press character, and a file with one opened interview from 2023 cannot support claims about a change of mind at all.",
      resolution:
        "The counter-reading now opens with this objection and the verification note gives the count: twenty-one of the thirty-one news and magazine pages opened are Fortune's. Nothing short of opening the original interviews, his lectures and the consensus paper would answer it, and that has not been done.",
      unresolved: true,
    },
    {
      objection:
        "Material was introduced in order to be disclaimed: a lineage running through George Boole and a cousin on the Manhattan Project, and the deaths of two wives, each followed by a sentence saying that nothing rested on it. A fact on which nothing rests has no reason to be on the page, and the bereavements were known only through an encyclopedia's summary of a profile that was not opened.",
      resolution:
        "The cousin and the bereavements have been removed from the portrait and from the ledger, and his mother is no longer named there. The descent from Boole is stated in one sentence without comment.",
    },
    {
      objection:
        "The Rachel Carson mirror said his warning lacks a fixed text, while citing a paper on which he is second author and of which only the abstract was read; it called the warning contrary to the interest of those selling the technology, which the counter-reading denied; and what it said about Carson came from memory, not from the site's one line on her. The Mentor reading described pride in a former student's act as a Mentor “acting through the pupil”, which implied a hand in a board vote that no record shows.",
      resolution:
        "The mirror now describes this record and not his output, takes no position on whose interest the warning serves, and says of Carson only what the site records. The Mentor sentence was cut, the site's wording of the trap is given with the statement that nothing here shows it, and the reading was lowered from moderate to speculative. No mirror has been added from the reference class the counter-reading invokes — the eminent scientist forecasting outside his own work — because the site holds nothing on such a figure that would let one be written without relying on memory.",
      unresolved: true,
    },
  ],

  evidence: GEOFFREY_HINTON_EVIDENCE,
  sources: GEOFFREY_HINTON_SOURCES,
  verifiedOn: "2026-12-22",
  verification: {
    level: "search-corroborated",
    note: "Research on 22 December 2026 opened and read pages on five hosts only: MIT Technology Review, Fortune, TechCrunch, arXiv (abstract pages, not paper bodies) and Wikipedia (as raw wikitext, used as a finding aid). Sixty-one of the eighty-six sources cited below were opened: twenty-three Wikipedia pages, seven arXiv abstracts and thirty-one news or magazine pages, of which twenty-one are Fortune's — so a large share of the opened reporting comes from one outlet, which mostly relays interviews given elsewhere, and one of whose stories discloses the use of generative AI in its research. The other twenty-five sources were not opened: among them the New York Times article of 2023, two Guardian articles, NPR, CNBC and TIME reports, the Nobel press release, his own CV, Cade Metz's account of the 2012 auction, Canadian Press and University of Toronto announcements, and Schmidhuber's posts. The Financial Times, Atlantic, BBC and CBS interviews that Fortune relays were not opened either and are not listed as sources. Most of his interviews are therefore known through a relay, and the records say which. Of the seventy-one records, twenty-five lack opened support, or have only Wikipedia's, for some or all of what they record. Four have no opened source at all: his reported 2020 reply to Schmidhuber, the 2012 auction, the Nobel-money donations and the 2025 Shanghai appearance. Two have an opened page for their date only: the Stockholm remark about regret and the remark to reporters after the Capitol briefing. Five rest on search excerpts for part of what they record: the Google-funded chair, the foundation gift, the founding of the lecture series, the even-odds figure of June 2024 and the Newsnight remark of 2026. Fourteen more have Wikipedia as their only opened source, among them the statement that the 1986 paper did not cite earlier work, his crediting of Rumelhart, the Turing Award, two statements he signed, the California letter and the list of his students. The portrait carries one verbatim quotation, from MIT Technology Review's own interview; everything else is paraphrase. Short quoted phrases inside the ledger are as printed on opened pages or, where the note says so, as transcribed by Wikipedia. The 1985 and 1986 papers were not opened, and no lecture of his was read. This atlas is researched and drafted with models made by Anthropic, an AI company, and its subject's warning concerns such companies and their products; a reader should weigh the portrait knowing that. A confirming pass against the original interviews is still owed.",
  },
};
