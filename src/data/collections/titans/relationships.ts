import type { FigureRelationship } from "../types";

// Documented connections only: teaching, partnership, rivalry, succession,
// dependency. Historical analogies are not relationships — they live on each
// dossier as mythic mirrors, where their limits are stated.
//
// Each claim is also carried, with its status, in the evidence ledger of the
// dossier(s) concerned; the citations here are the same sources.

const ELLISON = { slug: "larry-ellison", name: "Larry Ellison" };
const JOBS = { slug: "steve-jobs", name: "Steve Jobs" };
const AMODEI = { slug: "dario-amodei", name: "Dario Amodei" };

export const TITANS_RELATIONSHIPS: FigureRelationship[] = [
  {
    from: ELLISON,
    to: JOBS,
    type: "friendship",
    years: "c. 1980s–2011",
    claim:
      "Friends for decades, by Ellison's account. Ellison explored a takeover of Apple to reinstate Jobs and dropped it when Jobs declined; he then sat on Apple's board from 1997 to 2002. Jobs photographed Ellison's 2003 wedding; Ellison spoke at Jobs's memorial.",
    citations: [
      "Isaacson, Steve Jobs (2011)",
      "Ellison, USC commencement address (May 2016), as reported",
      "MacTech, 15 Jan 2004",
    ],
  },
  {
    from: ELLISON,
    to: { name: "Marc Benioff" },
    type: "mentorship",
    years: "1986–2000",
    claim:
      "Benioff worked at Oracle for thirteen years. Ellison invested about $2 million in Salesforce and joined its board, and by Benioff's account left it at his request in 2000 after Oracle prepared a competing product. The relationship became a public rivalry: Oracle cancelled Benioff's conference keynote in 2011.",
    citations: ["Business Insider (2016), relaying Benioff's account", "TechCrunch, 29 Jun 2013"],
  },
  {
    from: ELLISON,
    to: { name: "Safra Catz" },
    type: "partnership",
    years: "1999–",
    claim:
      "Catz joined Oracle in 1999, became co-chief executive when Ellison gave up the title in 2014, and moved to executive vice chair in 2025.",
    citations: ["Fortune, 10 Sep 2009", "Oracle press release, 22 Sep 2025"],
  },
  {
    from: ELLISON,
    to: { name: "David Ellison" },
    type: "family",
    years: "2025–2026",
    claim:
      "Larry Ellison supplied most of the family financing for his son's acquisition of Paramount and personally guaranteed $40.4 billion of the subsequent bid for Warner Bros. Discovery.",
    citations: ["Variety (Aug 2025)", "Yahoo Finance (Dec 2025)", "NBC News (Feb 2026)"],
  },
  {
    from: ELLISON,
    to: { slug: "elon-musk", name: "Elon Musk" },
    type: "partnership",
    years: "2018–2022",
    claim:
      "Ellison joined Tesla's board in December 2018 as an independent director under the company's SEC settlement and left in 2022; he committed $1 billion to Musk's purchase of Twitter.",
    citations: ["Fortune, 28 Dec 2018", "Twitter v. Musk filings, as reported by Fortune, 30 Sep 2022"],
  },
  {
    from: ELLISON,
    to: { slug: "sam-altman", name: "Sam Altman" },
    type: "infrastructure",
    years: "2025–",
    claim:
      "Oracle is an infrastructure partner to OpenAI through the Stargate venture; much of the contracted backlog that lifted Oracle's shares in September 2025 was attributed to OpenAI.",
    citations: ["TechCrunch (2025)", "NBC News, 10 Sep 2025"],
  },
  {
    from: JOBS,
    to: { name: "Steve Wozniak" },
    type: "partnership",
    years: "1971–1985",
    claim:
      "Met in 1971, sold “blue boxes” together, and co-founded Apple in 1976. The Apple I and II were Wozniak's engineering. Wozniak's account of the 1975 Atari payment is disputed by Jobs.",
    citations: ["Wozniak with Smith, iWoz (2006)", "Isaacson, Steve Jobs (2011)"],
  },
  {
    from: JOBS,
    to: { name: "Tim Cook" },
    type: "succession",
    years: "1998–2011",
    claim:
      "Cook ran Apple's operations under Jobs and was recommended by him as successor in the resignation letter of 24 August 2011.",
    citations: ["Jobs, letter to the Apple board, 24 Aug 2011", "Schlender & Tetzeli, Becoming Steve Jobs (2015)"],
  },
  {
    from: JOBS,
    to: { name: "Jony Ive" },
    type: "partnership",
    years: "1997–2011",
    claim:
      "Design partnership from Jobs's return until his death. Ive praised Jobs's protection of fragile ideas at the 2011 memorial and told Isaacson it hurt when Jobs took credit for his designs.",
    citations: ["Fortune, 24 Oct 2011", "Isaacson, Steve Jobs (2011)"],
  },
  {
    from: JOBS,
    to: { name: "Ed Catmull & John Lasseter" },
    type: "partnership",
    years: "1986–2011",
    claim:
      "Jobs bought and funded Pixar; Catmull and Lasseter led it. Catmull's account is the principal source for the view that Jobs changed over those years.",
    citations: ["Catmull with Wallace, Creativity, Inc. (2014)", "Price, The Pixar Touch (2008)"],
  },
  {
    from: JOBS,
    to: { name: "Bill Gates" },
    type: "rivalry",
    years: "1980s–2011",
    claim:
      "Rivals for three decades and, at intervals, partners: Microsoft's 1997 investment in Apple was announced by Jobs with Gates on screen, and the two gave a joint interview in 2007.",
    citations: ["Isaacson, Steve Jobs (2011)", "D5 conference, 30 May 2007"],
  },
  {
    from: AMODEI,
    to: { name: "Daniela Amodei" },
    type: "family",
    years: "2021–",
    claim:
      "Siblings and co-founders of Anthropic. She is president and chairs the board; the company describes her as leading its execution and him its research direction and strategy.",
    citations: [{ text: "Anthropic, Leadership", href: "https://www.anthropic.com/company/leadership" }],
  },
  {
    from: AMODEI,
    to: { name: "Chris Olah" },
    type: "partnership",
    years: "2016–",
    claim:
      "Co-authors of “Concrete Problems in AI Safety” at Google Brain; later co-founders of Anthropic, where Olah leads interpretability research.",
    citations: ["Amodei, Olah et al., arXiv:1606.06565 (2016)", { text: "Anthropic, Leadership", href: "https://www.anthropic.com/company/leadership" }],
  },
  {
    from: AMODEI,
    to: { slug: "sam-altman", name: "Sam Altman" },
    type: "institutional-divergence",
    years: "2016–",
    claim:
      "Colleagues at OpenAI from 2016 to 2020; Amodei left to found a competitor. In November 2023 OpenAI's board was reported to have approached him about replacing Altman. Accounts of why he left differ and rest partly on unnamed sources.",
    citations: ["OpenAI, organizational update, 29 Dec 2020", "Reuters / The Information (Nov 2023), anonymous sources"],
  },
  {
    from: AMODEI,
    to: { slug: "jensen-huang", name: "Jensen Huang" },
    type: "infrastructure",
    years: "2025–",
    claim:
      "Public critics of one another in 2025 over AI risk and chip exports; Nvidia subsequently agreed to invest up to $10 billion in Anthropic, whose models run on its hardware.",
    citations: ["Fortune, 1 Aug 2025", "Anthropic / Microsoft / Nvidia announcement, 18 Nov 2025"],
  },
  {
    from: { slug: "jensen-huang", name: "Jensen Huang" },
    to: { slug: "sam-altman", name: "Sam Altman" },
    type: "infrastructure",
    years: "2016–",
    claim:
      "Huang delivered Nvidia's first DGX-1 system to OpenAI in person in August 2016; accounts differ on whether it was a gift or a sale. OpenAI has since been among the largest users of Nvidia hardware.",
    citations: ["Evidence and sources in the Jensen Huang dossier"],
  },
  {
    from: { slug: "geoffrey-hinton", name: "Geoffrey Hinton" },
    to: { slug: "ilya-sutskever", name: "Ilya Sutskever" },
    type: "mentorship",
    years: "2000s–2013",
    claim:
      "Sutskever was Hinton's doctoral student at Toronto; with Alex Krizhevsky they produced the 2012 image-recognition network known as AlexNet, and the three joined Google when it bought their company in 2013.",
    citations: ["Krizhevsky, Sutskever & Hinton, ImageNet Classification with Deep Convolutional Neural Networks (2012)"],
  },
  {
    from: { slug: "geoffrey-hinton", name: "Geoffrey Hinton" },
    to: { slug: "yann-lecun", name: "Yann LeCun" },
    type: "institutional-divergence",
    years: "1987–",
    claim:
      "LeCun was a postdoctoral researcher with Hinton in Toronto; the two shared the 2018 Turing Award with Yoshua Bengio. They now disagree publicly about whether advanced AI poses a risk of the kind Hinton describes.",
    citations: ["ACM, A.M. Turing Award 2018", "Evidence and sources in the Geoffrey Hinton dossier"],
  },
  {
    from: { slug: "sam-altman", name: "Sam Altman" },
    to: { slug: "elon-musk", name: "Elon Musk" },
    type: "rivalry",
    years: "2015–",
    claim:
      "Co-chairs of OpenAI at its founding in 2015. Musk left the board in 2018, later founded a rival laboratory, and sued OpenAI and Altman; a 2026 verdict went against Musk on limitations grounds without a ruling on the merits.",
    citations: ["OpenAI, Introducing OpenAI (11 Dec 2015)", "Evidence and sources in the Sam Altman dossier"],
  },
  {
    from: { slug: "sam-altman", name: "Sam Altman" },
    to: { slug: "ilya-sutskever", name: "Ilya Sutskever" },
    type: "institutional-divergence",
    years: "2015–2024",
    claim:
      "Co-founders of OpenAI in 2015. Sutskever was one of the four directors who removed Altman in November 2023, publicly regretted his part within days, and left the company in May 2024. The two portraits give the same events from each side and should be read together.",
    citations: ["Evidence and sources in the Sam Altman and Ilya Sutskever dossiers"],
  },
  {
    from: { slug: "fei-fei-li", name: "Fei-Fei Li" },
    to: { slug: "geoffrey-hinton", name: "Geoffrey Hinton" },
    type: "infrastructure",
    years: "2009–2012",
    claim:
      "The ImageNet dataset and its annual challenge, built by Li and collaborators, supplied the benchmark on which the 2012 network from Hinton's Toronto group showed what deep learning could do.",
    citations: ["Evidence and sources in the Fei-Fei Li and Geoffrey Hinton dossiers"],
  },
  {
    from: { slug: "demis-hassabis", name: "Demis Hassabis" },
    to: { slug: "geoffrey-hinton", name: "Geoffrey Hinton" },
    type: "partnership",
    years: "2024",
    claim:
      "Both became Nobel laureates in October 2024, Hinton in physics and Hassabis in chemistry, a day apart, for work on neural networks and on protein-structure prediction respectively.",
    citations: ["Nobel Prize outreach, press releases of 8 and 9 October 2024"],
  },
  {
    from: { slug: "satya-nadella", name: "Satya Nadella" },
    to: { slug: "sam-altman", name: "Sam Altman" },
    type: "infrastructure",
    years: "2019–",
    claim:
      "Microsoft under Nadella invested in OpenAI from 2019 and supplied its computing; in November 2023 he announced that Microsoft would hire Altman, an offer overtaken by Altman's return. Microsoft held a large minority stake after OpenAI's 2025 recapitalisation.",
    citations: ["Evidence and sources in the Satya Nadella and Sam Altman dossiers"],
  },
  {
    from: { slug: "peter-thiel", name: "Peter Thiel" },
    to: { slug: "elon-musk", name: "Elon Musk" },
    type: "rivalry",
    years: "1999–2002",
    claim:
      "Founders of rival payments companies that merged in 2000 to form what became PayPal. The board removed Musk as chief executive that year and Thiel succeeded him; eBay bought the company in 2002.",
    citations: ["Evidence and sources in the Peter Thiel and Elon Musk dossiers"],
  },
  {
    from: { slug: "fei-fei-li", name: "Fei-Fei Li" },
    to: { slug: "timnit-gebru", name: "Timnit Gebru" },
    type: "lineage",
    years: "2010s",
    claim:
      "Gebru took her doctorate at Stanford under Li; the 2017 study estimating neighbourhood demographics from street-level images of cars has Gebru as first author and Li as senior author.",
    citations: ["Gebru et al., Using deep learning and Google Street View to estimate the demographic makeup of neighborhoods across the United States, PNAS (2017)"],
  },
  {
    from: { slug: "yoshua-bengio", name: "Yoshua Bengio" },
    to: { slug: "yann-lecun", name: "Yann LeCun" },
    type: "institutional-divergence",
    years: "1990s–",
    claim:
      "Colleagues at Bell Labs in the 1990s and co-recipients, with Hinton, of the 2018 Turing Award. Since 2023 they have taken opposed public positions on whether advanced AI poses catastrophic risk.",
    citations: ["ACM, A.M. Turing Award 2018", "Evidence and sources in the Yoshua Bengio and Yann LeCun dossiers"],
  },
];
