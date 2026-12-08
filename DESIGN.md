# Iconography — Principles for Totems, Motion, and Cards

This document is the editorial style guide for how archetypes are *drawn* on this site. It is a small constitution, not a spec — code should bend toward it, not the other way around.

The premise is simple: the site covers six typologies (KWML, Jungian, Enneagram, MBTI, Tarot, Hero's Journey) plus the Atlas cluster layer. Each system has its own visual **dialect**, reflecting its own epistemology. But all dialects share one **grammar**, so the site reads as a single volume rather than an anthology.

---

## 1. Dialects — one per system

Each system's totem language is grounded in what the system is actually *for*. Dialects are not interchangeable: a KWML card never wears a Tarot halo, a Jungian totem never becomes a pentagram.

| System | Dialect | Why this dialect |
|---|---|---|
| **KWML** | 3D platonic solids with bloom | Moore/Gillette's developmental masculine — maturity as geometric integrity. Crown, blade, nested solids, torus knot. |
| **Jungian** | 3D organic / biological forms | Pearson-Marr — transformation, growth, nature. Seeds, petals, rings of twelve. |
| **Enneagram** | 3D physical instruments | Somatic typology; gut-wisdom as calibration. Plumb line, cupped heart, scales. |
| **MBTI** | Animated cognitive geometry (N/S/T/F glyph layers); 3D extrusion at hero | Functions as circuitry. 2D glyph at ambient scale, same vocabulary re-extruded in z at ceremonial hero. |
| **Tarot** | Bespoke 2.5D arcana compositions (layered motifs); card flip to shadow | The card *is* the totem. Each major arcana drawn from a shared motif vocabulary (pillar, chalice, crown, wreath…), z-layered for depth. |
| **Hero's Journey** | Mythic line drawing (silhouette) | Narrative archetypes sketched as myth. Currently static; see §8 Future Work. |
| **Astrology** | Celestial armillary & traditional sigils (2D emblem ↔ 3D armillary) | The tropical zodiac as a classical horoscopic instrument. One primitive (`src/lib/zodiac-iconography.ts`) — traditional zodiac sigils, alchemical element triangles, planetary rulers, 30° ecliptic arc, and `☍` opposition — drives `ZodiacGlyph`, `AstrologySymbols`, `AstrologyConstellation` (2D/ambient), `AstrologyTotemCanvas` (3D sculpted sigil + armillary + IAU asterisms), `ZodiacWheel`, and OG cards. Element tunes motion. |
| **Chakras** | Lotus yantras (2D stroke ↔ 3D cupped lotus) | The subtle body as a column. One primitive (`src/lib/chakra-yantras.ts`) — petals, pericarp, element yantra, bindu — drives `ChakraYantra` (2D/ambient/atlas), `ChakraTotemCanvas` (3D grid/hero) and the OG card. Element tunes motion. |
| **Atlas cluster** | Distilled 2D motif (`ClusterTotem`) | Essences extracted from the systems. Reduced glyphic form — the lowest-common-denominator sign. |

---

## 2. The shared grammar

What makes six dialects feel like one volume:

- **Breath rhythm.** Every totem breathes at a 5.5–6s cycle (matches `--color-bg`'s global `breathe-subtle`). Faster heartbeats are reserved for ceremonial/hero scale, where they can hold the room.
- **Stroke primacy.** 2D marks are stroked, not filled. Fill appears only as a radial halo, a shadow-layer, or a hover reveal — never as the primary mass of a glyph.
- **One accent, one totem.** The archetype's `accentColor` is the totem's only saturated color. Everything else is neutral or opacity-derived from that accent (the established `${color}28`, `${color}55` pattern).
- **Negative-space emission on dark; inverted fill on light.** Current designs assume a dark canvas. On light mode, emission collapses; the intended inversion is filled silhouettes with subtle inner shadow. (Not yet implemented — see §8.)
- **Four motion primitives, no more.** `spin / breath / pulse / shimmer`. Defined once in `src/lib/motion-primitives.ts`; imported everywhere else.
- **Hover is meaning, not decoration.** Hover should surface the shadow pole, brighten the accent, or draw in the dashed ring. Never "scale up for its own sake."

---

## 3. Totem scales are semantic

There are exactly five scales, defined in `src/lib/totem-sizes.ts`. Each carries an animation *budget* — how much motion it is allowed.

| Scale | Pixels | Use | Animation budget |
|---|---|---|---|
| `xs` | 22 | inline wayfinding, breadcrumbs, cluster marks | static or slow breath only |
| `sm` | 40 | index-card thumbnail | breath only |
| `md` | 72 | section headers, inline figures | breath + one accent motion |
| `lg` | 120 | detail-page hero (2D) | full vocabulary |
| `hero` | 200+ | ceremonial 3D canvases | full vocabulary + post-processing (bloom) |

**Ambient-vs-ceremonial discipline.** A grid of 20 index cards that all spin, breathe, and shimmer is visual noise. The budget table exists so that an `sm` totem in an index grid stays quiet, and a `hero` totem on a detail page earns its shimmer.

**Note on MBTI sizing.** `MbtiGlyph` is internally calibrated at denser pixel values (sm=72, md=128, lg=200) because its cognitive-geometry primitives need the space to read. Treat `MbtiGlyph size="sm"` as occupying the visual weight of an `md` in the canonical scale.

**Note on MBTI dimensionality.** MBTI has **one vocabulary** (NodeBurst / SquareStack / GridCross / CircleRings) rendered in two dimensionalities:

- **2D `MbtiGlyph`** — used at `sm` ambient scale (sibling cards, resonance mentions, OG/share cards, anywhere Satori must render the glyph).
- **3D `MbtiTotemCanvas`** — used at `md`+ surfaces where WebGL is available: temperament grid cards (index page) *and* the detail-page hero. Matches the Jungian / Enneagram pattern where the 3D totem is the primary per-archetype icon across index and hero.

The 3D primitives are a literal z-extrusion of the 2D primitives — NodeBurst → sphere+spikes, SquareStack → cube + rails/inner-cube, GridCross → lattice, CircleRings → tori. Same vocabulary, same dom/aux hierarchy, same breath rhythm. This is **not a 2D-ambient / 3D-ceremonial split**: it is one form expressed at two dimensionalities, with 2D reserved for surfaces where Three.js is unavailable or cost-prohibitive.

---

## 4. Card anatomy — *frame → field → token*

Every card composes three layers:

- **Frame** — border, corner ornaments, meta header (system name, inner-group badge), footer tag row. Owned by `CardShell`.
- **Field** — accent-driven background gradient. The emotional ground.
- **Token** — the totem itself. Plugged in by dialect from the totem registry.

**Reading order** (editorial hierarchy): **token → name → motto → meta tags**. This matches the humanist typography already on site and keeps the eye moving down through the archetype, not across UI chrome.

**Shadow discipline.** Active/passive shadow copy belongs on the back of the card (the Tarot flip pattern) or behind a hover reveal — never front-and-center in ambient grids. An index card is a *promise* of the archetype, not a dossier.

**What is NOT a card.** `TarotCard` and `OppositeCard` are *ceremonial* cards — flip, diptych — and do not compose through `CardShell`. Forcing them through the shell would flatten what makes them special.

---

## 5. Totem map — unique but consistent

```
                 ambient (sm)           grid (md)                       ceremonial (lg/hero)
KWML          →  ArchetypeSymbol        ArchetypeSymbol                 TotemCanvas (3D platonic)
Jungian       →  glyph + ring           JungianTotemCanvas              JungianTotemCanvas
Enneagram     →  numeral + ring         EnneagramTotemCanvas            EnneagramTotemCanvas
MBTI          →  MbtiGlyph 2D           MbtiTotemCanvas (3D, 128px)     MbtiTotemCanvas (3D, 208px)
Tarot         →  halo + ArcanaGlyph     ArcanaGlyph inside TarotCard    TarotCard (flip + foil + parallax)
Hero's Journey → HeroJourneyIcon        HeroJourneyIcon                 [gap — see §8]
Astrology     →  AstrologyConstellation AstrologyTotemCanvas (3D)       AstrologyTotemCanvas + ZodiacWheel
Chakras       →  ChakraYantra 2D        ChakraTotemCanvas (3D)          ChakraTotemCanvas + ChakraColumn
Atlas cluster →  ClusterTotem           ClusterTotem                    ClusterTotem hero
```

Each cell is unique in what it *draws*; consistent in what it *obeys* (grammar, scale budget, card anatomy). Routing lives in `src/data/totem-registry.ts` — one entry per system.

### 5a. The Tarot motif vocabulary

Tarot's dialect is a shared library of ~25 stroke-based motif primitives in `src/components/tarot/arcanaMotifs.tsx` — **pillar, crown, wreath, chalice, sword, scales, crescent, pentagram, star-8, infinity, wheel, wand, throne-cube, horizon, lightning, figure, tower, ladder, scythe, trumpet, angel-arc, ripples, chains, pouring-arc, mote**. Each major arcana is a composition of 2–4 primitives dispatched in `ArcanaGlyph.tsx`, layered back-to-front with per-layer `z` (0 → 1) that drives:

- **Parallax drift** at ceremonial scale. `TarotCard`'s cursor-tracked tilt is piped into the glyph; each layer translates proportional to its `z` so the composition reads as 2.5D depth.
- **Shadow stacking** — a subtle `feGaussianBlur` + offset filter applied to the whole group gives the layered motifs a carved quality.

Compositional rules: layer the backdrop (horizon, wreath, star-field) at low `z`; central figures / solids mid; active fore elements (motes, glints, small stars) high. No more than 4 layers per card — more becomes noise.

**OG compatibility.** Satori / resvg do not support SVG `<filter>` or animation. The glyph accepts `simple` which strips filters for OG rendering while keeping the same path geometry. A small number of motif shapes were sensitive to Satori's renderer (e.g. arc commands with asymmetric `rx/ry`, or certain `<g>` wrappers); the guiding rule is: **prefer `<path>` with cubic beziers over `<line>`/`<rect>`/`<ellipse>` arcs** when building new motifs, and test the OG path before shipping.

---

## 6. Motion vocabulary

All repeating animation comes from one of four primitives in `src/lib/motion-primitives.ts`:

| Primitive | Shape | Typical duration | When to reach for it |
|---|---|---|---|
| **breath** | scale [1 → 1.05 → 1], easeInOut | 4–6s | The always-on baseline. Every ambient totem breathes. |
| **spin** | rotate 0 → 360°, linear | 14–80s | Slow orbit of a secondary ring or accent layer. Never fast. |
| **pulse** | opacity [0.55 → 1 → 0.55], easeInOut | 2–3s | Marking a *center* or the active pole. Rarer than breath. |
| **shimmer** | pathLength [0 → 1 → 1], opacity [0 → 1 → 0.5] | 2.5–4s | Tracing a line into existence. Use for path reveals and accents. |

One-off / bespoke animation (Tarot flip, 3D `useFrame` loops) is exempt from the primitive contract, but should still honor breath rhythm and accent discipline.

---

## 7. Accessibility & motion

- **Reduced motion is sacred.** The global `prefers-reduced-motion` CSS rule at `globals.css:294-301` kills CSS animation. Framer Motion and Three.js need their own opt-outs: use `useReducedMotion()` and skip `useFrame` updates. A frozen pose is fine; a spinning hero totem behind a user who asked for stillness is not.
- **Totems deserve names.** Most totems currently render with `aria-hidden` or decorative roles. The ambition is that every ambient totem exposes an `aria-label` derived from `"${archetype.name} — ${system.name}"`. See §8.
- **Hover states are not required for comprehension.** If important information appears only on hover, it's hidden from touch users and keyboard users. The shadow pole copy currently handled on the Tarot flip is the right pattern; a hover-only tooltip for a critical pole would not be.

---

## 8. Future work

Listed in impact order. These are not in scope for the current pass; this document records the intent.

1. **Hero's Journey motion.** Eight static SVGs in `HeroJourneyArchetypeIcon.tsx`. Commit to the "sketched myth" dialect and animate with `shimmer` — trace each outline on scroll-into-view, or breathe the linework.
2. **Light-mode totem strategy.** Emissive glows collapse on the light palette. Audit every totem and implement the inversion (filled silhouettes, no bloom) as a deliberate second pose, not a hack.
3. **Share-card alignment.** OG images at `src/app/api/card/[system]/[slug]/route.ts` should pull from the same totem registry so social previews match the live dialect.
4. **Accessible names everywhere.** Walk every totem component; remove blanket `aria-hidden`, add proper `aria-label` grounded in archetype + system.

---

## Canonical files

```
src/lib/totem-sizes.ts         — TotemSize, TOTEM_PX
src/lib/motion-primitives.ts   — spin, breath, pulse, shimmer
src/data/totem-registry.ts     — (systemId) → ambient totem renderer
src/components/shared/CardShell.tsx         — frame + field
src/components/shared/ArchetypeCardVisual.tsx — dispatcher, reads the registry
```

If you are adding a seventh system, start at the registry and the scale table. Do not write an eighth `if (systemId === …)` branch.

---

## 9. Propagation sweep — the iconography parity rule

**When an archetype icon changes, it changes everywhere the archetype appears.** An unswept surface breaks recognition: a reader clicks a card and lands on an unrelated-looking form. This is the single most common iconography regression on this site.

Before shipping any change to a per-archetype icon (2D glyph, 3D totem, card face, motif primitive), walk the full journey and confirm every surface renders the same vocabulary:

### 9a. Per-archetype icon surfaces — audit list

For the system you changed, verify each of these (skip rows that don't apply):

| Surface | Primary location |
|---|---|
| **Index page grid card** | `src/app/<system>/page.tsx` or `<System>TemperamentGrid.tsx` / cluster/triad grid |
| **Index ambient / wayfinding** | `src/components/shared/totemRenderers.tsx` (fed by `totem-registry.ts`) |
| **Detail page hero** | `src/components/<System>DetailClient.tsx` |
| **Sibling / related cards** | bottom of `<System>DetailClient.tsx` |
| **Cross-system resonance** | `src/components/resonance/CrossSystemResonance*.tsx` |
| **All-archetypes index** | `src/app/archetypes/page.tsx` (uses `totem-registry`) |
| **Modal view** | `src/app/<system>/@modal/…` (usually reuses `<System>DetailClient`) |
| **OG / share card** | `src/app/api/card/<system>/[slug]/route.ts` and `src/lib/og-totems.tsx` (Satori — no filters/animation) |
| **Atlas / cluster surfaces** | `src/components/atlas/…` |

### 9b. Ambient vs ceremonial is a dimensionality choice, not a visual split

If a system has a 2D glyph and a 3D totem, they **must be the same vocabulary** — the 3D is a z-extrusion of the 2D primitives, not an unrelated ceremonial form. The 2D is reserved for surfaces where WebGL is unavailable or cost-prohibitive (Satori OG, sm scale). Everywhere else, prefer the 3D.

If the two forms drift — different primitives, different silhouette — collapse them back to one vocabulary before shipping. Iconography parity is non-negotiable.

### 9c. Shared primitive libraries are the propagation unit

When multiple archetypes in a system share a motif (Tarot: pillars, crowns, wreaths, chalices), those primitives live in **one** file (`src/components/tarot/arcanaMotifs.tsx`), and every composition dispatches from it. A change to the primitive propagates to all 22 arcana automatically. Don't inline a motif into a single card — you will end up editing it in 6 places.

Same logic for MBTI: the N / S / T / F primitives live in `MbtiGlyph.tsx` (2D) and `MbtiTotemCanvas.tsx` (3D). The two files are locked vocabularies — a change to one requires the matching change in the other.

### 9d. Before committing an iconography change

- [ ] Ran every surface in §9a that applies to the system you touched.
- [ ] If the system has 2D + 3D forms: confirmed they still share primitives.
- [ ] If the system has a shared motif library: change lives in the library, not in consumers.
- [ ] OG / Satori path tested (`simple={true}` or Satori-safe paths — no `<filter>`, no animation, prefer `<path>` with cubic beziers).
- [ ] `prefers-reduced-motion` still kills animation on every surface.
