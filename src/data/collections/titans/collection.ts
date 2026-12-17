import type { Collection } from "../types";
import { TITANS_FAMILIES } from "./roster";
import { TITANS_ESSAYS } from "./essays";
import { TITANS_RELATIONSHIPS } from "./relationships";

export const TITANS: Collection = {
  slug: "titans",
  title: "The Titans",
  subtitle: "Archetypes of Power",
  inquiry:
    "What happens when an archetypal energy is amplified by extraordinary wealth, intelligence, institutional authority, technological capability and freedom from ordinary constraints?",
  intro: [
    "Most people meet their own ambition under constraint. There is a boss, a budget, a law, a spouse, a body that tires. The constraint does part of the work of character: it is hard to know whether you are patient or merely powerless, generous or merely watched. The lives collected here are interesting for the opposite reason. For stretches of them, the ordinary constraints fell away — and whatever was doing the driving kept driving.",
    "These are portraits, not rankings. Each begins from a documented episode and follows a life through its acts; each sets two or more traditions against the same evidence and keeps the reading that fits least badly, next to the strongest argument against it. Plutarch paired his Greeks and Romans to ask what a virtue looks like in two different lives. The pairing here is between a life and a vocabulary — and the vocabulary is on trial as much as the life.",
    "Three kinds of statement appear on every page, and they are kept apart. What a person did is evidence: sourced, dated, and marked where it is alleged or disputed. What an episode resembles is interpretation: an argument made by this atlas, never by Moore, Pearson or Campbell, and never graded above moderate. How the traditions relate to one another is the existing map, which these portraits use and do not alter. A biography can establish what happened. It cannot establish what someone unconsciously wanted, and nothing here pretends otherwise.",
  ],
  caveat: [
    "A collection called The Titans has already made an argument before its first sentence: that history is moved by exceptional individuals. That argument is mostly wrong. Oracle's database was three founders' work on Edgar Codd's mathematics and IBM's published research before it was anyone's empire. The Macintosh has its makers' signatures inside its case. A frontier model is the work of thousands of people and several decades of publicly funded research, trained on the writing of millions more.",
    "The mythology of technology also has a consistent habit of forgetting collaborators, women, employees, and the public institutions that paid for the foundations. Where a portrait leans on a single name, read that as a limit of the form. The roster is built to push against it — researchers, critics and successors outnumber founders — and the essays return to the question directly.",
    "Nor is wealth evidence of maturity. Several of the traditions used here were written precisely to distinguish power from the capacity to hold it. An archetype is something a person may access, express or become identified with. It is not the entirety of who they are.",
  ],
  families: TITANS_FAMILIES,
  essays: TITANS_ESSAYS,
  relationships: TITANS_RELATIONSHIPS,
};
