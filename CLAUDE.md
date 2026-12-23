@AGENTS.md

# Project notes

## Home page featured portrait — and where it is meant to go

- The home page has a "This week's portrait" band (`src/components/home/FeaturedPortrait.tsx`,
  data in `src/data/featured.ts`). It rotates weekly through a short curated list,
  leads with the portrait's question rather than the person, and uses no images.
  `collectionIntegrityErrors()` checks each entry against its source at build time.
- Curation is deliberately cautious. Titans alternate with long-standing figures
  (Gandalf, Prospero…). Titans whose portraits carry a direct conflict of interest with
  the atlas's maker (Amodei, Altman, Sutskever, Hassabis, Musk, Huang, Thiel, Nadella,
  Gebru, LeCun, Bengio) stay out of the rotation until a reader without that stake has
  checked them. Every Titan card says it is provisional. The band must not touch or
  depend on the Today draw.
- **Intended next form: pairings.** The single-portrait band is a first step. The aim
  is to feature a *pair* — two names under one shared question — in the manner of
  Plutarch's Parallel Lives, which is the collection's premise. That depends on the
  paired essays being written first (candidates: Altman and Sutskever on November
  2023; Hinton, Bengio and LeCun on one question; Fei-Fei Li and Gebru as teacher and
  student; Jobs and Nadella as founder and successor). When those exist, extend
  `FeaturedPortrait` with a `pairing` kind that links to the essay, and prefer
  pairings over single portraits in the rotation.
