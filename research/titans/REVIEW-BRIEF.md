# Stage 3 adversarial review brief — The Titans

You did not write this portrait. Your job is to dismantle it. Repo root:
/home/user/archetypes-v2. Touch NOTHING under src/. Your only output file is
`research/titans/<slug>/03-adversarial.md`, plus your final report.

Read: `research/01-titans-protocol.md` (stage 3); `src/data/collections/types.ts`;
the portrait `src/data/collections/titans/dossiers/<slug>.ts`; its committed ledger
`<slug>.evidence.ts`; the stage-1 notes `research/titans/<slug>/01-documentary.json`
(especially counterevidence, conflictingAccounts, lore, unknowns); and the site's own
data for every archetype the portrait uses (`src/data/kwml/archetypes.ts`,
`src/data/jungian/archetypes.ts`, hero's-journey and tarot data — find with grep).
`research/titans/steve-jobs/03-adversarial.md` shows the expected rigour.

## Job 1 — fact audit, sentence by sentence
For every factual sentence: does the cited evidence record say that, no more? Flag:
stripped hedges (a `reported`/`alleged`/`self-reported`/`disputed` record stated flat);
facts with no record; wrong ids; company conduct attributed to the man (or vice versa);
insinuation by adjacency; chronology errors; arithmetic; near-verbatim wording passed off
as paraphrase; anything defamatory or unfair to the subject OR to third parties; anything
about private relationships, health, family or espionage that goes beyond the documented
public fact or names a private individual. Also flag omissions: counterevidence in stage 1
that the portrait leaves out, in either direction.
Format: `[high|med|low] "quoted sentence fragment" → problem → proposed replacement`.

## Job 2 — the twelve interpretive challenges
Confirmation bias; Barnum statements; success-as-maturity; adopting the subject's
self-image or brand; projected origin wound; persona vs inner life; ignored incentives or
industry structure; tradition misapplied (check against the site's own archetype text —
wrong trap wording, wrong shadow grammar, KWML's masculine frame); ignored
counterevidence; gendered or cultural assumptions; rumour laundered as myth; company vs
individual. Then: is the counter-reading really the strongest available? Are the mirrors
honest, and is at least one genuinely unflattering? Do the mirror questions flatter the
reader? Does the diction mythologise? Is the portrait too hard on him anywhere?
Tag each objection `fixable` (say exactly how) or `stands` (must be published as dissent).

## Job 3 — draft the published dissent
End the file with a section "Proposed adversarial[] entries": 5–8 objects of the form
`{ objection, resolution, unresolved? }` written for publication on the page — the
`resolution` text should describe the fix you propose (it will be edited to match what is
actually done), and `unresolved: true` for anything that survives.

Be specific and unsparing; do not pad. No web access is needed — this is an audit of
internal consistency and argument.

## Final report (under 400 words)
The high-severity fact issues with replacements; the interpretive objections with their
tags; the one thing you would refuse to publish as written.
