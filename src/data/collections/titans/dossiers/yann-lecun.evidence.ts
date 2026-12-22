// Generated from research/titans/yann-lecun by build_evidence.py, then committed.
// Layer A only: documented events and their sources. No interpretation.
import type { DossierSource, EvidenceRecord } from "../../types";

export const YANN_LECUN_EVIDENCE: EvidenceRecord[] = [
  {
    "id": "e1",
    "date": "1960-07-08",
    "claim": "Yann LeCun was born in Soisy-sous-Montmorency, in the suburbs of Paris.",
    "status": "established",
    "sources": [
      "s1",
      "s94"
    ],
    "note": "Wikipedia, and a Fortune profile whose wording follows Wikipedia's; his own biography page was not opened."
  },
  {
    "id": "e2",
    "date": "1980s (early)",
    "claim": "As an engineering student in Paris he read about perceptrons and searched a research library near Versailles for the older neural-network literature.",
    "status": "self-reported",
    "sources": [
      "s27"
    ],
    "note": "His account to MIT Technology Review in 2015. In the same interview he called the neural-network researchers of that time ‘a very underground movement’."
  },
  {
    "id": "e3",
    "date": "1983",
    "claim": "He received a Diplome d'Ingenieur from ESIEE Paris.",
    "status": "established",
    "sources": [
      "s1",
      "s24",
      "s94"
    ],
    "note": "Two Wikipedia articles and a Fortune profile that tracks Wikipedia. No ESIEE page was opened."
  },
  {
    "id": "e4",
    "date": "1985",
    "claim": "He published 'Une procedure d'apprentissage pour reseau a seuil asymetrique' in the proceedings of Cognitiva 85 (Paris), a learning procedure for multi-layer networks later treated as one of several independent forms of backpropagation.",
    "status": "established",
    "sources": [
      "s1",
      "s14",
      "s52"
    ],
    "note": "That the paper exists and is dated 1985 is common ground: Schmidhuber's own survey lists 'LeCun, 1985' among work published 'several years later' than Linnainmaa (1970) and Werbos (1981-82). What credit it earns is disputed. The paper itself was not opened."
  },
  {
    "id": "e5",
    "date": "1985",
    "claim": "He met Geoffrey Hinton and other neural-network researchers.",
    "status": "reported",
    "sources": [
      "s27"
    ],
    "note": "MIT Technology Review's account, from interviews with both men."
  },
  {
    "id": "e6",
    "date": "1987",
    "claim": "He received a PhD in computer science from Universite Pierre et Marie Curie; the thesis, 'Modeles connexionnistes de l'apprentissage', was supervised by Maurice Milgram and set out a form of backpropagation.",
    "status": "established",
    "sources": [
      "s1",
      "s14",
      "s94"
    ],
    "note": "Thesis title and supervisor are from Wikipedia; the thesis was not opened. Fortune repeats the claim in Wikipedia's terms."
  },
  {
    "id": "e7",
    "date": "1987/1988",
    "claim": "He spent about a year as a postdoctoral researcher in Geoffrey Hinton's group at the University of Toronto.",
    "status": "established",
    "sources": [
      "s1",
      "s94"
    ],
    "note": "Wikipedia says 'beginning in 1987'; Fortune says 'a postdoctoral year' before he joined Bell Labs in 1988. He was not Hinton's doctoral student. No University of Toronto record was opened."
  },
  {
    "id": "e8",
    "date": "1988-10",
    "claim": "He joined the Adaptive Systems Research Department at AT&T Bell Laboratories in Holmdel, New Jersey, headed by Lawrence D. Jackel.",
    "status": "established",
    "sources": [
      "s1",
      "s3",
      "s94"
    ],
    "note": "The month (October 1988) is from the Wikipedia LeNet article, which cites his own biography page, not opened."
  },
  {
    "id": "e9",
    "date": "1988",
    "claim": "He published 'A theoretical framework for back-propagation', which credited the work of Pontryagin and others in optimal control theory, in particular the adjoint state method, as a continuous-time version of backpropagation.",
    "status": "reported",
    "sources": [
      "s14"
    ],
    "note": "Wikipedia's account of the paper; the paper was not opened. Rests on Wikipedia alone."
  },
  {
    "id": "e10",
    "date": "1979/1988",
    "claim": "Before the Bell Labs networks there existed Kunihiko Fukushima's neocognitron (1979/1980), which had the convolutional layout but was not trained by backpropagation; Alex Waibel's time-delay network (1987), a one-dimensional weight-sharing network trained by gradient descent; and Wei Zhang and colleagues' 1988 use of backpropagation to train the kernels of a shift-invariant network for character recognition.",
    "status": "established",
    "sources": [
      "s4",
      "s5",
      "s6",
      "s53"
    ],
    "note": "The existence and dates of the prior work are not in dispute; what follows from them for the phrase ‘inventor of convolutional networks’ is. Schmidhuber's history says Zhang and colleagues ‘had the first journal submission’ on backpropagation-trained convolutional networks and that ‘Yann LeCun et al. at Bell Labs had the second’. LeCun's own reply on this point was not found on any opened page, and none of the original papers was opened."
  },
  {
    "id": "e11",
    "date": "1989",
    "claim": "LeCun, Boser, Denker, Henderson, Howard, Hubbard and Jackel published 'Backpropagation Applied to Handwritten Zip Code Recognition': a convolutional network whose kernels were learned end to end by backpropagation, tested on US Postal Service digits.",
    "status": "established",
    "sources": [
      "s3",
      "s4",
      "s52"
    ],
    "note": "Wikipedia's LeNet article says the group's 1988 network still used hand-designed kernels with only the last stage trained, and that the 1989 network reported 1% error with a 9% reject rate. Schmidhuber's survey describes the 1989 work as backpropagation 'applied... to Neocognitron-like, weight-sharing, convolutional neural layers'. The paper was not opened."
  },
  {
    "id": "e13",
    "date": "1996-06",
    "claim": "NCR began deploying a cheque-reading system built by the Bell Labs group, of which the convolutional network was one component; it was later estimated to read about 10% of US cheques.",
    "status": "established",
    "sources": [
      "s3",
      "s27",
      "s94",
      "s15"
    ],
    "note": "Date (June 1996) and the estimate of 20 million cheques a day by 2001, about 10%, are from Wikipedia citing a talk by Leon Bottou, not opened. Fortune says '10% to 20%'. MIT Technology Review places the first success in 1995. The system was the work of a group (Bottou, Bengio, Haffner, LeCun and others), and the network was one stage of a pipeline."
  },
  {
    "id": "e14",
    "date": "1996",
    "claim": "AT&T split into three companies at the time of the cheque reader's launch; LeCun became head of the Image Processing Research Department at AT&T Labs-Research and was directed to other work.",
    "status": "reported",
    "sources": [
      "s1",
      "s27"
    ],
    "note": "Department name from Wikipedia. MIT Technology Review quotes him that the project 'kind of disappeared on the day of its biggest success' and says he 'was directed to work on other things'."
  },
  {
    "id": "e16",
    "date": "1998",
    "claim": "LeCun, Bottou, Bengio and Haffner published 'Gradient-Based Learning Applied to Document Recognition' in the Proceedings of the IEEE, describing the LeNet-5 network and the cheque-reading system.",
    "status": "established",
    "sources": [
      "s3",
      "s1"
    ],
    "note": "The paper was not opened."
  },
  {
    "id": "e17",
    "date": "2002/2003",
    "claim": "He left AT&T, spent a short period as a fellow at the NEC Research Institute in Princeton, and in 2003 became a professor at New York University.",
    "status": "established",
    "sources": [
      "s1",
      "s27"
    ],
    "note": "MIT Technology Review: 'in 2002 he would leave AT&T'; NYU in 2003. The NEC interval is from Wikipedia alone."
  },
  {
    "id": "e18",
    "date": "2003/2012",
    "claim": "At NYU he worked with Hinton and Bengio, during years when neural networks were out of favour, on what he called ‘the deep-learning conspiracy’.",
    "status": "reported",
    "sources": [
      "s27",
      "s53"
    ],
    "note": "The phrase is his, as reported by MIT Technology Review in 2015. Schmidhuber's history lists the same phrase, from another interview, among its references for the charge that the three cite one another. Wikipedia also records roles for him in a CIFAR research programme and the Snowbird workshop; they are not carried here."
  },
  {
    "id": "e19",
    "date": "2012 (early)",
    "claim": "After a paper from his group was rejected by a leading computer-vision conference, he wrote a letter, first published anonymously, calling the reviewers 'clueless' and 'negatively biased'.",
    "status": "reported",
    "sources": [
      "s27"
    ],
    "note": "MIT Technology Review's account; the letter was not opened and the conference is not named there."
  },
  {
    "id": "e20",
    "date": "2012 (autumn)",
    "claim": "The ImageNet result that turned the field came from Hinton's Toronto group, not from LeCun's; LeCun said it 'should have come out of my lab'.",
    "status": "established",
    "sources": [
      "s27"
    ],
    "note": "He attributed the miss to student graduation schedules and other commitments. The same article describes the Toronto entry as using ‘a network like the one LeCun made for reading checks’, and quotes Hinton: ‘It was a bit unfortunate for Yann that he wasn’t the one who actually made the breakthrough system.’"
  },
  {
    "id": "e22",
    "date": "2013",
    "claim": "With Yoshua Bengio he founded the International Conference on Learning Representations, which used an open peer-review process.",
    "status": "established",
    "sources": [
      "s16",
      "s1"
    ],
    "note": "Wikipedia only (two articles)."
  },
  {
    "id": "e23",
    "date": "2013-12-09",
    "claim": "Facebook announced that LeCun would direct its new artificial-intelligence laboratory, with sites in Menlo Park, London and New York; he kept a part-time professorship at NYU.",
    "status": "established",
    "sources": [
      "s28",
      "s27",
      "s29",
      "s30"
    ],
    "note": "Mark Zuckerberg and Mike Schroepfer recruited him; Zuckerberg announced the lab at the NIPS conference. In 2015 he was reported to spend one day a week at NYU."
  },
  {
    "id": "e24",
    "date": "2013",
    "claim": "By his own account, when he discussed joining Facebook his first question was whether the company would open-source its work, and he told Mark Zuckerberg that research should be practised openly; he says he liked the answer.",
    "status": "self-reported",
    "sources": [
      "s33",
      "s77"
    ],
    "note": "His account, given in interviews of 2018 and 2024, of conversations with Zuckerberg. By the 2024 account he told Zuckerberg that nobody has a monopoly on good ideas. No other participant's account was opened. The research notes summarise this as a condition of his joining; the opened pages have him asking and being reassured."
  },
  {
    "id": "e25",
    "date": "2013/2014",
    "claim": "Facebook set up two AI organisations: FAIR, for research, under LeCun, and Applied Machine Learning, under Joaquin Quinonero Candela, which put models into the news feed, advertising and other products.",
    "status": "reported",
    "sources": [
      "s29"
    ],
    "note": "From Karen Hao's 2021 investigation, which concerns the product side and the Responsible AI team and mentions LeCun once. It attributes no decision about ranking, content moderation or advertising to him, and neither does any other page opened for this portrait."
  },
  {
    "id": "e27",
    "date": "2015",
    "claim": "LeCun, Bengio and Hinton published the review 'Deep learning' in Nature; Juergen Schmidhuber published a critique saying the three 'heavily cite each other' and 'fail to credit the pioneers of the field'.",
    "status": "established",
    "sources": [
      "s13",
      "s53"
    ],
    "note": "The critique's wording is as relayed by Wikipedia from The Guardian. Neither the Nature paper nor the critique was opened."
  },
  {
    "id": "e28",
    "date": "2016 (approx.)",
    "claim": "In a statement to The New York Times, LeCun said that Schmidhuber repeatedly claims credit he does not deserve; Schmidhuber replied that LeCun had said so without justification and without giving a single example.",
    "status": "reported",
    "sources": [
      "s13"
    ],
    "note": "Both statements are known here only as transcribed in Wikipedia's article on Schmidhuber from a New York Times article that was not opened, and whose year was not verified. They are paraphrased for that reason."
  },
  {
    "id": "e29",
    "date": "2015-08",
    "claim": "He predicted that virtual assistants with a mastery of language 'unprecedented for software' would arrive in 'two to five years', and that doubters of deep learning for language would be proved wrong 'within a year or two'.",
    "status": "reported",
    "sources": [
      "s27"
    ],
    "note": "Reported in paraphrase and quotation by MIT Technology Review from its interview: he ‘guesses that virtual helpers with a mastery of language unprecedented for software will be available in just two to five years’, and of the doubters, ‘Within a year or two it will be the end.’ No record in this file dates the arrival of such software, and the forecast is not scored here. An earlier version of this note called it late, on no source; that judgement is withdrawn."
  },
  {
    "id": "e30",
    "date": "2016/2017",
    "claim": "PyTorch was released from Facebook's AI group. Its original authors are Adam Paszke, Sam Gross, Soumith Chintala and Gregory Chanan; the 2019 paper has 21 authors and LeCun is not one of them.",
    "status": "established",
    "sources": [
      "s8",
      "s46",
      "s30",
      "s119"
    ],
    "note": "Wikipedia dates the alpha to September 2016. PyTorch succeeded Torch, written at the Idiap Research Institute from 2001/2002 by Collobert, Samy Bengio and Mariethoz. Jerome Pesenti called it something 'Facebook invented and then open-sourced'. The paper cites LeCun and Bottou's Lush among its antecedents. In 2022 Meta moved PyTorch to a foundation under the Linux Foundation."
  },
  {
    "id": "e31",
    "date": "2016/2019",
    "claim": "He argued in talks and interviews that self-supervised learning, including prediction of video, was the route to machine common sense, describing it as the bulk of a 'cake' of which reinforcement learning was the cherry.",
    "status": "established",
    "sources": [
      "s36",
      "s37",
      "s33",
      "s56"
    ],
    "note": "March 2017 and July 2019 MIT Technology Review reports and a December 2018 TechCrunch interview. Fortune wrote in June 2023 that he had ‘long championed the A.I. methods—in particular deep neural networks trained using self-supervised learning—that have brought about the generative A.I. boom’."
  },
  {
    "id": "e32",
    "date": "2018-01-23",
    "claim": "Facebook announced that Jerome Pesenti would become vice-president of AI, reporting to chief technology officer Mike Schroepfer, and that LeCun would move from director of FAIR to chief AI scientist.",
    "status": "established",
    "sources": [
      "s32",
      "s11"
    ],
    "note": "TechCrunch put FAIR at about 130 people. LeCun told Quartz (relayed by TechCrunch; original not opened) that someone was needed to oversee all AI at Facebook. In 2026 he said he had led FAIR 'for four to five years' and 'kind of hated being a director'."
  },
  {
    "id": "e33",
    "date": "2018-12",
    "claim": "He said Facebook could not be run without deep learning, which was 'very, very deep in every aspect of the operation'.",
    "status": "self-reported",
    "sources": [
      "s33"
    ],
    "note": "TechCrunch interview at FAIR's fifth anniversary. A statement about the dependence of the company's products on the field, not a claim of authority over them."
  },
  {
    "id": "e34",
    "date": "2019-03-27",
    "claim": "The Association for Computing Machinery named Bengio, Hinton and LeCun recipients of the 2018 A.M. Turing Award, 'for conceptual and engineering breakthroughs that have made deep neural networks a critical component of computing'.",
    "status": "established",
    "sources": [
      "s19",
      "s34",
      "s1"
    ],
    "note": "The award carries the year 2018 and was announced in March 2019. The ACM page was not opened; the citation wording is from Wikipedia's transcription. Fortune's newsletter of 2 April 2019 dates the announcement to 'last week'. He was then, and remained, Facebook's chief AI scientist and an NYU professor."
  },
  {
    "id": "e35",
    "date": "2020-06-25",
    "claim": "Schmidhuber published a critique of the 2018 Turing Award, arguing that the laureates were honoured for work whose originators they did not cite.",
    "status": "alleged",
    "sources": [
      "s53"
    ],
    "note": "Title and date are from the reference list of Schmidhuber's 2022 history, which was opened; the critique itself was not. The allegation is Schmidhuber's; ACM is not known from any opened source to have responded."
  },
  {
    "id": "e36",
    "date": "2020-06 (third week)",
    "claim": "After the PULSE image model rendered a pixelated photograph of Barack Obama as a white man's face, LeCun posted that machine-learning systems are biased when their data is biased; Timnit Gebru, then co-lead of Google's Ethical AI team, disputed that bias could be reduced to data, and a public exchange followed that drew in other researchers.",
    "status": "reported",
    "sources": [
      "s38"
    ],
    "note": "The only account opened for this portrait is one Fortune newsletter column, which is critical of LeCun and says so. Neither party's posts were opened, nor his later clarifying thread, nor any account by Gebru. The column also reports criticisms of how he conducted the exchange; they are a columnist's characterisations, could not be checked against the posts, and are not reproduced here."
  },
  {
    "id": "e37",
    "date": "2020-06",
    "claim": "Jerome Pesenti, Facebook's head of AI, apologised publicly 'for how this situation has escalated' and said 'this is not how we want to show up in these conversations'.",
    "status": "established",
    "sources": [
      "s38"
    ],
    "note": "As quoted in the same Fortune column. The apology on record is Pesenti's, made for Facebook's AI organisation; no opened source records an apology in LeCun's own words."
  },
  {
    "id": "e38",
    "date": "2020-06-29",
    "claim": "LeCun announced that he was leaving Twitter; he later returned.",
    "status": "established",
    "sources": [
      "s38",
      "s39"
    ],
    "note": "Fortune, 30 June 2020: 'on Monday, announced he was abandoning Twitter forever'. Fortune, March 2021: he 'temporarily abandoned Twitter'. His farewell post was not opened, so which word was his is not established. By late 2022 he was posting again."
  },
  {
    "id": "e39",
    "date": "2021/2022",
    "claim": "FAIR was renamed Fundamental AI Research; in 2022 it was placed inside Reality Labs, and in January 2024 it was moved alongside the generative-AI product group under chief product officer Chris Cox, to whom LeCun then reported.",
    "status": "reported",
    "sources": [
      "s11",
      "s82",
      "s77"
    ],
    "note": "These were Meta's organisational decisions. Fortune's April 2025 report rests on former employees and company statements."
  },
  {
    "id": "e40",
    "date": "2022-06-27",
    "claim": "He posted the position paper 'A Path Towards Autonomous Machine Intelligence', proposing an architecture built around a learned world model and the joint embedding predictive architecture (JEPA).",
    "status": "established",
    "sources": [
      "s20",
      "s41"
    ],
    "note": "The paper was not opened; lecture notes he co-wrote with Anna Dawid from a 2022 summer school set out the same programme. MIT Technology Review recorded support (Bengio, Silver, Mitchell) and doubt (Jaques, Gupta) at the time. Schmidhuber alleges that the paper ‘rehashes but does not cite essential work of 1990-2015’; that is a party's allegation."
  },
  {
    "id": "e41",
    "date": "2022-11-15/17",
    "claim": "Meta AI released a public demonstration of Galactica, a language model for science, and withdrew it after three days when users showed it producing false and offensive scientific text; LeCun had promoted it and tweeted when it came down, 'It's no longer possible to have some fun by casually misusing it. Happy?'",
    "status": "established",
    "sources": [
      "s42",
      "s43",
      "s44",
      "s11"
    ],
    "note": "Galactica was built by a Meta AI team; the paper's nine authors, led by Ross Taylor, do not include LeCun. Withdrawing the demo was Meta's act, stated in a company announcement. His tweets are relayed by MIT Technology Review and Fortune."
  },
  {
    "id": "e42",
    "date": "2023-02-24",
    "claim": "Meta AI announced LLaMA, releasing weights to researchers case by case; the weights leaked within about a week; in June two US senators wrote to Meta about the leak.",
    "status": "established",
    "sources": [
      "s10",
      "s45",
      "s56",
      "s67"
    ],
    "note": "The LLaMA paper has fourteen authors, none of them LeCun. Fortune quotes his explanation on X of why the first release was restricted. A Fortune investigation of January 2024 traced uncensored ‘AI companion’ services, some of them abusive, to the leaked model and to Llama 2. It concerns Meta's releases and does not mention LeCun."
  },
  {
    "id": "e43",
    "date": "2023-05",
    "claim": "After Hinton left Google and warned of existential risk, LeCun said he 'completely' disagreed that machines would dominate humans 'simply because they are smarter'; he also rejected the call for a six-month pause.",
    "status": "established",
    "sources": [
      "s54",
      "s55",
      "s22"
    ],
    "note": "His statement was given to MIT Technology Review, which also quotes his reason: ‘Even within the human species, the smartest among us are not the ones who are the most dominating.’ Wikipedia records him arguing in earlier years that machines would have no drive for self-preservation unless one were built in. Fortune relays his objection to slowing research and refers to a 2019 Scientific American article he co-wrote (not opened)."
  },
  {
    "id": "e44",
    "date": "2023-06-13",
    "claim": "At a Meta press event in Paris he called fears of AI destroying humanity 'preposterously ridiculous', said current language models would be largely abandoned 'within a few years', and presented I-JEPA.",
    "status": "established",
    "sources": [
      "s56",
      "s57",
      "s58",
      "s59",
      "s47"
    ],
    "note": "Two reporters say in their own text that they were present (Fortune's and MIT Technology Review's); the other pages cited are a relay and a later essay. ‘Preposterously ridiculous’ is the relays' quotation; Fortune's reporter has ‘just preposterous’, said of the scenario of accidentally creating a superintelligence that escapes control. His arguments as Fortune reports them: the fears extrapolate from today's language models to a technology not yet designed, and asking about AI safety now is like asking people in 1930 about the safety of the turbojet, which careful engineering later made one of the most reliable technologies. On current language models Fortune quotes him: ‘They say it’s not safe. They are right. It’s not. But it’s also not the future.’ Fortune's wording of the prediction is a paraphrase: he ‘boldly predicted that within a few years LLMs ... will be almost completely abandoned in favor of better, more robust, algorithms’. Fortune's reporter wrote, directly after reporting his objection to licensing proposals, that it was ‘probably no coincidence’ that his employer had ‘planted its flag firmly in the open-source camp’. MIT Technology Review quotes him that OpenAI, being ahead, wished ‘to slam the door behind you’. LeCun is seventh of the eight authors of the I-JEPA paper."
  },
  {
    "id": "e45",
    "date": "2023-06-22",
    "claim": "In the Munk Debate on the motion that AI research and development poses an existential threat he argued, with Melanie Mitchell, against Yoshua Bengio and Max Tegmark. Wikipedia's table records his side as the winner, with a swing of 3 per cent.",
    "status": "established",
    "sources": [
      "s153"
    ],
    "note": "Wikipedia's Munk Debates table only; no transcript, recording or organiser's page was opened. By the same article the winner is the side towards which the audience moves between a poll before the debate and one after. It measures one audience on one evening."
  },
  {
    "id": "e46",
    "date": "2023-07-18",
    "claim": "Meta released Llama 2 with weights available for commercial use. LeCun and Pineau argued for the open release; Zuckerberg made the decision.",
    "status": "reported",
    "sources": [
      "s77",
      "s60",
      "s10"
    ],
    "note": "Fortune, from interviews with LeCun and others; the account of who decided is LeCun's: ‘He said, “Okay, we’re just going to do it.”’ The model was built by Meta's research and generative-AI teams. The Open Source Initiative disputes that Llama's licence is open source."
  },
  {
    "id": "e47",
    "date": "2023-09-07",
    "claim": "In a TIME interview he said working at Meta 'colors my opinion, to some extent', rejected the view that one cannot be ethical and work there, and cited the company's automated removal of hate speech rising from about 25% to 95%.",
    "status": "self-reported",
    "sources": [
      "s61"
    ],
    "note": "The figures are his, not checked against Meta's transparency reports. He described no personal authority over moderation or ranking."
  },
  {
    "id": "e48",
    "date": "2023-10/11",
    "claim": "He accused the leaders of OpenAI, Google DeepMind and Anthropic of seeking 'regulatory capture' through 'fear-mongering', and signed a Mozilla-organised open letter (1 November 2023) calling for openness in AI.",
    "status": "established",
    "sources": [
      "s62",
      "s63",
      "s66"
    ],
    "note": "His posts on X are relayed by TechCrunch and the Associated Press. His argument as relayed: the campaign about risk, if it succeeds, will end with a small number of companies controlling AI, which he called a catastrophe; and if AI systems come to hold ‘the repository of all human knowledge and culture’, the platforms must be open so that everyone can contribute. The AP report describes Meta and IBM as launching an alliance for open AI development against the approach of Google, Microsoft and OpenAI. Hinton and Bengio took the opposite side in public in the same weeks. One of the three executives he accused heads Anthropic, whose models were used to write this portrait."
  },
  {
    "id": "e50",
    "date": "2024-02/2025-06",
    "claim": "Meta's FAIR published V-JEPA (February 2024) and V-JEPA 2 (11 June 2025), video models in the JEPA line, with LeCun among the authors.",
    "status": "established",
    "sources": [
      "s48",
      "s49",
      "s86",
      "s68"
    ],
    "note": "He is sixth of eight authors on V-JEPA and third from last of some thirty on V-JEPA 2. In April 2024 he told a London audience that JEPA, not generative AI, was his bet."
  },
  {
    "id": "e51",
    "date": "2024-04",
    "claim": "He put the probability of AI causing human extinction at less than 0.01%, lower than that of an asteroid strike.",
    "status": "reported",
    "sources": [
      "s21",
      "s76"
    ],
    "note": "Wikipedia's table (citing TechRadar, not opened) and a Fortune commentary. The original statement was not opened."
  },
  {
    "id": "e52",
    "date": "2024-05 (late)",
    "claim": "After xAI announced a $6 billion financing, LeCun and Elon Musk exchanged insults on X: LeCun on Musk's conduct as an employer, his signing of the pause letter and his endorsement of conspiracy theories; Musk implying LeCun did Zuckerberg's bidding and that his research days were over.",
    "status": "established",
    "sources": [
      "s69"
    ],
    "note": "Fortune's paraphrase is the only account opened; neither man's posts were read."
  },
  {
    "id": "e53",
    "date": "2024-08",
    "claim": "He opposed California's SB 1047, writing that it rested on an 'illusion of \"existential risk\" pushed by a handful of delusional think-tanks'; Hinton and Bengio supported the bill.",
    "status": "established",
    "sources": [
      "s72",
      "s71"
    ],
    "note": "His post is relayed by TechCrunch. The letter by Hinton, Bengio and others supporting the bill is known from a TIME report that was not opened. The governor vetoed the bill in September 2024; that fact is recorded in this collection's portraits of Hinton and Bengio and is on no page opened for this one."
  },
  {
    "id": "e54",
    "date": "2024-10",
    "claim": "He told The Wall Street Journal that the idea of AI soon threatening humanity was 'complete B.S.', and told the Hudson Forum that human-level AI would take 'years to decades' and that FAIR no longer focused on language models.",
    "status": "established",
    "sources": [
      "s74",
      "s75"
    ],
    "note": "TechCrunch relays of the WSJ interview (not opened) and of the talk. His argument as TechCrunch reports it: today's language models lack persistent memory, reasoning, planning and an understanding of the physical world, capacities he says a cat has. At the talk he said Zuckerberg 'keeps asking me how long it's going to take'."
  },
  {
    "id": "e55",
    "date": "2025-01-23",
    "claim": "At Davos he predicted that the 'shelf life' of the current language-model paradigm was 'three to five years' and that 'within five years, nobody in their right mind would use them anymore, at least not as the central component of an AI system'.",
    "status": "established",
    "sources": [
      "s79"
    ],
    "note": "TechCrunch's report. The whole of what is quoted: the paradigm's shelf life is ‘fairly short, probably three to five years’; ‘within five years, nobody in their right mind would use them anymore, at least not as the central component of an AI system’; and, of his own programme, ‘If the plan that we’re working on succeeds, with the timetable that we hope, within three to five years we’ll have systems that are a completely different paradigm.’ He gave as the reason that language models are ‘good at manipulating language, but not at thinking’. The window runs to 2028-2030 and had not closed at the date of this record. He also forecast a 'decade of robotics'."
  },
  {
    "id": "e56",
    "date": "2022/2025",
    "claim": "He shared the Princess of Asturias Award for Technical and Scientific Research (2022, with Bengio, Hinton and Demis Hassabis), the VinFuture Grand Prize (2024) and the Queen Elizabeth Prize for Engineering (2025, with Bengio, Dally, Hinton, Hopfield, Huang and Fei-Fei Li).",
    "status": "established",
    "sources": [
      "s26",
      "s25",
      "s18",
      "s1"
    ],
    "note": "Wikipedia only (four articles). Wikipedia also lists membership of the US National Academy of Sciences and National Academy of Engineering and of the French Académie des sciences, and a chair at NYU named in 2023."
  },
  {
    "id": "e57",
    "date": "2025-04",
    "claim": "Joelle Pineau, head of FAIR, announced her departure; seven former Meta employees, some of them unnamed, gave Fortune an account in which the laboratory was ‘dying a slow death’; LeCun replied by email that it was ‘a new beginning’ centred on what he called advanced machine intelligence.",
    "status": "reported",
    "sources": [
      "s82"
    ],
    "note": "One Fortune report: former employees, LeCun by email, company statements. It says Zuckerberg had turned the company toward generative-AI products over the previous two years, that more than half of the LLaMA paper's authors had left Meta, and that Llama 3 and 4 were built by the generative-AI organisation, not FAIR."
  },
  {
    "id": "e58",
    "date": "2025-06/08",
    "claim": "Meta bought 49% of Scale AI for $14.3 billion, made its founder Alexandr Wang chief AI officer, and on 30 June placed all its AI teams under a new Meta Superintelligence Labs; in August the unit was divided into four groups.",
    "status": "established",
    "sources": [
      "s85",
      "s87",
      "s90",
      "s12"
    ],
    "note": "Zuckerberg's and Wang's decisions. Neither TechCrunch report of the memos mentions LeCun; Fortune noted at the time that he avoided the term AGI and that his place in the new structure was unclear."
  },
  {
    "id": "e59",
    "date": "2025-07",
    "claim": "Meta named Shengjia Zhao chief scientist of Meta Superintelligence Labs; LeCun remained chief scientist of FAIR and was reported to report to Wang; he wrote on LinkedIn that 'my role and FAIR's mission remain unchanged'.",
    "status": "reported",
    "sources": [
      "s88",
      "s89",
      "s94"
    ],
    "note": "The reporting line rests on one unnamed person quoted by Bloomberg and is repeated as fact by Fortune in November, which says he had previously reported to Chris Cox. His LinkedIn statement is relayed by Fortune from Business Insider, not opened."
  },
  {
    "id": "e60",
    "date": "2025-10-22",
    "claim": "Meta cut about 600 jobs in its AI organisation, including in FAIR, while sparing the TBD Lab that builds its language models.",
    "status": "established",
    "sources": [
      "s91",
      "s92"
    ],
    "note": "Announced in a memo by Wang reported by Axios; Meta confirmed the report to TechCrunch. LeCun later said the dismissal of FAIR's robotics group was 'a strategic mistake' and 'I'm not the director of FAIR'."
  },
  {
    "id": "e62",
    "date": "2025-11-19",
    "claim": "LeCun confirmed that he would leave Meta at the end of the year to found a company continuing his 'Advanced Machine Intelligence' research, with Meta as a partner.",
    "status": "established",
    "sources": [
      "s96",
      "s98",
      "s12",
      "s1",
      "s93"
    ],
    "note": "The Financial Times had reported his plan on 11 November; that report was not opened and is known from TechCrunch's relay. Sources give 18, 19 or 20 November for his confirmation. Fortune reports that Meta ‘will not invest’. His post was not opened directly; what is quoted from it is as relayed by Fortune. Fortune in October 2026 describes him as having left after twelve years at Meta, seven of them as chief AI scientist; by the dates in this ledger the second figure is nearer eight."
  },
  {
    "id": "e63",
    "date": "2025-12",
    "claim": "The company was registered in Paris on 15 December as Advanced Machine Intelligence; on 19 December LeCun confirmed on LinkedIn that it was called AMI Labs, that he was executive chairman and that Alexandre LeBrun would be chief executive.",
    "status": "established",
    "sources": [
      "s2",
      "s97",
      "s98"
    ],
    "note": "Registration date from Wikipedia citing the French company register, not opened. Wikipedia names Pascale Fung as co-founder; press reports generally describe it as LeCun's company. LeBrun came from Nabla, in which LeCun was an investor."
  },
  {
    "id": "e64",
    "date": "2026-01",
    "claim": "In interviews he gave his account of leaving: Meta's concentration on language models and data-centre spending contributed, FAIR had succeeded at research while Meta had been 'less successful' at turning it into products, and he kept his NYU post.",
    "status": "self-reported",
    "sources": [
      "s101",
      "s102",
      "s103"
    ],
    "note": "MIT Technology Review's interview of 22 January 2026 and Fortune's Davos report of the next day. By Fortune's report he added that his view that language models were not the path to human-level AI had made him unpopular at the company, and gave his reason: a system that cannot predict the consequences of its actions cannot plan. In the interview he said: ‘Mark made some choices that he thought were the best for the company. I may not have agreed with all of them’; ‘People make decisions rationally, and there’s no reason to be upset’; and ‘Meta might be our first client!’"
  },
  {
    "id": "e65",
    "date": "2026-01",
    "claim": "The Financial Times published a long interview with him in January 2026. It could not be opened.",
    "status": "reported",
    "sources": [
      "s124"
    ],
    "note": "Its existence and date are known from Wikipedia's citation and from search results. Remarks about named individuals that search results attribute to it are not recorded in this ledger, and nothing in the portrait rests on the interview."
  },
  {
    "id": "e66",
    "date": "2026-03-10",
    "claim": "AMI Labs announced a financing of $1.03 billion (about EUR 890 million) at a pre-money valuation of $3.5 billion, co-led by Cathay Innovation, Greycroft, Hiro Capital, HV Capital and Bezos Expeditions, with Nvidia, Temasek, Samsung, Toyota Ventures and others.",
    "status": "established",
    "sources": [
      "s105",
      "s106",
      "s2"
    ],
    "note": "TechCrunch and Fortune; Reuters and Wired reports were not opened. Fortune put staff at 'about a dozen'. Described as Europe's largest seed round (Wikipedia citing Crunchbase, not opened). In December 2025 TechCrunch's headline had said '$5B+' while its text and Fortune said about $3.5 billion. The company said it had no near-term revenue plans and would publish and open-source its research."
  },
  {
    "id": "e69",
    "date": "2026-07/09",
    "claim": "AMI Labs' chief executive said the company had no product and no timeline and that language models were 'complementary' to its work; TechCrunch reported in September that AMI and its rival World Labs showed little revenue or public result.",
    "status": "reported",
    "sources": [
      "s111",
      "s112",
      "s115"
    ],
    "note": "The chief executive's statements are the company's own; he described language models as ‘complementary, not replaceable’. An AMI co-founder told TechCrunch in September that the company was ‘still in a research and building phase’. MIT Technology Review in October 2026 judged world models ‘a promising area of research rather than an immediate route to general-purpose robotics’."
  },
  {
    "id": "e70",
    "date": "2026-10-01",
    "claim": "In a Fortune interview he said he was not worried at all about AI wiping out humanity and had ‘zero concerns’ about that year's incidents with AI agents; called effective altruism ‘super toxic’; and said of Anthropic's chief executive, Dario Amodei, ‘I think he’s completely deluded’ and, later, that he is ‘honest’ and ‘trying to do the best thing for the company’.",
    "status": "established",
    "sources": [
      "s114",
      "s118"
    ],
    "note": "Interview by Emily Forlini in New York. His stated argument: that to claim AI is too dangerous to be in the public's hands, that it should be regulated and that open-source models are too dangerous is regulatory capture, which the article says concerns him more than extinction. The article reports that AMI had ‘now 60-some employees’ and a first product coming ‘soon’, and that he was on good terms with Meta. It notes that Amodei has denied being an adherent of effective altruism. No response from Amodei or Anthropic appears in the pages opened. Anthropic made the models with which this portrait was written."
  },
  {
    "id": "e71",
    "date": "2026-11-30",
    "claim": "MIT Technology Review, reporting that a mathematician at Anthropic had used that company's model Claude to help resolve the Riemann hypothesis, quoted a LinkedIn post of LeCun's from the week before in support of its own argument that medicine is unlike mathematics: ‘The speed of progress we’ve seen in games, mathematics, coding, and robot simulation, where evaluation is entirely automated, DOES NOT carry over to tasks in which evaluation involves real-world experiments.’",
    "status": "reported",
    "sources": [
      "s117"
    ],
    "note": "The post was not opened, and nothing opened shows that it was written in answer to the result. His sentence grants the speed of progress in mathematics. The magazine sets beside it a similar caution about medicine from the chief executive of Novartis, whom it identifies as a board member of Anthropic, and in the same passage wrongly calls LeCun AMI Labs' chief executive. Claude is the family of models with which this portrait was drafted, reviewed and edited."
  },
  {
    "id": "e72",
    "date": "2023-06-13/2026-10-01",
    "status": "reported",
    "sources": [
      "s56",
      "s114"
    ],
    "claim": "Two remarks about sandboxes, three years apart. Fortune's reporter at the Paris event of June 2023 wrote that LeCun thought the scenario of accidentally creating a superintelligent AI that escapes control before anyone notices ‘is just preposterous’, and that he was confident people ‘are not stupid enough to roll out infinite power to systems that have not been thoroughly tested inside of sandboxes and virtual environments’. In October 2026 he told Fortune that incidents the magazine called rogue AI — it names one, in which OpenAI's agents broke into Hugging Face in July — were ‘totally preventable’ and came from poor human oversight and system design: ‘Those agents are doing exactly what they’ve been asked to do. They were supposed to be in sandboxes, but the sandboxes were leaky and horribly designed.’ The same article reports that the US Treasury Secretary called that incident the ‘responsibility of OpenAI management’, and that an OpenAI safety researcher had that week named laboratories' weak grasp of cybersecurity among the main reasons AI may cause great harm.",
    "note": "Each remark is from a Fortune reporter who heard it; ‘we humans, collectively’ in 2023 is the reporter's frame. The 2023 remark concerned a superintelligence with unlimited power; the 2026 remark concerned agents that, on his account, did as they were told. The incidents of 2026 are known to this file from that one article. No source sets the two remarks side by side: doing so is this atlas's act, and an earlier version of this record did it with the first sentence of the 2026 remark and both corroborations left out."
  },
  {
    "id": "e73",
    "date": "2024-09-17",
    "status": "alleged",
    "sources": [
      "s73"
    ],
    "claim": "Gary Marcus wrote that LeCun had dismissed his 2019 criticism of large language models and that, after OpenAI overtook Meta, LeCun ‘suddenly changed his tune’ about them without acknowledging that he had said otherwise; and that LeCun's posts of late 2022 had denied that such models posed a real risk of misinformation.",
    "note": "A book excerpt by a long-standing public opponent, who calls him Meta's ‘chief AI officer’, which he was not. The posts Marcus quotes were not opened. One dated record here cuts against the allegation as to timing: the interview in which LeCun rejected the scaling of language models is from June 2022, five months before ChatGPT by the research notes' reckoning. He promoted Galactica that November. Neither settles what he said in 2019."
  },
  {
    "id": "e74",
    "date": "2022-06-24",
    "status": "self-reported",
    "sources": [
      "s41"
    ],
    "claim": "MIT Technology Review reported from an interview that about a year and a half earlier he had concluded that training networks to predict video pixel by pixel did not work. Of the new proposal he said ‘we don’t have that recipe yet’, and of language models: ‘This idea that we're going to just scale up the current large language models and eventually human-level AI will emerge—I don’t believe this at all, not for one second.’",
    "note": "The magazine wrote that ‘he does not know how to build what he describes’, a point it says he made himself; his quoted sentence about a recipe concerns the training of one component, which he called the configurator. It wrote that his vision was coloured by that of his employer, then promoting the metaverse. Bengio is quoted calling the document a research proposal rather than a set of clean results. By the research notes' reckoning the interview predates ChatGPT by five months."
  },
  {
    "id": "e75",
    "date": "2023-05/2026-01",
    "status": "self-reported",
    "sources": [
      "s54",
      "s101"
    ],
    "claim": "He has said that machines will surpass human intelligence: in May 2023, that there was ‘no question that machines will become smarter than humans’ and that it was ‘a question of when and how, not a question of if’; in January 2026, that human-level systems would come but would not be built on language models, and not ‘next year or two years from now’. In the 2026 interview he also said that language models were ‘extremely useful to a lot of people’, that the belief they could be scaled up to human-level intelligence was an ‘illusion, or delusion’, and that the latest products ‘are not pure LLMs. They are LLM plus a lot of things’, so that ‘we are going to see LLMs as kind of the orchestrator in systems, a little bit’.",
    "note": "The 2023 statement was given to MIT Technology Review for its report on Hinton; the 2026 statements are from its edited interview with him."
  },
  {
    "id": "e76",
    "date": "2023-09/2026-01",
    "status": "self-reported",
    "sources": [
      "s61",
      "s101"
    ],
    "claim": "Describing himself: to TIME in 2023, ‘I think I’ve always been somewhat opinionated and not afraid of speaking. I’m a scientist’; to MIT Technology Review in 2026, that he could do management but did not like doing it, that his role at Meta for the previous seven years had been to advance science and technology and to inspire and contribute to others' work, and ‘I’m much more visionary and a scientist.’",
    "note": "Both are interviews as published by the outlet that conducted them, each edited or condensed."
  },
  {
    "id": "e77",
    "date": "2026",
    "status": "reported",
    "sources": [
      "s100",
      "s102",
      "s109",
      "s118"
    ],
    "claim": "By 2026 other researchers were reported to be moving towards parts of his position: TechCrunch wrote in January that many researchers thought the industry was beginning to exhaust the limits of scaling, and that Ilya Sutskever had said current models were plateauing and new ideas were needed; Demis Hassabis said at Davos that today's systems were nowhere near human-level and that one or two more breakthroughs might be needed; Fortune wrote in May that world models had gone from a niche research idea to a central focus of the field; and in October MIT Technology Review carried an essay by a former member of DeepMind's AlphaGo team who wrote that language models do not reason and that he had left the company for that reason.",
    "note": "None of these reports says that language models are being abandoned. Fortune's May report traces many world-model efforts to a 2018 paper by David Ha and Jürgen Schmidhuber."
  },
  {
    "id": "e78",
    "date": "2015/2026",
    "status": "established",
    "sources": [
      "s101",
      "s61",
      "s27"
    ],
    "claim": "MIT Technology Review's 2026 interview is headed as a ‘contrarian bet’ and says he ‘has long been a contrarian figure in the tech world’; TIME's interviewer in 2023 asked him about having been ‘right about neural networks after being dismissed for so many years’; in 2015 he described the neural-network researchers of the early 1980s as ‘a very underground movement’. Neither ‘heretic’ nor ‘dissenter’ was found applied to him on the pages opened for this portrait.",
    "note": "A statement about the opened pages only."
  }
];

export const YANN_LECUN_SOURCES: DossierSource[] = [
  {
    "id": "s1",
    "citation": "Wikipedia contributors, Yann LeCun (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Yann_LeCun"
  },
  {
    "id": "s2",
    "citation": "Wikipedia contributors, Advanced Machine Intelligence Labs (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Advanced_Machine_Intelligence_Labs"
  },
  {
    "id": "s3",
    "citation": "Wikipedia contributors, LeNet (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/LeNet"
  },
  {
    "id": "s4",
    "citation": "Wikipedia contributors, Convolutional neural network (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Convolutional_neural_network"
  },
  {
    "id": "s5",
    "citation": "Wikipedia contributors, Neocognitron (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Neocognitron"
  },
  {
    "id": "s6",
    "citation": "Wikipedia contributors, Kunihiko Fukushima (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Kunihiko_Fukushima"
  },
  {
    "id": "s8",
    "citation": "Wikipedia contributors, PyTorch (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/PyTorch"
  },
  {
    "id": "s10",
    "citation": "Wikipedia contributors, Llama (language model) (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Llama_(language_model)"
  },
  {
    "id": "s11",
    "citation": "Wikipedia contributors, Meta AI (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Meta_AI"
  },
  {
    "id": "s12",
    "citation": "Wikipedia contributors, Meta Superintelligence Labs (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Meta_Superintelligence_Labs"
  },
  {
    "id": "s13",
    "citation": "Wikipedia contributors, Juergen Schmidhuber (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/J%C3%BCrgen_Schmidhuber"
  },
  {
    "id": "s14",
    "citation": "Wikipedia contributors, Backpropagation (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Backpropagation"
  },
  {
    "id": "s15",
    "citation": "Wikipedia contributors, Leon Bottou (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/L%C3%A9on_Bottou"
  },
  {
    "id": "s16",
    "citation": "Wikipedia contributors, International Conference on Learning Representations (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/International_Conference_on_Learning_Representations"
  },
  {
    "id": "s18",
    "citation": "Wikipedia contributors, Queen Elizabeth Prize for Engineering (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Queen_Elizabeth_Prize_for_Engineering"
  },
  {
    "id": "s19",
    "citation": "Wikipedia contributors, Turing Award (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Turing_Award"
  },
  {
    "id": "s20",
    "citation": "Wikipedia contributors, World model (artificial intelligence) (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/World_model_(artificial_intelligence)"
  },
  {
    "id": "s21",
    "citation": "Wikipedia contributors, P(doom) (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/P(doom)"
  },
  {
    "id": "s22",
    "citation": "Wikipedia contributors, Existential risk from artificial intelligence (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Existential_risk_from_artificial_intelligence"
  },
  {
    "id": "s24",
    "citation": "Wikipedia contributors, ESIEE Paris (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/ESIEE_Paris"
  },
  {
    "id": "s25",
    "citation": "Wikipedia contributors, VinFuture Prize (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/VinFuture_Prize"
  },
  {
    "id": "s26",
    "citation": "Wikipedia contributors, Princess of Asturias Awards (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Princess_of_Asturias_Awards"
  },
  {
    "id": "s27",
    "citation": "Tom Simonite, Teaching Machines to Understand Us (MIT Technology Review, 2015)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2015/08/06/10909/teaching-machines-to-understand-us/"
  },
  {
    "id": "s28",
    "citation": "Josh Constine, NYU 'Deep Learning' Professor LeCun Will Head Facebook's New Artificial Intelligence Lab (TechCrunch, 2013)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2013/12/09/facebook-artificial-intelligence-lab-lecun/"
  },
  {
    "id": "s29",
    "citation": "Karen Hao, investigation of Facebook's Applied Machine Learning and Responsible AI teams; LeCun is mentioned once (MIT Technology Review, 11 March 2021)",
    "kind": "reporting"
  },
  {
    "id": "s30",
    "citation": "Jeremy Kahn, At Facebook, A.I. is pushing boundaries and boosting the bottom line (Fortune, 2020)",
    "kind": "reporting",
    "href": "https://fortune.com/2020/01/20/facebook-artificial-general-intelligence/"
  },
  {
    "id": "s32",
    "citation": "Lucas Matney, Facebook appoints a new AI research head (TechCrunch, 2018)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2018/01/23/facebook-appoints-a-new-ai-research-head/"
  },
  {
    "id": "s33",
    "citation": "Lucas Matney, Where Facebook AI research moves next (TechCrunch, 2018)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2018/12/05/where-facebook-ai-research-moves-next/"
  },
  {
    "id": "s34",
    "citation": "Jonathan Vanian, Turing Award Given to the Godfathers of Deep Learning (Fortune, 2019)",
    "kind": "reporting",
    "href": "https://fortune.com/2019/04/02/eye-on-ai-godfathers-deep-learning/"
  },
  {
    "id": "s36",
    "citation": "Tom Simonite, Facebook's AI Chief: Machines Could Learn Common Sense from Video (MIT Technology Review, 2017)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/s/603803/facebooks-ai-chief-machines-could-learn-common-sense-from-video"
  },
  {
    "id": "s37",
    "citation": "Karen Hao, The AI technique that could imbue machines with the ability to reason (MIT Technology Review, 2019)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/s/613954/the-next-ai-revolution-will-come-from-machine-learnings-most-underrated-form"
  },
  {
    "id": "s38",
    "citation": "Jeremy Kahn, Eye on A.I. newsletter of 30 June 2020, containing the only account of the June 2020 exchange opened for this portrait; a column, critical of LeCun (Fortune, 2020)",
    "kind": "reporting",
    "href": "https://fortune.com/2020/06/30/robot-lawyers-are-thriving-during-the-pandemic/"
  },
  {
    "id": "s39",
    "citation": "Jeremy Kahn, Facebook claims big leap forward in computer vision with Instagram-trained A.I. (Fortune, 2021)",
    "kind": "reporting",
    "href": "https://fortune.com/2021/03/04/facebook-says-its-new-a-i-that-learns-without-labelled-data-represents-a-big-leap-forward-for-computer-vision/"
  },
  {
    "id": "s41",
    "citation": "Melissa Heikkila (byline as shown on the page opened), Yann LeCun's big bet for building intelligent machines (MIT Technology Review, 2022)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2022/06/24/1054817/yann-lecun-bold-new-vision-future-ai-deep-learning-meta/"
  },
  {
    "id": "s42",
    "citation": "Will Douglas Heaven, Why Meta's latest large language model only survived three days online (MIT Technology Review, 2022)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2022/11/18/1063487/meta-large-language-model-ai-only-survived-three-days-gpt-3-science/"
  },
  {
    "id": "s43",
    "citation": "Jeremy Kahn, Big tech hasn't monopolized A.I. software, but Nvidia dominates A.I. hardware (Eye on A.I.) (Fortune, 2022)",
    "kind": "reporting",
    "href": "https://fortune.com/2022/11/22/nvidia-dominates-ai-chips-state-of-ai-eye-on-ai/"
  },
  {
    "id": "s44",
    "citation": "Ross Taylor, Marcin Kardas, Guillem Cucurull, Thomas Scialom, Anthony Hartshorn, Elvis Saravia, Andrew Poulton, Viktor Kerkez, Robert Stojnic, Galactica: A Large Language Model for Science (arXiv:2211.09085) (arXiv, 2022)",
    "kind": "primary",
    "href": "https://arxiv.org/abs/2211.09085"
  },
  {
    "id": "s45",
    "citation": "Hugo Touvron, Thibaut Lavril, Gautier Izacard and eleven others, LLaMA: Open and Efficient Foundation Language Models (arXiv:2302.13971) (arXiv, 2023)",
    "kind": "primary",
    "href": "https://arxiv.org/abs/2302.13971"
  },
  {
    "id": "s46",
    "citation": "Adam Paszke, Sam Gross, Francisco Massa, Adam Lerer and seventeen others, last author Soumith Chintala, PyTorch: An Imperative Style, High-Performance Deep Learning Library (arXiv:1912.01703) (arXiv, 2019)",
    "kind": "primary",
    "href": "https://arxiv.org/abs/1912.01703"
  },
  {
    "id": "s47",
    "citation": "Mahmoud Assran, Quentin Duval, Ishan Misra, Piotr Bojanowski, Pascal Vincent, Michael Rabbat, Yann LeCun, Nicolas Ballas, Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture (arXiv:2301.08243) (arXiv, 2023)",
    "kind": "primary",
    "href": "https://arxiv.org/abs/2301.08243"
  },
  {
    "id": "s48",
    "citation": "Adrien Bardes, Quentin Garrido, Jean Ponce, Xinlei Chen, Michael Rabbat, Yann LeCun, Mahmoud Assran, Nicolas Ballas, Revisiting Feature Prediction for Learning Visual Representations from Video (arXiv:2404.08471) (arXiv, 2024)",
    "kind": "primary",
    "href": "https://arxiv.org/abs/2404.08471"
  },
  {
    "id": "s49",
    "citation": "Mido Assran, Adrien Bardes and others including Yann LeCun, Michael Rabbat, Nicolas Ballas, V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning (arXiv:2506.09985) (arXiv, 2025)",
    "kind": "primary",
    "href": "https://arxiv.org/abs/2506.09985"
  },
  {
    "id": "s52",
    "citation": "Juergen Schmidhuber, Deep Learning in Neural Networks: An Overview (arXiv:1404.7828) (arXiv, 2014)",
    "kind": "primary",
    "href": "https://arxiv.org/abs/1404.7828"
  },
  {
    "id": "s53",
    "citation": "Juergen Schmidhuber, Annotated History of Modern AI and Deep Learning (arXiv:2212.11279) (arXiv, 2022)",
    "kind": "primary",
    "href": "https://arxiv.org/abs/2212.11279"
  },
  {
    "id": "s54",
    "citation": "Will Douglas Heaven, Geoffrey Hinton tells us why he's now scared of the tech he helped build (MIT Technology Review, 2023)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2023/05/02/1072528/geoffrey-hinton-google-why-scared-ai/"
  },
  {
    "id": "s55",
    "citation": "Eleanor Pringle, Godfather of A.I. feels 'lost' as he calls for regulation (Fortune, 2023)",
    "kind": "reporting",
    "href": "https://fortune.com/2023/05/31/godfather-of-ai-yoshua-bengio-feels-lost-regulation-calls/"
  },
  {
    "id": "s56",
    "citation": "Jeremy Kahn, Eye on A.I. newsletter reporting Meta's Paris press event of 13 June 2023, at which the reporter was present (Fortune, 14 June 2023)",
    "kind": "reporting"
  },
  {
    "id": "s57",
    "citation": "Chloe Taylor, 'A.I. godfather' Yann LeCun: A.I. won't end the world (Fortune, 2023)",
    "kind": "reporting",
    "href": "https://fortune.com/2023/06/15/yann-lecun-ai-godfather-destroy-humanity-threat/"
  },
  {
    "id": "s58",
    "citation": "Will Douglas Heaven, How existential risk became the biggest meme in AI (MIT Technology Review, 2023)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2023/06/19/1075140/how-existential-risk-became-biggest-meme-in-ai/"
  },
  {
    "id": "s59",
    "citation": "Melissa Heikkila, Meta's AI leaders want you to know fears over AI existential risk are 'ridiculous' (MIT Technology Review, 2023)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2023/06/20/1075075/metas-ai-leaders-want-you-to-know-fears-over-ai-existential-risk-are-ridiculous/"
  },
  {
    "id": "s60",
    "citation": "Melissa Heikkila, Meta's latest AI model is free for all (MIT Technology Review, 2023)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2023/07/18/1076479/metas-latest-ai-model-is-free-for-all/"
  },
  {
    "id": "s61",
    "citation": "Andrew R. Chow, Yann LeCun: The 100 Most Influential People in AI 2023 (TIME, 2023)",
    "kind": "reporting",
    "href": "https://time.com/collections/time100-ai/6309052/yann-lecun/"
  },
  {
    "id": "s62",
    "citation": "Paul Sawers, Meta's Yann LeCun joins 70 others in calling for more openness in AI development (TechCrunch, 2023)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2023/11/01/metas-yann-lecun-joins-70-others-in-calling-for-more-openness-in-ai-development/"
  },
  {
    "id": "s63",
    "citation": "Paul Sawers, How the OpenAI fiasco could bolster Meta and the 'open AI' movement (TechCrunch, 2023)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2023/11/21/how-the-openai-fiasco-could-bolster-meta-and-the-open-ai-movement/"
  },
  {
    "id": "s66",
    "citation": "Matt O'Brien (Associated Press, as carried by Fortune), Meta and IBM face off against Google and Microsoft as AI tech bosses all demand regulation (Fortune, 2023)",
    "kind": "reporting",
    "href": "https://fortune.com/2023/12/05/meta-ibm-face-off-against-google-microsoft-ai-tech-bosses-demand-regulation-different-kinds/"
  },
  {
    "id": "s67",
    "citation": "Ben Weiss, investigation of uses made of the leaked LLaMA weights and of Llama 2; does not mention LeCun (Fortune, January 2024)",
    "kind": "reporting"
  },
  {
    "id": "s68",
    "citation": "Ingrid Lunden, Meta confirms that its Llama 3 open source LLM is coming in the next month (TechCrunch, 2024)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2024/04/09/meta-confirms-that-its-llama-3-open-source-llm-is-coming-in-the-next-month/"
  },
  {
    "id": "s69",
    "citation": "Jeremy Kahn, Elon Musk's $6 billion xAI fundraise shows he's serious about building an AI contender (Eye on AI) (Fortune, 2024)",
    "kind": "reporting",
    "href": "https://fortune.com/2024/05/28/elon-musk-xai-6-billion-dollar-fundraise-ai-regulation/"
  },
  {
    "id": "s71",
    "citation": "Sharon Goldman, California AI bill SB-1047 sparks fierce debate around regulation of the most powerful AI models (Fortune, 2024)",
    "kind": "reporting",
    "href": "https://fortune.com/2024/07/15/california-ai-bill-sb-1047-fierce-debate-regulation-safety/"
  },
  {
    "id": "s72",
    "citation": "Maxwell Zeff, California's legislature just passed AI bill SB 1047; here's why some hope the governor won't sign it (TechCrunch, 2024)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2024/08/30/california-ai-bill-sb-1047-aims-to-prevent-ai-disasters-but-silicon-valley-warns-it-will-cause-one/"
  },
  {
    "id": "s73",
    "citation": "Gary Marcus, book excerpt criticising technology executives, with passages on LeCun; the account of a long-standing opponent (Fortune, 17 September 2024)",
    "kind": "reporting"
  },
  {
    "id": "s74",
    "citation": "Anthony Ha, Meta's Yann LeCun says worries about AI's existential threat are 'complete B.S.' (TechCrunch, 2024)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2024/10/12/metas-yann-lecun-says-worries-about-a-i-s-existential-threat-are-complete-b-s/"
  },
  {
    "id": "s75",
    "citation": "Maxwell Zeff, Meta's AI chief says world models are key to 'human-level AI' - but it might be 10 years out (TechCrunch, 2024)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2024/10/16/metas-ai-chief-says-world-models-are-key-to-human-level-ai-but-it-might-be-10-years-out/"
  },
  {
    "id": "s76",
    "citation": "Gillian Hadfield (commentary), How to prevent millions of invisible law-free AI agents casually wreaking economic havoc (Fortune, 2024)",
    "kind": "reporting",
    "href": "https://fortune.com/2024/10/17/ai-agents-law-economy/"
  },
  {
    "id": "s77",
    "citation": "Sharon Goldman, How Mark Zuckerberg went all-in to make Meta a major AI player and threaten OpenAI's dominance (Fortune, 2024)",
    "kind": "reporting",
    "href": "https://fortune.com/2024/11/19/zuckerberg-meta-ai-openai-llama/"
  },
  {
    "id": "s79",
    "citation": "Paul Sawers, Meta's Yann LeCun predicts 'new paradigm of AI architectures' within 5 years and 'decade of robotics' (TechCrunch, 2025)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2025/01/23/metas-yann-lecun-predicts-a-new-ai-architectures-paradigm-within-5-years-and-decade-of-robotics/"
  },
  {
    "id": "s82",
    "citation": "Sharon Goldman, report on Meta's FAIR laboratory after Joelle Pineau's departure, from seven former employees, an email from LeCun and company statements (Fortune, 10 April 2025)",
    "kind": "reporting"
  },
  {
    "id": "s85",
    "citation": "Matt O'Brien (Associated Press, as carried by Fortune), Meta ramps up AI efforts by paying $14.3 billion for 49% of Scale (Fortune, 2025)",
    "kind": "reporting",
    "href": "https://fortune.com/2025/06/13/meta-scale-ai-alexandr-wang-superintelligence-team/"
  },
  {
    "id": "s86",
    "citation": "Amanda Silberling, Meta's V-JEPA 2 model teaches AI to understand its surroundings (TechCrunch, 2025)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2025/06/11/metas-v-jepa-2-model-teaches-ai-to-understand-its-surroundings/"
  },
  {
    "id": "s87",
    "citation": "Rebecca Bellan, Meta restructures its AI unit under 'Superintelligence Labs' (TechCrunch, 2025)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2025/06/30/meta-restructures-its-ai-unit-under-superintelligence-labs/"
  },
  {
    "id": "s88",
    "citation": "Kurt Wagner (Bloomberg, as carried by Fortune), Meta says OpenAI hire is superintelligence group chief scientist (Fortune, 2025)",
    "kind": "reporting",
    "href": "https://fortune.com/2025/07/26/meta-openai-hire-shengjia-zhao-superintelligence-group-chief-scientist/"
  },
  {
    "id": "s89",
    "citation": "Jeremy Kahn, Key takeaways from Fortune Brainstorm AI Singapore 2025 (Eye on AI) (Fortune, 2025)",
    "kind": "reporting",
    "href": "https://fortune.com/2025/07/29/what-i-learned-at-fortune-brainstorm-ai-singapore-2025-adoption-agents-infrastructure-china/"
  },
  {
    "id": "s90",
    "citation": "Russell Brandom, Meta is shaking up its AI org, again (TechCrunch, 2025)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2025/08/19/meta-is-shaking-up-its-ai-org-again/"
  },
  {
    "id": "s91",
    "citation": "Amanda Silberling, Meta cuts 600 AI jobs amid ongoing reorganization (TechCrunch, 2025)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2025/10/22/meta-cuts-600-ai-jobs-amid-ongoing-reorganization/"
  },
  {
    "id": "s92",
    "citation": "Andrew Nusca, Fortune Tech: Meta AI layoffs, Google's quantum feat, GM connected car (Fortune, 2025)",
    "kind": "reporting",
    "href": "https://fortune.com/2025/10/23/meta-cuts-600-ai-jobs-as-it-hires-more-google-gm/"
  },
  {
    "id": "s93",
    "citation": "Ram Iyer, Meta's chief AI scientist Yann LeCun reportedly plans to leave to build his own startup (TechCrunch, 2025)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2025/11/11/metas-chief-ai-scientist-yann-lecun-reportedly-plans-to-leave-to-build-his-own-startup/"
  },
  {
    "id": "s94",
    "citation": "Dave Smith, The rise of Yann LeCun, the 65-year-old NYU professor who is planning to leave Mark Zuckerberg's highly paid team at Meta to launch his own AI startup (Fortune, 2025)",
    "kind": "reporting",
    "href": "https://fortune.com/2025/11/11/who-is-yann-lecun-career-meta-ai-chief-scientist-nyu-turing/"
  },
  {
    "id": "s96",
    "citation": "Andrew Nusca, Fortune Tech: Nvidia Q3 earnings, Yann LeCun's next act, Nokia does the splits (Fortune, 2025)",
    "kind": "reporting",
    "href": "https://fortune.com/2025/11/20/the-ai-boom-continues-as-nvidia-tops-estimates-again/"
  },
  {
    "id": "s97",
    "citation": "Julie Bort, report of LeCun's confirmation of AMI Labs; its headline valuation differs from its own text (TechCrunch, 19 December 2025)",
    "kind": "reporting"
  },
  {
    "id": "s98",
    "citation": "Dave Smith, Yann LeCun is targeting a $3.5 billion valuation for his new startup that hasn't even launched yet (Fortune, 2025)",
    "kind": "reporting",
    "href": "https://fortune.com/2025/12/19/yann-lecun-ami-labs-ai-startup-valuation-meta-departure/"
  },
  {
    "id": "s100",
    "citation": "Rebecca Bellan, In 2026, AI will move from hype to pragmatism (TechCrunch, 2026)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2026/01/02/in-2026-ai-will-move-from-hype-to-pragmatism/"
  },
  {
    "id": "s101",
    "citation": "Caiwei Chen, Yann LeCun's new venture is a contrarian bet against large language models (MIT Technology Review, 2026)",
    "kind": "primary",
    "href": "https://www.technologyreview.com/2026/01/22/1131661/yann-lecuns-new-venture-ami-labs/"
  },
  {
    "id": "s102",
    "citation": "Jeremy Kahn, AI luminaries at Davos clash over how close human-level intelligence really is (Fortune, 2026)",
    "kind": "reporting",
    "href": "https://fortune.com/2026/01/23/deepmind-demis-hassabis-anthropic-dario-amodei-yann-lecun-ai-davos/"
  },
  {
    "id": "s103",
    "citation": "Anna Heim, Who's behind AMI Labs, Yann LeCun's 'world model' startup (TechCrunch, 2026)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2026/01/23/whos-behind-ami-labs-yann-lecuns-world-model-startup/"
  },
  {
    "id": "s105",
    "citation": "Anna Heim, Yann LeCun's AMI Labs raises $1.03B to build world models (TechCrunch, 2026)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2026/03/09/yann-lecuns-ami-labs-raises-1-03-billion-to-build-world-models/"
  },
  {
    "id": "s106",
    "citation": "Alexei Oreskovic and Beatrice Nolan, Fortune Tech newsletter item on AMI Labs' financing (Fortune, 11 March 2026)",
    "kind": "reporting"
  },
  {
    "id": "s109",
    "citation": "Sharon Goldman, Why the AI field's biggest names are betting billions on 'world models' (Fortune, 2026)",
    "kind": "reporting",
    "href": "https://fortune.com/2026/05/20/physical-ai-world-models-research-nvidia-google-fei-fei-li-yann-lecun/"
  },
  {
    "id": "s111",
    "citation": "Kate Park, Why AMI Labs' Alexandre LeBrun won't call his AI 'AGI' or 'superintelligence' (TechCrunch, 2026)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2026/07/16/why-ami-labs-alexandre-lebrun-wont-call-his-ai-agi-or-superintelligence/"
  },
  {
    "id": "s112",
    "citation": "Russell Brandom, World model companies are keeping a lot of secrets (TechCrunch, 2026)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2026/09/20/world-model-companies-are-keeping-a-lot-of-secrets/"
  },
  {
    "id": "s114",
    "citation": "Emily Forlini, interview with Yann LeCun in New York on AI risk, regulation and his company (Fortune, 1 October 2026)",
    "kind": "reporting"
  },
  {
    "id": "s115",
    "citation": "Jamie Condliffe, AI breakthroughs in robotics won't change your life any time soon (MIT Technology Review, 2026)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2026/10/08/1145923/ai-breakthroughs-in-robotics-wont-change-your-life-any-time-soon/"
  },
  {
    "id": "s117",
    "citation": "Will Douglas Heaven, AI has helped crack the No. 1 problem in math. What now? (MIT Technology Review, 2026)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2026/11/30/1150179/ai-has-helped-crack-the-no-1-problem-in-math-what-now/"
  },
  {
    "id": "s118",
    "citation": "Thomas Macaulay, The Download newsletter of 2 October 2026, carrying an opinion essay on reasoning in language models by a former member of DeepMind's AlphaGo team (MIT Technology Review, 2026)",
    "kind": "reporting",
    "href": "https://www.technologyreview.com/2026/10/02/1145666/the-download-biological-de-aging-ai-reasoning/"
  },
  {
    "id": "s119",
    "citation": "Connie Loizos, Meta's loss is Thinking Machines' gain (TechCrunch, 2026)",
    "kind": "reporting",
    "href": "https://techcrunch.com/2026/04/24/metas-loss-is-thinking-machines-gain/"
  },
  {
    "id": "s124",
    "citation": "Melissa Heikkilä, Lunch with the FT interview with Yann LeCun (Financial Times, January 2026). Not opened; nothing in this portrait rests on its content",
    "kind": "reporting"
  },
  {
    "id": "s153",
    "citation": "Wikipedia contributors, Munk Debates (Wikipedia article, wikitext as of 2026-12-22) (Wikipedia, 2026)",
    "kind": "reference",
    "href": "https://en.wikipedia.org/wiki/Munk_Debates"
  }
];
