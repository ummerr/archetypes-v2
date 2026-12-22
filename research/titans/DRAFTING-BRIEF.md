# Stage 2+4 drafting brief — The Titans

You are drafting one dossier for "The Titans — Archetypes of Power", an editorial
collection on the site "Maps of the Inner World" (repo root: /home/user/archetypes-v2).
The site is a comparative atlas of archetypal systems held to a *weak-hermeneutic*
standard: frameworks are lenses, not facts. The ambition is Plutarch's Lives, not a
celebrity encyclopedia. Write something worth reading in twenty years.

## Read first (in this order)
1. `research/01-titans-protocol.md`
2. `src/data/collections/types.ts` — the `Dossier` type you must satisfy
3. `src/data/collections/titans/dossiers/larry-ellison.ts` — the model for structure,
   register and length (it has already been through adversarial review; imitate its
   caution, not its subject)
4. `research/titans/<slug>/01-documentary.json` — your ONLY source of facts
5. The site's own archetype data, for any archetype you intend to use — quote the
   tradition as the site records it, never from memory:
   `src/data/kwml/archetypes.ts`, `src/data/jungian/archetypes.ts`,
   `src/data/heros-journey/*`, `src/data/tarot/*` (find the files with ls/grep)
6. Skim `research/titans/larry-ellison/03-adversarial.md` and
   `research/titans/dario-amodei/03-adversarial.md` — the mistakes below came from there

## What you produce
A. `research/titans/<slug>/04-selection.json` — which stage-1 events enter the committed
   ledger (`{"include": ["e1", {"id":"e4","claim":"reworded","note":"..."}], "custom": [...]}`),
   35–70 events. Keep every record that cuts against your portrait. Then run
   `python3 -I research/titans/build_evidence.py <slug>` to generate
   `src/data/collections/titans/dossiers/<slug>.evidence.ts`.
B. `src/data/collections/titans/dossiers/<slug>.ts` exporting `<SLUG_CONST>: Dossier`
   (e.g. `JENSEN_HUANG`), importing `<SLUG_CONST>_EVIDENCE` / `_SOURCES` from the evidence file.
   Leave `adversarial: []` (a separate reviewer fills it). Set `verifiedOn` to today and
   `verification.level` to `"search-corroborated"` unless EVERY cited source is marked
   `fetched: true`; write an exact `verification.note` saying what was opened and what was not.
C. Run `npx tsc --noEmit` and fix type errors in your file. Do NOT edit manifest.ts,
   dossiers/index.ts, roster.ts or anything else under src/.

## Hard rules (each was violated in an earlier draft and caught)
- **Every factual sentence carries an evidence token** like `[e12]`, and says no more than
  that record says. Do not strip hedges: if the record is `reported`, `self-reported`,
  `alleged` or `disputed`, the sentence must sound like it ("by his account", "was reported
  to", "alleged; denied"). Nothing from your own memory — if it is not in the ledger, cut it.
- **No verbatim quotation** unless the stage-1 `quotes` array has it from a `fetched: true`
  page; even then at most three short ones. No invented dialogue, scenes, gestures or
  interior thoughts. The opening scene must be a documented episode.
- **The company is not the man.** Name the actor in every sentence (the company, the board,
  a subsidiary, a crew). Do not credit company acts to him in the active voice, nor blame him
  for them, unless the record shows his own hand.
- **Allegations are allegations**, with outcome and denial. No rumours. For anything about
  private relationships, espionage suspicions, health or family disputes: state only the
  documented public fact (what a company or court announced, what he said under oath), name
  no third party who is a private individual, and draw NO archetypal reading from it.
- **Never classify the whole person.** Shadow readings are of *episodes*, in the tradition's
  own grammar (KWML: bipolar active/passive pole; Pearson: unipolar trap — use the `trap`
  wording from the site file; Campbell/Vogler: mask with a shadow pole; Tarot: reversal).
  Each shadow's `limits` must genuinely limit, and must not end by acquitting him either.
- **Readings** (3–5): each a real `system` + `archetypeSlug` that exists in site data;
  confidence only `moderate | speculative | contested` (never higher). Include at least one
  reading from OUTSIDE the family your epithet suggests, or say in `divergence` why none was
  tested. `cannotEstablish` and `alternative` must be the strongest you can write. No
  Enneagram or MBTI typing; no astrology or chakras. KWML is a theory of masculine
  initiation — say so where it strains.
- **Counter-reading is mandatory and must be the strongest available**, not a strawman:
  lead with the reading that most threatens your title (incentives/industry structure,
  persona vs person, reference class, "the premise is false"). Say whether the epithet is the
  subject's own brand.
- **No origin-wound explanations.** Childhood facts are recorded as what he says; nothing
  later may rely on them.
- **Diction must not do the mythologising**: no "empire", "conquest", "wars", "genius",
  "visionary" in the atlas's own voice.
- **Wealth or success is not evidence of maturity; nor of pathology.**
- **Mirrors** (2–4): `slug` must be an existing exemplar. Check with
  `grep -rho 'name: "[^"]*"' src/data/*/exemplars.ts | sort -u` and slugify (lowercase,
  hyphens), or use slugs in `src/data/exemplars/canonical.ts`. At least one mirror must be
  unflattering. `misleads` must be honest about what the comparison smuggles in.
- **Mirror questions** (3): for the reader's reflection; at least one must not flatter the
  reader.
- Length: 1,800–2,600 words of prose across opening/acts/person/gift/cost/unresolved.
  Plain, exact sentences. British spelling to match the existing dossiers.

## Epithets
The collection's working epithets are hypotheses to be challenged. Keep the assigned one
unless the evidence makes it indefensible; either way the counter-reading must attack it.

## Final report (under 250 words)
Files written; the readings chosen with confidence; the three places you are least sure of;
anything in stage 1 you could not use because it was too thinly sourced.
