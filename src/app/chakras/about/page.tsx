import Link from "next/link";
import { CHAKRA_REALMS, getChakrasByRealm } from "@/data/chakras/archetypes";
import { buildPageMetadata } from "@/lib/site";
import BlindSpotsSection from "@/components/shared/BlindSpotsSection";
import ChakraYantra from "@/components/ChakraYantra";

export const metadata = buildPageMetadata({
  title: "About - Chakras",
  description:
    "The seven chakras read as a developmental psychology of the body: the 1577 tantric text, Jung's 1932 seminar, Judith's rights and demons - and the history of how a various tradition became the Western rainbow.",
  path: "/chakras/about",
});

const LINK = "text-gold underline underline-offset-2 hover:text-gold/80 transition-colors";

export default function ChakrasAbout() {
  return (
    <div className="min-h-screen px-6 pt-24 pb-20 md:pt-32">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-kicker tracking-display text-gold/80 uppercase mb-4 animate-slide-up">
          About the System
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-text-primary tracking-tight leading-display mb-10 animate-slide-up">
          The Archetypes,{" "}
          <span className="text-gold glow-text-subtle">in the Body</span>
        </h1>

        <div className="space-y-8 text-text-secondary leading-relaxed font-light animate-slide-up delay-200">
          <section>
            <h2 className="font-serif text-2xl text-text-primary mb-3 font-medium">
              What the Chakras Are Here
            </h2>
            <p className="mb-4">
              Every other system on this atlas places the archetypes somewhere
              abstract — a wheel, a deck, a circle of nine, a story. The chakra
              system places them in the body: seven centers stacked along the
              spine, each tied to a region, an element, and a particular way of
              meeting the world. Root, sacral, solar plexus, heart, throat, third
              eye, crown. The vocabulary is so widely circulated that most people
              can point to their own heart chakra without having read a word of
              the tradition it comes from.
            </p>
            <p>
              On this site the seven are read as <em>developmental stations</em>{" "}
              — a map of what a psyche must secure, feel, will, love, say, see
              and understand, roughly in that order — not as an anatomy of
              energy. Whether there is a lotus of twelve petals in your chest is
              not a question this atlas can or will answer. What the figure of
              the unstruck heart <em>means</em> — love that does not need an
              answer, the point where the lower and upper currents meet — is a
              question for psychology, and the only one asked here.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-text-primary mb-3 font-medium">
              One Column, Three Realms
            </h2>
            <p className="mb-4">
              The column has a clean internal grammar. Each center governs a
              tattva, an element, and the elements thin as they rise: earth,
              water, fire, air, ether — then light, then nothing material at all.
              Each is drawn as a lotus of a fixed number of petals (four, six,
              ten, twelve, sixteen, two, a thousand) around a yantra: earth&rsquo;s
              square, water&rsquo;s crescent, fire&rsquo;s downward triangle,
              air&rsquo;s six-pointed star, ether&rsquo;s circle. The marks on
              every page of this system are drawn from those descriptions.
            </p>
            <div className="grid gap-4 mb-4">
              {[...CHAKRA_REALMS].reverse().map((realm) => {
                const members = [...getChakrasByRealm(realm.id)].reverse();
                return (
                  <div
                    key={realm.id}
                    className="rounded-sm p-5"
                    style={{
                      background: `linear-gradient(145deg, ${realm.color}0C, transparent)`,
                      border: `1px solid ${realm.color}28`,
                    }}
                  >
                    <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                      <h3 className="font-serif text-xl font-medium" style={{ color: realm.color }}>
                        {realm.label}
                      </h3>
                      <span className="font-mono text-label tracking-label text-muted uppercase">
                        {realm.tagline}
                      </span>
                    </div>
                    <p className="text-sm mb-3">{realm.description}</p>
                    <div className="flex gap-x-5 gap-y-2 flex-wrap">
                      {members.map((c) => (
                        <Link
                          key={c.slug}
                          href={`/chakras/archetype/${c.slug}`}
                          className="font-serif text-sm inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                          style={{ color: c.accentColor }}
                        >
                          <ChakraYantra slug={c.slug} color={c.accentColor} size={20} strokeWidth={1.3} bare className="shrink-0" />
                          {c.english}
                          <span className="font-mono text-kicker text-muted uppercase tracking-kicker">
                            {c.element} · {c.petals === 1000 ? "1000" : c.petals}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <p>
              The affect labels used in the atlas&rsquo;s feature space — the
              root on fear, the sacral center on desire, the solar plexus on
              anger, the heart on shame and grief — are a{" "}
              <em>structural inference</em> made here, by way of Judith&rsquo;s
              &ldquo;demons&rdquo; and the Enneagram&rsquo;s centers. They are
              offered because they make the cross-system resonances legible, and
              flagged because inference dressed as tradition is exactly the
              failure mode this site exists to avoid.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-text-primary mb-3 font-medium">
              A Western Composite
            </h2>
            <p className="mb-4">
              The seven-chakra body is not one ancient doctrine but a
              twentieth-century assembly. Tantric texts across Śaiva, Śākta and
              Buddhist lineages describe subtle-body centers in many different
              counts — four, five, six, nine, more — with different locations,
              functions and practices; they are maps for meditation and ritual
              visualization, not a universal anatomy. The scheme the West
              inherited comes chiefly from a single sixteenth-century text, the{" "}
              <em>Ṣaṭ-cakra-nirūpaṇa</em> (&ldquo;description of the six
              centers&rdquo;, Pūrṇānanda, 1577), which counts six chakras with
              the thousand-petalled lotus above them.
            </p>
            <p className="mb-4">
              That text reached English through Arthur Avalon — the judge Sir
              John Woodroffe — in <em>The Serpent Power</em> (1919). Theosophy had
              already begun reworking the centers (C. W. Leadbeater,{" "}
              <em>The Chakras</em>, 1927), and in 1932 Jung gave the seminar that
              brought them into depth psychology. The rainbow — red at the root
              through violet at the crown — arrived later still, in the 1970s
              (Christopher Hills, <em>Nuclear Evolution</em>), as Kurt Leland
              documents in <em>Rainbow Body</em> (2016). The sixteenth-century
              text gives the lotuses quite different colours: crimson, vermilion,
              rain-cloud, a deep red for the heart, smoky purple, and white.
            </p>
            <p>
              This site uses the rainbow anyway, because it is now the shared
              visual vocabulary and the seven accents need to be told apart — but
              every chakra page carries a note giving the colour the 1577 text
              actually prescribes. That is the general rule for this system: the
              composite is hosted, and its seams are left visible.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-text-primary mb-3 font-medium">
              What Jung Actually Said
            </h2>
            <p className="mb-4">
              Jung&rsquo;s 1932 seminar (published as{" "}
              <em>The Psychology of Kundalini Yoga</em>, ed. Sonu Shamdasani,
              1996) is the hinge between the tantric text and everything
              psychological done with it since. He read the ascent through the
              chakras as a symbolic description of individuation: the root as
              the ordinary world of cause and effect where the gods are asleep;
              the water of the second center as the first descent into the
              unconscious; the fire of the third as the realm of the passions;
              the heart as the place where the Self is first glimpsed and
              individuation properly begins; the throat as the threshold of
              psychic reality, where ideas are felt to be more real than things.
            </p>
            <p>
              He was also unusually frank about the limits. He warned Western
              listeners against practising kundalini yoga as a technique, said
              the upper centers were for most Europeans descriptions rather than
              experiences, and declined to say anything psychological about the
              crown at all. That reticence is the licence this site inherits:
              the chakras as a symbolic text to be interpreted, not a method to
              be performed.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-text-primary mb-3 font-medium">
              Judith&rsquo;s Developmental Turn
            </h2>
            <p className="mb-4">
              The vocabulary used on these pages — each chakra&rsquo;s{" "}
              <em>right</em>, its <em>demon</em>, its developmental window — comes
              from Anodea Judith&rsquo;s <em>Wheels of Life</em> (1987) and{" "}
              <em>Eastern Body, Western Mind</em> (1996). Judith mapped the seven
              onto Western developmental psychology, drawing on Erikson&rsquo;s
              stages and the bioenergetic character structures of Reich and
              Lowen: the root as the first year&rsquo;s question of trust, the
              solar plexus as the toddler&rsquo;s fight for autonomy against
              shame, the heart as the early-school child&rsquo;s discovery of
              relationship.
            </p>
            <p>
              That makes the chakra system the most explicitly{" "}
              <em>developmental</em> map on the atlas — the column is a timeline
              as well as a body — which is why it enters the developmental-stage
              axis so cleanly. It also makes it, like archetypal astrology, a
              documented translation. When the heart chakra rhymes with the
              Caregiver, the rhyme runs through Judith&rsquo;s reading of Western
              psychology, not through independent convergence, and every
              chakra mapping in the resonance clusters carries that dissent.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-text-primary mb-3 font-medium">
              The Shadow as Imbalance
            </h2>
            <p>
              The chakra system&rsquo;s shadow grammar is <em>imbalance</em>:
              every center can run too cold (deficiency) or too hot (excess), and
              both are organized around the same unmetabolized feeling — fear at
              the root, guilt in the sacral waters, shame in the solar fire,
              grief in the heart, lies in the throat, illusion at the brow,
              attachment at the crown. Structurally it is the closest cousin to
              KWML&rsquo;s inflated and deflated poles, but with two differences:
              the poles circle a named affect rather than an archetype, and the
              system is vertical, so one center&rsquo;s deficiency is often paid
              for by a neighbour&rsquo;s excess — the closed heart propped up by
              an overworked will. How this compares with the other systems&rsquo;
              shadow structures is taken up in{" "}
              <Link href="/about/shadow-structures" className={LINK}>
                Shadow Structures
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-text-primary mb-3 font-medium">
              A Guest from a Living Tradition
            </h2>
            <p>
              Unlike the Major Arcana or the monomyth, the chakras belong to
              traditions that are still practised — Hindu, Jain and Buddhist
              lineages in which subtle-body work is embedded in initiation,
              teacher and text. Lifting seven centers out of that context and
              setting them beside the Enneagram is itself an act of translation
              that those traditions did not ask for. This atlas cannot resolve
              that; it can only be honest about it — naming its sources,
              distinguishing the 1577 text from the 1970s rainbow and the 1990s
              psychology, and declining to teach practice. The chakras are hosted
              here as a vocabulary that sees something the other systems miss:
              that the psyche has a body, and the body has an order.
            </p>
          </section>

          <BlindSpotsSection system="chakras" />
        </div>

        <div className="mt-16 text-center animate-slide-up delay-500">
          <Link
            href="/chakras"
            className="inline-flex items-center gap-2 font-mono text-kicker tracking-label text-muted uppercase hover:text-gold transition-colors duration-300"
          >
            <span className="w-6 h-px bg-current" />
            Back to the column
            <span className="w-6 h-px bg-current" />
          </Link>
        </div>
      </div>
    </div>
  );
}
