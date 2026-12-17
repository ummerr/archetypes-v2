import Link from "next/link";
import type {
  Dossier,
  DossierSource,
  EvidenceStatus,
  FigureRelationship,
  RelationshipType,
} from "@/data/collections/types";
import { archetypeDisplayName, archetypeHref, systemAccent } from "@/lib/resonance";
import { getExemplarRecord } from "@/lib/exemplars";
import ConfidenceBadge from "@/components/shared/ConfidenceBadge";
import Cited, { Prose } from "./Cited";

const KICKER = "font-mono text-label tracking-kicker uppercase text-gold/80";

const STATUS_LABEL: Record<EvidenceStatus, string> = {
  established: "Established",
  reported: "Reported",
  "self-reported": "Own account",
  alleged: "Alleged",
  disputed: "Disputed",
};

const STATUS_TONE: Record<EvidenceStatus, string> = {
  established: "text-text-secondary/70 border-surface-light/50",
  reported: "text-text-secondary/70 border-surface-light/50",
  "self-reported": "text-sky-300/80 border-sky-400/30",
  alleged: "text-amber-300/90 border-amber-500/40",
  disputed: "text-amber-300/90 border-amber-500/40",
};

const RELATIONSHIP_LABEL: Record<RelationshipType, string> = {
  lineage: "Intellectual lineage",
  partnership: "Partnership",
  mentorship: "Mentorship",
  rivalry: "Rivalry",
  succession: "Succession",
  "institutional-divergence": "Institutional divergence",
  infrastructure: "Infrastructure",
  friendship: "Friendship",
  family: "Family",
};

function Section({
  id,
  kicker,
  children,
}: {
  id: string;
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mb-14 scroll-mt-24">
      <h2 className={`${KICKER} mb-4`}>{kicker}</h2>
      {children}
    </section>
  );
}

function EvidenceRefs({ ids }: { ids: string[] }) {
  return (
    <span className="font-mono text-kicker tracking-label uppercase text-text-secondary/60">
      Evidence{" "}
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && ", "}
          <a href={`#ev-${id}`} className="text-gold/80 hover:text-gold">
            {id.slice(1)}
          </a>
        </span>
      ))}
    </span>
  );
}

// ── Title block ────────────────────────────────────────────────────────────

export function DossierTitle({ dossier }: { dossier: Dossier }) {
  return (
    <div className="mt-8 mb-12 max-w-2xl">
      <p className="font-serif text-h3 text-text-primary/90">
        {dossier.epithet}
        <span className="text-text-secondary/60"> — {dossier.tension}</span>
      </p>
      <p className="font-serif italic text-h3 leading-snug text-gold/90 mt-5 border-l-2 border-gold/40 pl-5">
        {dossier.centralQuestion}
      </p>
      <p className="font-serif italic text-body-sm text-text-secondary/70 mt-5">
        An Atlas dossier. “{dossier.epithet}” is an editorial working title, not an archetype and
        not a verdict. What follows separates what is documented from what is interpretation;
        numbered marks lead to the evidence.
      </p>
      {dossier.verification.level !== "sources-opened" && (
        <p
          role="note"
          className="font-serif text-body-sm text-amber-200/90 mt-5 border border-amber-500/40 rounded-sm px-4 py-3"
        >
          <span className="font-mono text-kicker tracking-kicker uppercase text-amber-300/90 block mb-1">
            Provisional — source check incomplete
          </span>
          {dossier.verification.note}
        </p>
      )}
      <nav aria-label="Dossier sections" className="mt-6">
        <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-kicker tracking-label uppercase text-text-secondary/65">
          {[
            ["life", "The life"],
            ["gift", "Gift & cost"],
            ["shadow", "Shadow"],
            ["counter", "Counter-reading"],
            ["readings", "Readings"],
            ["mirrors", "Mirrors"],
            ["question", "The question"],
            ["evidence", "Evidence"],
          ].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="hover:text-gold">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

// ── Narrative: opening → counter-reading ───────────────────────────────────

export function DossierNarrative({ dossier }: { dossier: Dossier }) {
  return (
    <>
      <section className="mb-14">
        <h2 className="font-serif text-h2 leading-tight mb-5">{dossier.opening.heading}</h2>
        <Prose paragraphs={dossier.opening.paragraphs} />
      </section>

      <Section id="life" kicker="The life in acts">
        <ol className="space-y-10">
          {dossier.acts.map((act, i) => (
            <li key={act.title}>
              <div className="flex items-baseline gap-3 flex-wrap mb-3">
                <span className="font-mono text-kicker tracking-kicker uppercase text-text-secondary/55">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-h3">{act.title}</h3>
                <span className="font-mono text-kicker tracking-label uppercase text-text-secondary/55">
                  {act.years}
                </span>
              </div>
              <Prose paragraphs={act.paragraphs} />
            </li>
          ))}
        </ol>
      </Section>

      <Section id="person" kicker="The person behind the institution">
        <Prose paragraphs={dossier.person} />
      </Section>

      <div id="gift" className="grid md:grid-cols-2 gap-x-10 scroll-mt-24">
        <Section id="gift-body" kicker="The gift">
          <Prose paragraphs={dossier.gift} />
        </Section>
        <Section id="cost" kicker="The cost">
          <Prose paragraphs={dossier.cost} />
        </Section>
      </div>

      <Section id="shadow" kicker="The shadow — episodes, not identities">
        <p className="font-serif italic text-body-sm text-text-secondary/75 mb-5 max-w-prose">
          Each tradition has its own grammar of shadow, and they are not interchangeable. These
          are readings of documented episodes. None of them classifies a person.
        </p>
        <ul className="space-y-4">
          {dossier.shadow.map((s) => {
            const { accent, name } = systemAccent(s.system);
            return (
              <li
                key={`${s.system}-${s.archetypeSlug}-${s.episode}`}
                className="rounded-sm border p-5"
                style={{ borderColor: `${accent}35` }}
              >
                <p className="font-mono text-label tracking-kicker uppercase mb-1" style={{ color: accent }}>
                  {name} ·{" "}
                  <Link href={archetypeHref(s.system, s.archetypeSlug)} className="hover:underline underline-offset-4">
                    {archetypeDisplayName(s.system, s.archetypeSlug)}
                  </Link>
                </p>
                <p className="font-mono text-kicker tracking-label uppercase text-text-secondary/60 mb-3">
                  Grammar: {s.grammar}
                </p>
                <p className="font-serif text-body text-text-primary/90 mb-2">
                  <span className="text-text-secondary/70">The episode. </span>
                  <Cited text={s.episode} />
                </p>
                <p className="font-serif text-body text-text-primary/90 mb-2">
                  <span className="text-text-secondary/70">The reading. </span>
                  <Cited text={s.reading} />
                </p>
                <p className="font-serif italic text-body-sm text-text-secondary/80 mb-3">
                  <span className="not-italic text-text-secondary/60">Its limits. </span>
                  <Cited text={s.limits} />
                </p>
                <EvidenceRefs ids={s.evidence} />
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="counter" kicker="The counter-reading">
        <div className="border-l-2 border-amber-500/40 pl-5">
          <Prose paragraphs={dossier.counterReading} />
        </div>
      </Section>
    </>
  );
}

// ── Layer B: the Atlas's own readings ──────────────────────────────────────

export function DossierReadings({ dossier }: { dossier: Dossier }) {
  return (
    <section className="mb-12">
      <h2 className={`${KICKER} mb-2`}>How the Atlas reads them — editorial</h2>
      <p className="font-serif italic text-body-sm text-text-secondary/75 mb-5 max-w-prose">
        These readings are this atlas’s own arguments, made from the evidence below. No author
        of any tradition made them, and none is graded above moderate. Each says what it
        cannot establish.
      </p>
      <ul className="space-y-3">
        {dossier.readings.map((r) => {
          const { accent, name } = systemAccent(r.system);
          return (
            <li
              key={`${r.system}-${r.archetypeSlug}`}
              className="rounded-sm border border-dashed p-5"
              style={{ borderColor: `${accent}55` }}
            >
              <div className="flex items-baseline justify-between gap-3 flex-wrap mb-2">
                <div>
                  <p className="font-mono text-label tracking-kicker uppercase" style={{ color: accent }}>
                    {name} · Atlas reading
                  </p>
                  <Link
                    href={archetypeHref(r.system, r.archetypeSlug)}
                    className="font-serif text-body-lg font-medium hover:underline underline-offset-4 decoration-1"
                    style={{ color: accent }}
                  >
                    {archetypeDisplayName(r.system, r.archetypeSlug)}
                  </Link>
                </div>
                <ConfidenceBadge tier={r.confidence} />
              </div>
              <p className="font-serif text-body-lg text-text-primary/90 leading-relaxed mb-3">
                <Cited text={r.claim} />
              </p>
              <details className="group">
                <summary className="cursor-pointer font-mono text-kicker tracking-label uppercase text-text-secondary/65 hover:text-gold">
                  The argument, and what it cannot show
                </summary>
                <dl className="mt-3 space-y-2 text-body-sm font-serif text-text-primary/85 max-w-prose">
                  <div>
                    <dt className="inline text-text-secondary/65">Illuminates. </dt>
                    <dd className="inline"><Cited text={r.illuminates} /></dd>
                  </div>
                  <div>
                    <dt className="inline text-text-secondary/65">Cannot establish. </dt>
                    <dd className="inline"><Cited text={r.cannotEstablish} /></dd>
                  </div>
                  <div>
                    <dt className="inline text-text-secondary/65">Alternative explanation. </dt>
                    <dd className="inline"><Cited text={r.alternative} /></dd>
                  </div>
                  <div>
                    <dt className="inline text-text-secondary/65">Theory. </dt>
                    <dd className="inline italic">{r.theory}</dd>
                  </div>
                </dl>
              </details>
              <p className="mt-3">
                <EvidenceRefs ids={r.evidence} />
              </p>
            </li>
          );
        })}
      </ul>
      {dossier.divergence.length > 0 && (
        <div className="mt-8">
          <h3 className="font-serif text-h3 mb-3">Where the traditions pull apart</h3>
          <Prose paragraphs={dossier.divergence} />
        </div>
      )}
    </section>
  );
}

// ── Mirrors, relationships, question, ledger ───────────────────────────────

export function DossierAfter({
  dossier,
  relationships,
}: {
  dossier: Dossier;
  relationships: FigureRelationship[];
}) {
  const sourceById = new Map<string, DossierSource>(dossier.sources.map((s) => [s.id, s]));
  return (
    <>
      <Section id="mirrors" kicker="Mythic mirrors">
        <p className="font-serif italic text-body-sm text-text-secondary/75 mb-5 max-w-prose">
          Comparisons with figures already in the atlas. An analogy is a way of looking, not a
          connection between two lives — each one says where it stops being true.
        </p>
        <ul className="space-y-4">
          {dossier.mirrors.map((mirror) => {
            const other = getExemplarRecord(mirror.slug);
            return (
              <li key={mirror.slug} className="rounded-sm border border-surface-light/40 p-5">
                <Link
                  href={`/atlas/exemplars/${mirror.slug}`}
                  className="font-serif text-h3 hover:text-gold transition-colors"
                >
                  {other?.exemplar.displayName ?? mirror.slug}
                </Link>
                <dl className="mt-3 space-y-2 font-serif text-body text-text-primary/88 max-w-prose">
                  {(
                    [
                      ["The likeness", mirror.similarity],
                      ["The decisive difference", mirror.difference],
                      ["What it reveals", mirror.reveals],
                      ["Where it misleads", mirror.misleads],
                    ] as const
                  ).map(([label, text]) => (
                    <div key={label}>
                      <dt className="inline text-text-secondary/65">{label}. </dt>
                      <dd className="inline"><Cited text={text} /></dd>
                    </div>
                  ))}
                </dl>
              </li>
            );
          })}
        </ul>
      </Section>

      {relationships.length > 0 && (
        <Section id="relationships" kicker="Documented relationships">
          <ul className="space-y-3">
            {relationships.map((r) => {
              const other = r.from.slug === dossier.slug ? r.to : r.from;
              return (
                <li
                  key={`${r.from.name}-${r.to.name}-${r.type}`}
                  className="border-l border-surface-light/50 pl-4"
                >
                  <p className="font-mono text-kicker tracking-label uppercase text-text-secondary/60">
                    {RELATIONSHIP_LABEL[r.type]}
                    {r.years ? ` · ${r.years}` : ""}
                  </p>
                  <p className="font-serif text-body-lg">
                    {other.slug ? (
                      <Link href={`/atlas/exemplars/${other.slug}`} className="hover:text-gold underline underline-offset-4 decoration-1 decoration-gold/40">
                        {other.name}
                      </Link>
                    ) : (
                      other.name
                    )}
                  </p>
                  <p className="font-serif text-body text-text-primary/85 max-w-prose">{r.claim}</p>
                  <p className="font-mono text-kicker text-text-secondary/55 mt-1">
                    {r.citations.map((c, i) => (
                      <span key={i}>
                        {i > 0 && " · "}
                        {typeof c === "string" ? (
                          c
                        ) : (
                          <a href={c.href} className="hover:text-gold underline underline-offset-2" rel="noreferrer">
                            {c.text}
                          </a>
                        )}
                      </span>
                    ))}
                  </p>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      <Section id="question" kicker="The unresolved question">
        <Prose paragraphs={dossier.unresolved} />
      </Section>

      <Section id="mirror" kicker="The mirror">
        <p className="font-serif italic text-body-sm text-text-secondary/75 mb-4 max-w-prose">
          Optional questions that bring the same tension down to ordinary scale. They are not
          scored and feed nothing.
        </p>
        <ul className="space-y-3 max-w-prose">
          {dossier.mirrorQuestions.map((q) => (
            <li key={q} className="font-serif italic text-body-lg text-text-primary/90 border-l-2 border-gold/30 pl-4">
              {q}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="adversarial" kicker="Adversarial review">
        <details>
          <summary className="cursor-pointer font-serif italic text-body text-text-secondary/85 hover:text-gold max-w-prose">
            {dossier.adversarial.length} objections raised against this portrait in a separate
            review pass, and what was done about each.
          </summary>
          <ul className="mt-5 space-y-4 max-w-prose">
            {dossier.adversarial.map((a) => (
              <li key={a.objection}>
                <p className="font-serif text-body text-text-primary/90">
                  <span className="text-amber-300/85">Objection. </span>
                  {a.objection}
                </p>
                <p className="font-serif text-body text-text-secondary/85 mt-1">
                  <span className="text-text-secondary/60">
                    {a.unresolved ? "Stands — kept as dissent. " : "Resolution. "}
                  </span>
                  {a.resolution}
                </p>
              </li>
            ))}
          </ul>
        </details>
      </Section>

      <Section id="evidence" kicker="Evidence ledger">
        <p className="font-serif italic text-body-sm text-text-secondary/75 mb-5 max-w-prose">
          What the portrait rests on. Dates are of events, not publications. Status describes how
          firmly the event is established — it says nothing about any interpretation built on it.
          Last checked {dossier.verifiedOn}.
        </p>
        <ol className="space-y-3">
          {dossier.evidence.map((e) => (
            <li
              key={e.id}
              id={`ev-${e.id}`}
              className="scroll-mt-24 grid grid-cols-[2rem_1fr] gap-x-3 rounded-sm px-2 py-1.5 target:bg-gold/10 target:outline target:outline-1 target:outline-gold/40"
            >
              <span className="font-mono text-kicker text-gold/75 pt-1">{e.id.slice(1)}</span>
              <div className="min-w-0">
                <p className="font-serif text-body-sm text-text-primary/90">
                  <span className="font-mono text-kicker tracking-label text-text-secondary/60 mr-2">
                    {e.date}
                  </span>
                  {e.claim}{" "}
                  <span
                    className={`inline-block align-middle font-mono text-kicker tracking-label uppercase border rounded-sm px-1 ${STATUS_TONE[e.status]}`}
                  >
                    {STATUS_LABEL[e.status]}
                  </span>
                </p>
                {e.note && (
                  <p className="font-serif italic text-body-sm text-text-secondary/75 mt-0.5">{e.note}</p>
                )}
                <p className="font-mono text-kicker text-text-secondary/55 mt-0.5 break-words">
                  {e.sources.map((sid, i) => {
                    const s = sourceById.get(sid);
                    if (!s) return null;
                    return (
                      <span key={sid}>
                        {i > 0 && " · "}
                        {s.href ? (
                          <a href={s.href} className="hover:text-gold underline underline-offset-2" rel="noreferrer">
                            {s.citation}
                          </a>
                        ) : (
                          s.citation
                        )}
                      </span>
                    );
                  })}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
