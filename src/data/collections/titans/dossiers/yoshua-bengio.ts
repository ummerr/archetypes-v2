import type { Dossier } from "../../types";
import { YOSHUA_BENGIO_EVIDENCE, YOSHUA_BENGIO_SOURCES } from "./yoshua-bengio.evidence";

export const YOSHUA_BENGIO: Dossier = {
  slug: "yoshua-bengio",
  epithet: "The Co-Author",
  tension: "knowledge versus responsibility for consequences",
  centralQuestion:
    "What does one name among many owe — for a paper with eight authors, a company with six founders, a letter signed by more than a thousand — and does sharing the authorship divide the responsibility?",
  summary:
    "His name stands, usually last or in the middle, on papers that modern AI is built on; he took no post in industry when his fellow laureates did; and from 2023 he added the same name to warnings about where the field was going. A portrait of work done jointly — and of the evidence that neither this collection's first title for him nor the press's ‘academic purist’ describes him.",

  opening: {
    heading: "Three papers and a letter",
    paragraphs: [
      "A disclosure first. This atlas is made with models from Anthropic, an AI company whose stated views on the risks of advanced AI are close to Yoshua Bengio's. Its chief executive signed the 2023 statement on extinction risk that Bengio signed and testified beside him in the Senate, and one of its co-founders was reported among his co-authors in 2026.[e39][e42][e69] Anthropic gains when his account of the risk is believed. The tilt is presumed to run in his favour on that question, and the reader should weigh the critics' case with that in mind.",
      "Between June and September 2014 three papers carrying his name were posted. The first, on machine translation, listed Kyunghyun Cho first and Bengio last of seven authors.[e12] The second, on generative adversarial networks, listed his doctoral student Ian Goodfellow first and Bengio eighth and last.[e13] The third let a translation model search the source sentence for the parts relevant to each word it produced, a mechanism that came to be called attention; its authors, in order, were Dzmitry Bahdanau, Cho and Bengio.[e14]",
      "On 29 March 2023 his name was on a different kind of document: an open letter from the Future of Life Institute asking all AI laboratories to pause, for at least six months, the training of systems more powerful than GPT-4. Fortune counted more than 1,100 signatories. No pause took place.[e35]",
      "Nearly everything he is known for was done with others, in a field where that is the rule: papers by several hands, a textbook by three, a report by a hundred, letters with long lists of names.[e16][e52] This portrait asks what one name among many owes.",
    ],
  },

  acts: [
    {
      title: "Montreal",
      years: "1964–2013",
      paragraphs: [
        "This paragraph rests almost wholly on Wikipedia. He was born in Paris in March 1964 and grew up in Montreal, took a doctorate at McGill University in 1991, and in 1993 joined the Université de Montréal, where he founded the laboratory that became Mila.[e1][e2][e3][e5] In 1998 he was a co-author, with Yann LeCun as first author, of the paper describing the LeNet-5 convolutional network.[e6] In 2003 he was first of four authors of a paper on a neural network that learned distributed representations of words while estimating the probability of word sequences.[e7] With LeCun he founded a conference on learning representations, held since 2013.[e11] Neither paper was opened.",
      ],
    },
    {
      title: "Whose work",
      years: "2014–2019",
      paragraphs: [
        "The credit for the 2014 papers needs stating exactly, because press shorthand often does not. Wikipedia credits generative adversarial networks to Goodfellow and his colleagues; Bengio and Aaron Courville supervised Goodfellow's doctorate.[e13] The abstract of the translation paper speaks of soft search and soft alignment, not of attention. Cho was then a postdoctoral fellow in Bengio's group; Bahdanau's position was not established.[e14] The 2016 textbook Deep Learning lists its authors as Goodfellow, Bengio and Courville, in that order.[e16] Jürgen Schmidhuber argued in 2015 that Bengio, Geoffrey Hinton and LeCun cite one another and fail to credit earlier pioneers; LeCun dismissed the charge, and both are interested parties.[e74]",
        "In March 2019 Bengio, Hinton and LeCun were announced as winners of the 2018 Turing Award.[e29]",
      ],
    },
    {
      title: "Staying, and what it included",
      years: "2013–2020",
      paragraphs: [
        "MIT Technology Review wrote in 2018 that he remained a full-time professor when Hinton had joined Google and LeCun Facebook; he told it that academia was the best place for long-term research. Fortune, which noted that both men had kept their academic posts, quoted him as saying that the way AI was being done concentrated expertise, wealth and power in a few companies, and reported him as holding that governments should regulate the field more aggressively.[e23][e76] He advised several companies, the same profile says; OpenAI's founding announcement in 2015 listed him among five advisors.[e23][e15] He was an adviser to the Montreal start-up Maluuba and, when Microsoft bought it in January 2017, to Microsoft. Five days later Microsoft also announced gifts of six million dollars to his university and one million to McGill.[e19] Wikipedia lists advisory roles at two further companies.[e77] The Fortune journalist wrote, without figures, that his laboratory was largely funded by large technology firms.[e24] An investor told her that the start-up he had co-founded was his only material ownership in an AI platform.[e17]",
        "The start-up was Element AI, founded in Montreal in October 2016. Fortune traces it to a 2015 meeting at which he asked colleagues whether a business could help universities and start-ups compete with large technology companies. Jean-François Gagné drew up the plan and became chief executive, with Bengio and four others as co-founders; the plan included paying researchers from his laboratory for several hours a month.[e17][e24] His title, any board seat and his stake were not established, and he acknowledged to Fortune that he had not been spending much time at its offices.[e17] Eight months after its founding the company announced $102 million from investors.[e21] By mid-2018, Fortune reported, a company first pitched to organisations that could not afford their own AI had turned to the two thousand largest companies in the world, because its need for data was beyond small ones. Bengio told the reporter: “We want Element AI to become as large as one of these giants.” Challenged that this would repeat the concentration he criticised, he answered that the aim was to make business less concentrated and more democratic; the reporter wrote that this sounded to her much like the slogans of the firms he opposed.[e26]",
        "In November 2020 ServiceNow announced that it would buy the company. A spokesperson said that Gagné would join the acquirer, that Bengio would become a technical advisor, and that it expected to wind down most of Element AI's customers.[e31] TechCrunch's unnamed sources put the price at about $500 million. The Globe and Mail, working from a document and known here only through Wikipedia's summary, reported $230 million, a company running out of money and options, most of the value of the founders' holdings wiped out, and some employees given notice within hours.[e31][e32] Nothing opened shows whose decision the sale was. Whether he has spoken about the outcome is not known here: no statement was found on the pages this atlas could open, which did not include his own site or the Canadian press.[e32]",
      ],
    },
    {
      title: "The change",
      years: "2018–2023",
      paragraphs: [
        "In 2018 Fortune described him as impatient with the further-reaching worries, associated with figures such as Elon Musk, that rest on machines outsmarting people, and as more interested in the choices of the people who build and use AI.[e71]",
        "He signed the pause letter in March 2023.[e35] Timnit Gebru and three co-authors answered that its hypothetical risks belonged to what they called a dangerous ideology, longtermism, that ignores the harm deployed systems are already doing; Sayash Kapoor and Arvind Narayanan objected on similar grounds. These were criticisms of the letter, not of him by name.[e36] On 2 May, asked about Hinton's warnings, he told MIT Technology Review: “I don’t see any solid argument that would convince me that there are no risks of the magnitude that Geoff thinks about”. The magazine called his position more agnostic than Hinton's.[e37] On 18 May, in a Financial Times interview relayed by Fortune, he said that people risked losing control of more advanced systems within the decade.[e38] By the end of the month he had told the BBC, again as relayed, that it was emotionally hard for people inside the field and that one could say he felt lost, adding that one had to keep going and engage; and he had signed a one-sentence statement placing the risk of extinction from AI beside pandemics and nuclear war.[e39] He has since given two accounts of what moved him, one naming ChatGPT and a grandchild's future and the other his children's; both are his own, made some two and a half years later.[e64][e61]",
        "In June LeCun, then Meta's chief AI scientist, called fears of an AI takeover preposterous and suggested that Hinton and Bengio lacked imagination. Joelle Pineau, Meta's vice-president of AI research and by Wikipedia's account a member of the institute Bengio founded, said that putting an infinite cost on one outcome made rational discussion of any other impossible, and left little room for present harms. Both, by MIT Technology Review's report, said that those warning of catastrophe aimed to influence technology law; the example LeCun gave was OpenAI. The magazine tied Meta's position to its open-source strategy.[e40] Later that month Bengio debated LeCun in Toronto; Wikipedia records LeCun's side as winning the audience vote.[e41] In July he testified to a Senate committee beside Dario Amodei and Stuart Russell, calling for limits on access to large models.[e42] In October he was first author, with Hinton, Andrew Yao and twenty-two others, of a paper on managing extreme risks.[e44]",
      ],
    },
    {
      title: "Chair, advocate, founder",
      years: "2023–2026",
      paragraphs: [
        "At Bletchley Park in November 2023 the British government announced that he would lead an international report on the state of the science. The first full report, in January 2025, had, by its own abstract, an advisory panel nominated by thirty nations and three international bodies, and a hundred contributing experts with full discretion over its content.[e45][e52] In August 2024 he became scientific director of a £59 million programme at a British government research agency.[e47] In 2026 the UN General Assembly appointed the forty members of a scientific panel, he among them — by 117 votes, on Wikipedia's figures, with the United States and Paraguay against. The panel elected him co-chair.[e63]",
        "In August 2024 he signed, with Hinton and others, a letter supporting SB 1047, a California bill on the safety of large AI models.[e47] After Fei-Fei Li published an op-ed against it, Fortune published his reply. Its author note says that the piece was facilitated by the office of the senator who wrote the bill; what that consisted of is not stated.[e48] Li had written that the bill mandated what she called a kill switch for all models above a threshold. He wrote that developers had to be able to shut down only those models under their control; the senator later said much the same, and that her piece misstated the bill. She had reportedly founded a start-up four months earlier, backed by a venture firm that opposed the bill, and this collection's portrait of her records that her text as extracted mentions no such interest. Which version of the bill each text addressed was not established.[e49] The governor vetoed the bill.[e51]",
        "In February 2025 he and twelve co-authors proposed what they called Scientist AI: a system without agency, built to explain the world from observations instead of acting in it, and usable as a guardrail against unsafe agents. The paper is a proposal and reports no built system.[e53] In June he announced LawZero, a non-profit to develop the idea, with about thirty million dollars of philanthropic funding.[e55] In September 2026 Canada and Germany were reported to have committed up to C$300 million to it; that is known here only from search summaries, which are not evidence.[e67]",
        "In October 2025 he signed a statement calling for a prohibition on developing superintelligence until there is broad scientific consensus that it can be done safely, and strong public buy-in.[e57] That December he told MIT Technology Review: “Like many people, I had been blinding myself to the potential risks to some extent. I should have seen it coming much earlier.” He went on to call this human: a researcher is excited by the work and wants to see its good side.[e60] He said much the same in two other interviews that winter, in one of them calling it what psychologists term motivated cognition.[e64][e61] In January 2026 he told Fortune that his optimism had risen by a large margin and that he was very confident that systems without hidden goals could be built. The magazine noted that, by his own admission, the view is uncommon among researchers of catastrophic risk.[e61] In 2026 he called for a regulator on the model of the American food and drug agency, and said that a proposed industry self-regulatory body needed a path from voluntary to mandatory, with independent audits.[e65][e66]",
      ],
    },
  ],

  person: [
    "What the record shows most steadily is a founder of institutions: a laboratory, a conference, a company, a non-profit.[e5][e11][e17][e55] It shows him, too, in the positions the title names — last author of eight, one of six founders, first of twenty-five.[e13][e17][e44] Joint work is the norm of his field, and the counting proves little by itself.",
    "Three times in this record he answers a critic directly. In 2018 Gebru told Fortune that he signed letters against autonomous weapons while supplying the world with a mostly white or Asian group of men to build AI; the reporter counted seven women among a hundred students on his laboratory's website. He replied that the site was out of date, that he was ashamed, and that he was widening recruitment and earmarking funds; whether the numbers changed is not recorded here. When Pedro Domingos called him a little naive in thinking that his could be the ethical AI company, he rejected the description and said that scientists had a responsibility to engage with civil society and governments.[e25][e76] He argued against Li in the magazine that had printed her.[e48] What he is like away from interviews the record does not say.",
  ],

  gift: [
    "The gift best supported is a statement he has made about himself: that he was late. He has made it in three interviews, and explained the lapse as the ordinary bias of a researcher excited by his work.[e60][e64][e61] It is not an apology for the research, and it makes no claim to have been right early, which the 2018 profile would contradict.[e71] It is also his own account, given two and a half years on, in the form in which an insider's warning persuades best. This portrait cannot check it.",
    "A second is that his name has not displaced those of his junior colleagues. The first authors of the three 2014 papers are Cho, Goodfellow and Bahdanau, and of the textbook, Goodfellow.[e12][e13][e14][e16] Author order follows custom and is weak evidence of generosity; read exactly, the credit goes first to them.",
    "A third is answering his own warning with something that can fail: a design that can be shown not to work.[e53] So far the record holds his confidence and no result.[e61]",
  ],

  cost: [
    "The first cost was mostly borne by others. A company co-founded, by Fortune's account of his reasons, to stop the drain of researchers to large companies was sold to one, which expected to wind down most of its customers; by a newspaper's account, at one remove, some staff had notice within hours.[e23][e31][e32] He was not its chief executive, and the sale is not shown to have been his decision.[e17]",
    "The second is within his own field. A co-laureate rejects his premise, a member of the institute he founded called the debate unhinged, and the researcher who criticised his laboratory in 2018 was among those who answered the letter he signed in 2023.[e40][e25][e36]",
  ],

  shadow: [
    {
      system: "jungian",
      archetypeSlug: "innocent",
      grammar:
        "unipolar trap — the site's wording is ‘Naivety - denying shadow truths and refusing to grow up’; only the first term is read here, and it is a critic's word, which he rejected",
      episode:
        "June 2018, one magazine interview. He says that Element AI should become as large as one of the technology giants. Asked whether that would perpetuate the concentration he had criticised, he answers that the idea is to change how business is done and to make it less concentrated and more democratic. The same article reports that the company had already turned from small organisations to the two thousand largest companies, and that a fellow professor called him a little naive in believing that his could be the ethical AI company.[e26][e25]",
      evidence: ["e26", "e25", "e76", "e17", "e32"],
      reading:
        "The site's Innocent believes in a world that can be safe, kind and whole, and its trap is naivety, glossed as denying shadow truths. Read through that, his answer is the trap in a small and clear form: a plan to reduce concentration by building a very large company, restated as an intention when the difficulty was put to him. The reporter heard it so, writing that his words resembled the slogans of the firms he opposed, and a named colleague supplied the word.",
      limits:
        "The word is Domingos's, and Bengio rejected it in the same article. He did not deny the difficulty: he was asked about it and answered, and the same profile reports him wanting governments to regulate the field more aggressively, which is not the view of a man who thinks good intentions are enough.[e25][e76] The trap's second term, refusing to grow up, has no purchase on a professor of fifty-four, and the fit is to one answer in one interview. What followed cannot grade that answer. He was one of six co-founders and not the chief executive; his stake and any board seat were not established; the sale of 2020 is not shown to have been his decision, and a newspaper's account, at one remove, has the company running out of money.[e17][e32] None of that makes the answer someone else's. He gave it to the press, as a co-founder, in the first person plural.",
    },
  ],

  counterReading: [
    "The first objection comes from those who reject what he warns of, and it is given here in their terms. Meredith Whittaker, president of Signal, has said that there is no more evidence now than in 1950 that AI will pose existential risks; that a claim with no basis in evidence is nearer an article of faith than scientific discourse; and that it is a significant thing to cast oneself as the creator of an entity that could be more powerful than human beings. LeCun holds that the fear of a takeover is preposterous, and that to ask now how such systems will be made safe is like asking in 1930 how to make the turbojet safe, before the thing exists. Pineau holds that to put an infinite cost on one outcome is to abandon ordinary reasoning about risk. Critics of a 2026 paper he co-authored think its timeline too short.[e40][e69] If they are right, the later documents in this portrait — the letters, the report, the proposed remedy — lend a reputation earned in research to a forecast with nothing behind it, and a portrait that treats the warning as serious repeats the error. This atlas has a presumed tilt against that conclusion, and nothing it opened refutes it.",
    "The second comes from those who hold that the framing does harm now. Gebru, Emily Bender, Angelina McMillan-Major and Margaret Mitchell wrote that the pause letter's hypothetical risks belong to a dangerous ideology that ignores what deployed systems are already doing. Kapoor and Narayanan argued that it dwelt on speculation and offered nothing for existing harms, and Narayanan that it fed hype and would probably benefit the companies it was meant to regulate. Pineau said that the focus on the future leaves little room to discuss the present.[e36][e40] LeCun and Pineau said that those who warn of catastrophe aim to influence technology law, and LeCun's example was a leading company shutting the door behind it.[e40] The record holds partial replies: the paper he led is noted as listing social harms and misuse beside loss of control, and in May 2023 he is relayed speaking of danger to democracy and to truth.[e44][e38] Neither answers the point that attention is finite.",
    "The third questions his independence, and it must be read narrowly, because no source in this record says that his advocacy was bought or directed. What sources do say is this. Fortune reported in 2018 that his laboratory was largely funded by large technology firms and that he advised several companies, and its reporter wrote that his words about the company he had co-founded sounded like the slogans of the firms it opposed.[e24][e23][e26] His op-ed for the California bill carried a note that the office of the bill's author had facilitated it.[e48] To that this atlas adds one observation of its own, which no source makes: Fortune in July 2024 named Open Philanthropy as the funder of one proponent's non-profit, and TechCrunch in June 2025 named it among the founding funders of his — ten months after his support for the bill, not before.[e73] Against any inference from these: he was reported asking for stronger regulation in 2018, seven years before his non-profit existed; he is relayed as having little faith in OpenAI or Google to put safety first; and he has opposed a purely voluntary regime for the industry.[e76][e55][e66] His institute is one of three national institutes under Canada's AI strategy, and public money for research whose author then advises governments is how such science is ordinarily arranged.[e20] This atlas found no stake of his in a developer of frontier models; his holdings are unpublished, and it could not look.",
    "The fourth is to the title. The collection's working title was “The Penitent Scholar”. It was tested and dropped. “Penitent” presumes a wrong and a repentance, and the record holds a statement that he had been blinding himself to a risk, none that the research should not have been done, and a man who has gone on building.[e60][e53][e55] “Scholar” took over one magazine's picture of the last academic purist, which the same article undercut.[e23][e24] A first replacement, “The Signatory”, was dropped in review because it put the cheapest of his acts at the centre. “The Co-Author” is this atlas's phrase. It is not his name for himself, and it is not the press's, whose usual label for him is shared with two other laureates.[e29] It has faults. It can shrink a founder and the head of a laboratory into a name on a list: he founded the laboratory and the non-profit, co-founded a conference and chaired the report.[e5][e11][e55][e52] First authorship of the 2003 paper, and of the 2023 paper on extreme risks, cuts against it.[e7][e44] And it describes his field as much as him.",
    "The fifth is that the portrait has taken over his own story. That he saw the danger late is his account, given in interviews two and a half years afterwards. The contemporaneous evidence is one journalist's description from 2018 and one magazine's adjective in May 2023.[e60][e71][e37] The dated record cannot fix the change more closely than the winter and spring of 2022–23: a signature in March and interviews through May.[e35][e38] A reader could as well hold that little changed. In 2018 he already spoke of concentrated power, wanted autonomous weapons made immoral, joined a boycott over them and was reported asking for regulation.[e23][e27][e76]",
    "The last runs the other way. He may be right, and may have done what a scientist should do on changing his mind: said so, argued it in public against friends, and proposed something that can fail.[e41][e48][e53] The company whose models drafted this page gains from that conclusion, and the reader should discount it accordingly.",
    "The portrait's own claim is narrower than any of these. It is that his documented work, early and late, was joint, and that joint work shares out the credit and the answerability together. On the papers the first credit is other people's. The company's end is not shown to have been his doing. The pause letter carried more than a thousand names.[e35] Where his own words can be set against an outcome, a company whose purpose he stated did not achieve that purpose and was sold.[e26][e31] That is one case. Whether the risk he now describes is real is not something any page opened for this portrait can settle.",
  ],

  readings: [
    {
      system: "heros-journey",
      archetypeSlug: "mentor",
      claim:
        "The longest role in the record is the Mentor's: the head of a laboratory whose junior colleagues are the first-named authors of the work it is known for, and who was told in 2018 that the question was whom he was training.",
      evidence: ["e12", "e13", "e14", "e16", "e25"],
      theory: "Vogler, The Writer's Journey (1992), after Campbell, The Hero with a Thousand Faces (1949).",
      illuminates:
        "Why exact credit matters to this portrait. The site's Mentor bestows tools rather than carrying them, and the 2014 author lists can be read that way. What is particular to this record is Gebru's criticism: it was aimed at who was being taught, and his recorded answer was shame and a promise of recruitment and money.",
      cannotEstablish:
        "What kind of supervisor he was. Author order is a custom of the field, Bahdanau's position in 2014 was not established, and nothing in this file comes from a student about being taught by him. Whether the make-up of the laboratory changed after 2018 is not recorded. The site gives the mask's trap as over-reliance by the hero, or an inability to let them face their own ordeal; nothing here shows either, or its absence. And the reading would fit the head of almost any large laboratory.",
      alternative:
        "Scale. With a hundred students listed in 2018 and a field about to grow, some first authors were bound to become well known; the reading may describe a head-count.",
      confidence: "speculative",
    },
    {
      system: "heros-journey",
      archetypeSlug: "threshold-guardian",
      claim:
        "Since 2023 his proposals have shared one form, which is the Threshold Guardian's: nothing passes until it has been tested.",
      evidence: ["e42", "e48", "e53", "e57", "e65", "e66"],
      theory: "Vogler, The Writer's Journey (1992), after Campbell.",
      illuminates:
        "How his position differs from a bare warning. Limits on access, a regulator on the model of a drug agency, independent audits, a prohibition until there is consensus, and a system proposed as a guardrail against unsafe agents are all gates. The site describes the Guardian as a neutral force whose job is to confirm readiness, not as a villain.",
      cannotEstablish:
        "That he guards anything. A guardian stands at a gate he controls; the pause did not happen and the bill was vetoed, so the figure in this record is nearer a petitioner asking that a gate be built. The mask also needs a hero whose readiness is tested, and to cast him as Guardian is to cast the developers as the heroes of the story, a framing this portrait has no ground to adopt. The site gives the mask's trap as triggering paralysis or a turn back to the ordinary world, and its shadow pole as the Oppressor and the Bureaucrat. The trap is what any gate risks, and the shadow pole is near to LeCun's picture of rules that let the leaders shut the door behind them. The record cannot say whether the gates he proposes would test readiness or merely obstruct, because none has been built.",
      alternative:
        "An advocate making the ordinary proposals of regulatory policy. Licensing, audit and pre-market review are standard instruments, and nothing mythic is needed to explain a scientist asking for them.",
      confidence: "speculative",
    },
    {
      system: "tarot",
      archetypeSlug: "justice",
      claim:
        "His statements of the winter of 2025–26 that he had been blinding himself can be read through Justice, which the site describes as honest accounting — telling the truth about what has been done and what follows from it.",
      evidence: ["e60", "e64", "e61", "e71"],
      theory: "The Major Arcana as read in Pollack, Seventy-Eight Degrees of Wisdom (1980), and Nichols, Jung and Tarot (1980), as the site records the card.",
      illuminates:
        "The portrait's tension. The card's fullness, in the site's words, owns its part and names cause and consequence accurately. He owns a part — not the research, but the not-looking — and names a cause for it: the bias of a researcher excited by his work.",
      cannotEstablish:
        "Whether the account is accurate. It is his own, given two and a half years after the change, and no interview can check it. One version opens with the words “Like many people” and calls the lapse human; that can be read as spreading the part he owns or as explaining it, and the text does not decide. The accounting covers a risk he says he missed. Whether he has given any account of the company whose purpose he stated is unknown here, because the pages where he might have could not be opened. The site names two reversals — the Judge-Executioner, for whom truth is a weapon, and the Perpetual Victim, for whom consequences are other people's fault — and nothing in this record supports applying either.",
      alternative:
        "An interview answer. People asked why they changed their minds commonly say that they should have seen it sooner, and say it again each time they are asked.",
      confidence: "contested",
    },
  ],

  divergence: [
    "The three readings measure different things. The Mentor is judged by what the pupils go on to do, and on that the record is strong and says little about him. The Threshold Guardian is judged by whether the gate holds, and he has no gate. Justice is judged by the honesty of an account that cannot be checked. None of them reads what the title names. The traditions on this site are vocabularies for single actors — a hero, a guardian, a mentor and a pupil — and none has a figure for a responsibility held in common by eight authors or by the signers of a letter. That is why the title is not an archetype, and no reading here is offered as its equivalent. Since the title points to no family of archetypes, the three readings were chosen to rest on different parts of the record.",
    "No reading is offered for the founder of institutions, though that is what the record shows most steadily. The site's nearest figure is Pearson's Ruler, whose trap it gives as authoritarianism, rigidity and loss of connection with the governed. To apply it would be to argue from offices held, since almost nothing here records what he did in them.",
    "A shadow reading through Pearson's Sage — detachment, which the site glosses as knowing about life as a substitute for living it — was drafted for the Element AI interview and withdrawn. He was away from the company's offices because he was doing research, and he was not detached from the difficulty: he was asked about it and answered. The Innocent's trap replaced it because a named critic used its word in the same article. That is also its weakness, and the reading's limits say so.",
    "Moore and Gillette's four figures are not used. Theirs is a theory of masculine initiation, and the nearest of them, the Magician, would have to be argued from a warning whose truth is unknown. No Enneagram or Myers-Briggs type is offered, and astrology and the chakras are not applied. The Merlin and Prospero mirrors below use the lines the site records for those characters under Pearson and under Moore and Gillette, not its chakra note on Prospero.",
  ],

  mirrors: [
    {
      slug: "socrates",
      similarity:
        "The site records Socrates as a Mentor of patient questions and lifelong students, and as the Sage whose wisdom is knowing that he does not know. Bengio's record is a teacher's, and its most quoted sentence is an admission of not having seen.[e13][e60]",
      difference:
        "Socrates, on the site's line, has a method made of questions. Since 2023 Bengio has given answers: a decade for loss of control, a prohibition, a design he is very confident in.[e38][e57][e61]",
      reveals:
        "That admitting ignorance of the past is easier than keeping it about the future. The statement about blinding himself and the statement about being very confident were made a month apart.[e60][e61]",
      misleads:
        "It flatters, and it presumes him right. The site's line ends in the prison cell, and the comparison lends a much-honoured man the standing of one condemned by his city, with his critics as the accusers. Nothing in this record resembles a trial.[e29][e63]",
    },
    {
      slug: "merlin",
      similarity:
        "The site records Merlin as the wizard-adviser to power, his knowledge in the service of the King. Since 2023 much of Bengio's work has been counsel to governments: a report they commissioned, a programme at a state research agency, a United Nations panel.[e45][e47][e63]",
      difference:
        "Merlin serves one king. Bengio's report had a hundred contributors, by its abstract with full discretion over its content; he has argued for laws that governments declined to make; and the United States voted against the panel he co-chairs.[e52][e51][e63]",
      reveals:
        "The unflattering question about any adviser: whose counsel it is once a court has asked for it. The site calls Merlin's magic consort to the King's sovereignty. The record shows who commissioned the report. It does not show that the commission shaped what the report says.[e45][e52]",
      misleads:
        "In both directions. It presumes that counsel bends towards the court, which no source here says of him, as the Socrates mirror presumes him right. And Merlin's foresight in the legend is real, so the comparison quietly grants what his critics deny.[e40]",
    },
    {
      slug: "prospero",
      similarity:
        "A master of an art who turns, late, to the question of what should be done with it. The site's lines on Prospero are of knowledge used and then drowned, the last act being to drown the book.",
      difference:
        "Prospero gives the art up. Bengio has not: he proposes a different kind of system and has founded an organisation to build it.[e53][e55] And Prospero's book is his alone. The papers here have seven and eight authors and the textbook three.[e12][e13][e16]",
      reveals:
        "What renouncing would mean for a co-author, and how little. One name taken off a list of eight leaves the paper where it was. If something is owed for joint work, the record suggests it cannot be paid by withdrawing.",
      misleads:
        "It imports the idea that the art ought to be given up, which nobody in this record says, he least of all. Prospero is sovereign on his island and answers to no one; Bengio's proposals are requests to laboratories and governments, and the pause and the bill both failed.[e35][e51]",
    },
  ],

  unresolved: [
    "Whether he is right is not known, and this record cannot bring it nearer. What it can describe is the form of his answer since 2023: reports, gates he has asked governments to build, and a design that will or will not be shown to work.[e52][e66][e53]",
    "What the earlier work obliges is harder. He has not said that the papers should not have been written; he has said that he should have looked sooner.[e60] A co-author's position has a difficulty of its own. When eight names share a paper, or a thousand a letter, each can hold that the work would have existed without him, and each may be right. The reader is left with a question that is not about him: what a share in joint work commits its holder to, once the work has left everyone's hands.",
  ],

  mirrorQuestions: [
    "What have I put my name to, among others, on the assumption that someone else had checked?",
    "When I last changed my mind, did I say that I had been late — or let it seem that I had always known?",
    "Who funds the work I speak from, and have I said so?",
  ],

  adversarial: [
    {
      objection:
        "The draft was hard on his funders and soft on the one question in which the maker of its drafting models has an interest. The critics who reject the risk he warns of had a sentence each, in the atlas's words, and the first and longest objection was one that no source in the record makes about him: that his advocacy serves a research programme in need of funds. That sentence had no source and reversed the dates — he was reported asking for stronger regulation in 2018, and his non-profit was founded in 2025.",
      resolution:
        "The critics' case now comes first and in their terms, from three directions: those who say nothing supports the forecast, those who say the framing takes attention from harm already done and suits the leading firms, and — third, and only as far as sources go — those facts that bear on his independence. The appeal to the number of governments that appointed him was removed. The fundraising sentence and the cost built on it were cut, his 2018 statements on regulation were added, and the employer of two of his critics is given as his funders are. The tilt itself cannot be removed by editing. This page is made with models from a company that gains when his account is believed, and the reader should go on assuming it.",
      unresolved: true,
    },
    {
      objection:
        "Three passages argued from his silence about how Element AI ended, and the shadow reading turned on it. The research could open seven websites. His own was not among them, nor was any Canadian newspaper. A search that could not look is not evidence that he said nothing.",
      resolution:
        "Every such sentence now says that nothing was found on the pages this atlas could open and names what those pages did not include, and no reading, shadow or cost rests on the absence. The three sentences on Canadian criticism of the sale, which came from search summaries, were cut with their record. Whether he has spoken about the outcome is still not known here.",
      unresolved: true,
    },
    {
      objection:
        "The shadow reading used Pearson's Sage, the same archetype as this collection's shadow for Geoffrey Hinton, and its wording did not fit. The site glosses the Sage's detachment as knowing about life as a substitute for living it. He was away from the company's offices because he was doing research, and he was not detached from the contradiction: asked about it, he answered. The episode also joined a sentence of 2018 to a sale of 2020 that was not shown to be his decision.",
      resolution:
        "The Sage reading was withdrawn. The episode is now the June 2018 interview alone — the stated aim, the reporter's challenge, his reply — and is read through the Innocent's trap, naivety, because a named colleague used that word of him in the same article. The sale is given in the limits as aftermath, not shown to be his decision, with the newspaper's report that the company was running out of money. The new reading has its own fault, and it stands: it adopts a critic's word that he rejected, for one answer in one interview, and the only test of naivety is an outcome he is not shown to have controlled.",
      unresolved: true,
    },
    {
      objection:
        "The collection's first title, “The Penitent Scholar”, presumed a wrong and a repentance that the record does not hold. Its replacement in the draft, “The Signatory”, put the cheapest of his acts at the centre, needed an invented rule — that a name on a letter makes its signer answerable for the use of knowledge — to stretch a signature over papers and a company, and echoed what his opponents call him.",
      resolution:
        "The title is now “The Co-Author”, and the opening's claim about what a signature means was removed. The new title is exact for the papers, the textbook, the report, the letters and the company, and it is challenged in the counter-reading: it can shrink a founder and the head of a laboratory into a name on a list, his first authorship of the 2003 paper and of the 2023 paper cuts against it, and joint authorship is the rule of his field, so the title describes the field as much as the man.",
      unresolved: true,
    },
    {
      objection:
        "Much of the interpretive half was this collection's portrait of Geoffrey Hinton with the names changed: the same Sage shadow, the same Sage and Mentor readings in nearly the same sentences, the same objections in the same order, the same closing line. It left unread what distinguishes this record — a man who founds institutions, who answers his warning with a proposed mechanism, and whose documented failure is a company and not a forecast.",
      resolution:
        "The Sage reading and the Sage shadow were cut. The Mentor reading was rewritten around the 2018 criticism of whom he was training and lowered to speculative. The counter-reading was reordered and rewritten, the divergence and the closing now argue this portrait's own case about joint work, and the mirrors share none of Hinton's. No reading is offered for the founder of institutions, because the site's nearest figure, the Ruler, would have to be argued from offices held and not from anything he is recorded doing in them. That gap is stated in the divergence.",
      unresolved: true,
    },
    {
      objection:
        "Two of three mirrors were built to be knocked down. Polonius was matched to him by counting signatures; no critic in the record says that he talks too much or does not listen, the mirror was refuted in its own next field, and the site's only text for Polonius is a chakra reading, a system this portrait says it does not apply to living people. John Newton brought back, with a slave trader's name beside his, the penitence the portrait said it had dropped.",
      resolution:
        "Both were cut. Merlin replaces Polonius as the unflattering mirror: the site records him as the adviser whose knowledge serves a king, and the record shows that much of Bengio's later work was commissioned by governments. Its last field says that it presumes counsel bends towards the court, which no source says of him, and that Merlin's foresight in the legend is real, which grants what the critics deny. Prospero was added for what renunciation would and would not mean for a co-author.",
    },
    {
      objection:
        "A record of an absence stood in the evidence ledger as if it were a report: that no stake of his in a frontier developer was found. A second record joined two news reports a year apart into an overlap of funders that neither reported, and was used three times. The account of the California bill named the help his op-ed received three times and the interest of the scientist he answered not at all. Eight phrases stood in the ledger in quotation marks though they were known only at one remove, one of them about a child in his family, and one relayed phrase about his life's work was a headline's.",
      resolution:
        "The record of absence was deleted; the prose says once, in the atlas's own voice, what was not found and that it could not look. Two advisory roles listed by a reference work were added, hedged. The funder overlap is used once, labelled as this atlas's observation, with the dates in order. The bill is described as in this collection's portrait of Fei-Fei Li, with both parties' interests and the senator's word paraphrased. The eight relayed phrases are paraphrased, and the headline's words are no longer given as his. The attribution of “full-time” and of his remark on concentration, the spokesperson's “expect”, and his reply to the reporter's challenge were corrected from the opened pages.",
    },
    {
      objection:
        "The portrait denies him “penitent” and then builds its first gift and its Justice reading on his own account that he saw the danger late and had been blinding himself. That account is his, given in interviews two and a half years afterwards, and it is also the most persuasive form such a warning can take. The draft called it one sentence in one interview; he is on record with it in three.",
      resolution:
        "The count was corrected and his own explanation of the lapse, which the draft had left out, was added in paraphrase. The gift is now described as a statement he has made about himself, and the counter-reading says that the portrait has taken over his story. Whether it is an accurate account of his mind before 2023 cannot be checked from interviews; one journalist's description from 2018 is the only contemporaneous evidence either way.",
      unresolved: true,
    },
  ],

  evidence: YOSHUA_BENGIO_EVIDENCE,
  sources: YOSHUA_BENGIO_SOURCES,
  verifiedOn: "2026-12-22",
  verification: {
    level: "search-corroborated",
    note: "A disclosure first. This portrait was researched, drafted, adversarially reviewed and edited on 22 December 2026 with models made by Anthropic, an AI company whose stated views on the risks of advanced AI are close to its subject's. Anthropic's chief executive signed the 2023 statement on extinction risk that Bengio signed and testified at the same Senate hearing; an Anthropic co-founder is reported among his co-authors on a 2026 paper; in 2026 Bengio criticised the fact that the restricted release of an Anthropic model left such decisions to private parties; and this collection's portrait of Anthropic's chief executive records his letter telling the governor of California that the benefits of SB 1047 as amended, the bill Bengio supported, probably outweighed its costs. Anthropic gains when his account of the risk is believed. The tilt is presumed to run in his favour on the question of risk, and the reader should weigh the critics' case, and the passage on the bill, accordingly. On the sources: pages were opened and read on seven hosts only — Fortune, TechCrunch, MIT Technology Review, arXiv (abstract pages, not paper bodies), Wikipedia (raw wikitext, used as a finding aid), one OpenAI post and one Microsoft blog post. Ninety-two of the 115 sources cited below were opened: thirty-one Fortune pages, twenty-five Wikipedia articles, seventeen TechCrunch pages, ten MIT Technology Review pages, seven arXiv abstracts and the two company posts — so a large share of the opened reporting comes from one magazine, which often relays interviews given elsewhere. Twenty-three were not opened, among them his written Senate testimony, LawZero's launch notice, two of the letters he signed, the ACM's Turing Award pages, the 2003 paper, his thesis and the textbook, the BBC, Financial Times, Economist, CBS and TIME pieces, and the Globe and Mail's reports on Element AI. His own website, which holds his 2023 essays, and LawZero's site were refused by the network on every attempt, and no Canadian newspaper could be opened. His own writing from 2023 is therefore absent: what he said in those months is paraphrased from interviews, several of them relayed by Fortune, and the records say which. Where the portrait says that something was not found, that means not found on the pages just described, and nothing in it rests on such an absence. Of the sixty-five records, one rests on machine-generated search summaries for its substance (the reported Canadian and German commitment to LawZero); search summaries are not evidence, and the passage says so. Eleven have Wikipedia as their only opened source, among them his early career, the 1998 and 2003 papers, the textbook, the Globe and Mail's account of Element AI's sale, the Munk Debate vote and Schmidhuber's charge. Five records were written for this portrait and are not in the research file's list of events: three from Fortune's 2018 profile and other opened pages (its description of his attitude to far-reaching risk, his reported call for regulation, and an overlap of funders that is this atlas's own observation and is labelled so), one from Wikipedia and an opened Fortune page (further advisory roles), and one from Wikipedia alone (Schmidhuber's charge). Four records in the draft were removed in the edit because they rested on search summaries or on Wikipedia alone and were no longer used, and a fifth because it recorded an absence. The portrait carries three verbatim quotations, each from an original page that was opened: Fortune's 2018 profile and two MIT Technology Review pieces of May 2023 and December 2025. Words known only through another outlet's relay are paraphrased in the ledger; short quoted phrases there are as printed on opened original pages. Citations whose published headlines assert more than the text here does are given in neutral words without a link. The account of SB 1047 follows this collection's portrait of Fei-Fei Li. A confirming pass against his own essays and testimony is still owed.",
  },
};
