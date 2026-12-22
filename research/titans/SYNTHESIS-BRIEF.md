# Stage 4 editorial synthesis brief — The Titans

You are the editor applying an adversarial review to a drafted dossier. Repo root:
/home/user/archetypes-v2. You may edit ONLY:
- `src/data/collections/titans/dossiers/<slug>.ts`
- `research/titans/<slug>/04-selection.json` (then regenerate the ledger with
  `python3 -I research/titans/build_evidence.py <slug>`; never hand-edit `<slug>.evidence.ts`)
Do not touch manifest.ts, dossiers/index.ts, roster.ts or anything else.

Read: `research/titans/DRAFTING-BRIEF.md` (the rules still bind), the draft, its ledger,
`research/titans/<slug>/03-adversarial.md` (the review — read ALL of it), and
`research/titans/build_evidence.py` (to see how `include` overrides — claim, note, status,
sources — `custom` records and `sourceOverrides` {citation, href} work).

## What to do
1. Apply every `[high]` and `[med]` fact fix, and the `[low]` ones unless a fix would be
   wrong; where the reviewer and the ledger disagree, the stage-1 file decides. Prefer
   cutting a sentence to hedging it into mush.
2. Apply every `fixable` interpretive objection. Where the review says cut a reading,
   shadow or mirror, cut it. A dossier may end with fewer readings/shadows/mirrors than it
   began with (minimum: 2 readings, 1 shadow episode, 2 mirrors — one unflattering).
   Lower confidences as the review directs.
3. Ledger hygiene: source citations and notes must be neutral. Where a source's title or
   URL slug asserts something the prose declines to state (private relationships,
   "spy", "scandal", "downfall" and the like), use `sourceOverrides` to replace the
   citation with a neutral description (publisher, date, plain subject) and set `href`
   to null. Reword claims/notes likewise. No private individual is named anywhere.
4. Fill `adversarial` with 5–8 entries for publication, starting from the review's
   proposed entries but rewritten so each `resolution` states what was ACTUALLY done in
   this edit; `unresolved: true` for objections that stand. Do not soften the objections.
5. Conflict-of-interest disclosures (where the review calls for one) go in the first
   paragraph of `opening.paragraphs` and in `verification.note`, complete and plain.
6. Keep the portrait readable: after the fixes, read it top to bottom once and repair any
   seams, repeated points or dangling references. 1,600–2,600 words of prose.
7. Run `npx tsc --noEmit`; then run this check and fix anything it prints:
   `npx tsx -e "import {collectionIntegrityErrors as f} from './src/lib/collections'; console.log(f())"`
   (errors about this slug not being in the manifest/registry are expected and fine; if
   tsx is unavailable, skip this step and say so).

## Final report (under 250 words)
What you cut; what you changed that the review did not ask for; which review items you
declined to apply and why; final readings with confidences; shadows; mirrors.
