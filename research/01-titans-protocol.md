# The Titans — research protocol

Extends `research/00-pipeline.md`. One directory per figure: `research/titans/<slug>/`.
A stage is complete only when its file exists AND is recorded in the committed
manifest (`src/data/collections/titans/manifest.ts`). Resume from the last
recorded stage; never rewrite finished units.

| Stage | File | Mode |
|---|---|---|
| 1 Documentary dossier | `01-documentary.json` | web search + fetch; facts only |
| 2 Interpretive analysis | `02-interpretive.md` | no web; reads stage 1 + site archetype data + counter-canon |
| 3 Adversarial review | `03-adversarial.md` | distinct pass that tries to dismantle stage 2 |
| 4 Editorial synthesis | `src/data/collections/titans/dossiers/<slug>.ts` + `<slug>.evidence.ts` | committed; carries its own citations |

Working files under `research/titans/` are gitignored, like the rest of the
research corpus. The committed dossier and its evidence module are the source
of truth on deploy; a fresh checkout builds without `research/titans/`.

`research/titans/build_evidence.py <slug>` turns `01-documentary.json` plus a
selection file (`04-selection.json`: which events to carry, with any reworded
claims and notes) into `<slug>.evidence.ts`.

## Publication states (manifest.ts)

- `backlog` / `draft` — never rendered.
- `provisional` — rendered with a visible notice. Use when stage 1 could only
  be corroborated from search results because the cited pages could not be
  opened. A provisional dossier carries **no verbatim quotation** except from
  pages that were actually opened.
- `published` — every cited page opened and read against the claim it supports.

## Stage 2 — interpretive analysis

Two to four competing readings, each stating: the claim; the episode and
evidence ids; the theoretical source; what it illuminates; what it cannot
establish; an alternative explanation. Use each tradition's own shadow grammar
(KWML bipolar, Pearson unipolar trap, Tarot reversal, Campbell/Vogler mask) and
read *episodes*, never a whole person. No Enneagram or MBTI typing of real
people; no astrology or chakra readings as evidence. Abstaining is a result.

## Stage 3 — adversarial review

A separate pass (a fresh agent that did not write the portrait) with two jobs:
a sentence-by-sentence fact audit against the evidence ledger, and the twelve
interpretive challenges (confirmation bias; Barnum; success-as-maturity;
subject's self-image; projected origin wound; persona vs inner life; ignored
incentives; misapplied tradition; ignored counterevidence; gendered/cultural
assumptions; rumour laundered as myth; company vs individual). Fix what is
fixable; publish what stands as unresolved dissent in the dossier's
`adversarial` array.

## Stage 1 output shape

```json
{
  "slug": "larry-ellison",
  "verifiedOn": "YYYY-MM-DD",
  "sources": [
    { "id": "s1", "title": "", "author": "", "publisher": "", "year": 2003,
      "url": "", "type": "primary | biography | reporting | court-record | reference",
      "fetched": true, "note": "what it was used for; whether you actually opened it" }
  ],
  "events": [
    { "id": "e1", "date": "YYYY or YYYY-MM-DD (date of the EVENT, not of publication)",
      "claim": "one neutral factual sentence",
      "sourceIds": ["s1"],
      "status": "established | reported | alleged | disputed | self-reported",
      "legalOutcome": "if any: settled / convicted / dismissed / overturned, with date",
      "note": "conflicting accounts, later corrections, caveats" }
  ],
  "quotes": [
    { "text": "exact words only if you saw them in a fetched source", "speaker": "", "date": "", "sourceIds": [] }
  ],
  "lore": ["surprising, documented, specific details — each with sourceIds inline"],
  "relationships": [
    { "with": "name", "type": "mentorship | rivalry | partnership | succession | lineage | family | institutional-divergence",
      "claim": "", "sourceIds": [] }
  ],
  "counterevidence": ["documented facts that resist the working title, with sourceIds"],
  "conflictingAccounts": [],
  "unknowns": ["things commonly asserted that you could not verify"]
}
```

## Rules

- Facts only at stage 1. No archetypes, no motives, no psychology.
- Never invent a quotation, a citation, a date, or a URL. If you did not open
  the source, set `fetched: false` and say what the claim rests on.
- Distinguish event date from publication date.
- Allegation ≠ finding. Record legal outcomes and later corrections.
- A company's conduct is not automatically its founder's.
- No rumours about private relationships, health, or hidden motives.
- Prefer primary sources (the subject's own essays, filings, court opinions,
  recorded interviews) and book-length biography over aggregation. Wikipedia
  is a finding aid, not a citation, unless nothing better is reachable — then
  say so.
- AI-generated summaries are not evidence.
