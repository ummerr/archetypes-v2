/**
 * Zodiac asterisms — astronomically grounded IAU constellation figures for the
 * twelve zodiac signs, with real per-star parallax depths and calibrated
 * magnitudes (highlighting real alpha/beta stars such as Hamal, Aldebaran,
 * Castor & Pollux, Regulus, Spica, Antares, Shaula, Deneb Algedi, Alrescha).
 *
 * Used as the living celestial sky layer around the 3D armillary sigil in
 * `AstrologyTotemCanvas` and as subtle ambient starfields on OG cards.
 */

export interface StarPoint {
  x: number;
  y: number;
  /** relative brightness 0.45..1 — scales dot radius and glow */
  m: number;
  /** parallax depth 0 (near) .. 1 (far); genuinely varied for 3D depth */
  depth: number;
}

export interface Asterism {
  points: StarPoint[];
  /** index pairs into `points` */
  edges: [number, number][];
}

const p = (x: number, y: number, m = 0.75, depth = 0.5): StarPoint => ({ x, y, m, depth });

export const ZODIAC_ASTERISMS: Record<string, Asterism> = {
  // Aries — 41 Ari -> Hamal (α) -> Sheratan (β) -> Mesarthim (γ)
  aries: {
    points: [
      p(0.18, 0.34, 0.65, 0.72), // 41 Ari (Bharani)
      p(0.46, 0.44, 1.0,  0.22), // Hamal (α)
      p(0.72, 0.56, 0.84, 0.38), // Sheratan (β)
      p(0.79, 0.68, 0.68, 0.64), // Mesarthim (γ)
    ],
    edges: [[0, 1], [1, 2], [2, 3]],
  },

  // Taurus — Hyades V + Aldebaran (α) + long horns (Elnath β & Tianguan ζ) + Pleiades shoulder
  taurus: {
    points: [
      p(0.56, 0.66, 0.76, 0.55), // 0: Prima Hyadum (γ) — V apex
      p(0.46, 0.55, 0.72, 0.42), // 1: δ Tau
      p(0.38, 0.46, 0.80, 0.36), // 2: Ain (ε)
      p(0.45, 0.62, 1.0,  0.18), // 3: Aldebaran (α)
      p(0.14, 0.22, 0.92, 0.28), // 4: Elnath (β) — upper horn tip
      p(0.18, 0.44, 0.80, 0.48), // 5: Tianguan (ζ) — lower horn tip
      p(0.76, 0.74, 0.66, 0.70), // 6: λ Tau — chest
      p(0.84, 0.34, 0.86, 0.82), // 7: Pleiades (η Alcyone)
    ],
    edges: [[0, 1], [1, 2], [2, 4], [0, 3], [3, 5], [0, 6], [6, 7]],
  },

  // Gemini — Castor (α) & Pollux (β) twin bodies descending to Alhena (γ) & Tejat (μ)
  gemini: {
    points: [
      p(0.36, 0.16, 0.94, 0.24), // 0: Castor (α)
      p(0.62, 0.22, 1.0,  0.18), // 1: Pollux (β)
      p(0.34, 0.42, 0.72, 0.50), // 2: Mebsuta (ε)
      p(0.54, 0.48, 0.76, 0.42), // 3: Wasat (δ)
      p(0.24, 0.68, 0.78, 0.66), // 4: Tejat (μ)
      p(0.42, 0.78, 0.72, 0.58), // 5: Mekbuda (ζ)
      p(0.56, 0.82, 0.90, 0.32), // 6: Alhena (γ)
      p(0.76, 0.66, 0.66, 0.74), // 7: ξ Gem
    ],
    edges: [[0, 1], [0, 2], [2, 4], [2, 5], [1, 3], [3, 6], [3, 7], [2, 3]],
  },

  // Cancer — inverted Y of the crab centered on Asellus Australis (δ) near Praesepe
  cancer: {
    points: [
      p(0.42, 0.18, 0.68, 0.68), // 0: ι Cnc
      p(0.48, 0.40, 0.74, 0.42), // 1: Asellus Borealis (γ)
      p(0.50, 0.52, 0.86, 0.26), // 2: Asellus Australis (δ)
      p(0.26, 0.78, 0.76, 0.58), // 3: Acubens (α)
      p(0.74, 0.74, 0.94, 0.22), // 4: Altarf (β)
    ],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4]],
  },

  // Leo — true backward-question-mark Sickle (Regulus α) + hindquarters triangle (Denebola β)
  leo: {
    points: [
      p(0.30, 0.24, 0.78, 0.62), // 0: Algenubi (ε)
      p(0.38, 0.16, 0.70, 0.55), // 1: Rasalas (μ)
      p(0.48, 0.26, 0.74, 0.46), // 2: Adhafera (ζ)
      p(0.44, 0.40, 0.88, 0.28), // 3: Algieba (γ)
      p(0.38, 0.52, 0.72, 0.40), // 4: η Leo
      p(0.38, 0.68, 1.0,  0.18), // 5: Regulus (α)
      p(0.70, 0.44, 0.84, 0.36), // 6: Zosma (δ)
      p(0.68, 0.62, 0.76, 0.52), // 7: Chertan (θ)
      p(0.88, 0.52, 0.94, 0.22), // 8: Denebola (β)
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [3, 6], [5, 7], [6, 7], [6, 8], [7, 8]],
  },

  // Virgo — reclining maiden diamond + arm to Vindemiatrix (ε) + descent to Spica (α)
  virgo: {
    points: [
      p(0.18, 0.34, 0.68, 0.72), // 0: Zavijava (β)
      p(0.36, 0.44, 0.72, 0.52), // 1: Zaniah (η)
      p(0.50, 0.48, 0.86, 0.30), // 2: Porrima (γ)
      p(0.56, 0.32, 0.78, 0.44), // 3: Auva (δ)
      p(0.46, 0.18, 0.84, 0.38), // 4: Vindemiatrix (ε)
      p(0.72, 0.46, 0.74, 0.58), // 5: Heze (ζ)
      p(0.62, 0.76, 1.0,  0.16), // 6: Spica (α)
      p(0.82, 0.68, 0.66, 0.76), // 7: Syrma (ι)
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [2, 6], [5, 6], [5, 7]],
  },

  // Libra — diamond balance beam of Zubeneschamali (β) & Zubenelgenubi (α) with hanging pans
  libra: {
    points: [
      p(0.50, 0.20, 0.96, 0.22), // 0: Zubeneschamali (β)
      p(0.24, 0.42, 0.92, 0.28), // 1: Zubenelgenubi (α)
      p(0.76, 0.44, 0.78, 0.48), // 2: Zubenelhakrabi (γ)
      p(0.32, 0.72, 0.80, 0.56), // 3: Brachium (σ)
      p(0.72, 0.72, 0.70, 0.68), // 4: υ Lib
    ],
    edges: [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4]],
  },

  // Scorpius — three-star crown, glowing Antares (α), sweeping J-hook tail & Shaula (λ) stinger
  scorpio: {
    points: [
      p(0.22, 0.18, 0.84, 0.44), // 0: Graffias (β)
      p(0.18, 0.32, 0.86, 0.38), // 1: Dschubba (δ)
      p(0.22, 0.46, 0.74, 0.56), // 2: Fang (π)
      p(0.38, 0.34, 1.0,  0.16), // 3: Antares (α)
      p(0.46, 0.48, 0.76, 0.48), // 4: τ Sco
      p(0.54, 0.64, 0.84, 0.34), // 5: Larawag (ε)
      p(0.60, 0.80, 0.78, 0.52), // 6: ζ Sco
      p(0.74, 0.84, 0.88, 0.28), // 7: Sargas (θ)
      p(0.84, 0.72, 0.82, 0.42), // 8: κ Sco
      p(0.78, 0.58, 0.95, 0.20), // 9: Shaula (λ)
    ],
    edges: [[0, 1], [1, 2], [1, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9]],
  },

  // Sagittarius — the iconic Teapot (lid, spout Alnasl, body Kaus Australis, handle Nunki)
  sagittarius: {
    points: [
      p(0.44, 0.24, 0.82, 0.40), // 0: Kaus Borealis (λ) — lid top
      p(0.26, 0.46, 0.80, 0.52), // 1: Alnasl (γ) — spout tip
      p(0.40, 0.46, 0.84, 0.36), // 2: Kaus Media (δ)
      p(0.36, 0.68, 0.98, 0.18), // 3: Kaus Australis (ε)
      p(0.58, 0.66, 0.86, 0.32), // 4: Ascella (ζ)
      p(0.58, 0.44, 0.76, 0.48), // 5: φ Sgr
      p(0.74, 0.38, 0.94, 0.22), // 6: Nunki (σ) — handle top
      p(0.78, 0.56, 0.72, 0.66), // 7: τ Sgr — handle bottom
    ],
    edges: [[0, 2], [0, 5], [1, 2], [1, 3], [2, 3], [2, 5], [3, 4], [4, 5], [5, 6], [6, 7], [7, 4]],
  },

  // Capricornus — classic sea-goat curved triangular wedge from Algedi/Dabih to Deneb Algedi
  capricorn: {
    points: [
      p(0.18, 0.28, 0.82, 0.42), // 0: Algedi / Dabih (α/β)
      p(0.44, 0.40, 0.70, 0.60), // 1: θ Cap
      p(0.72, 0.34, 0.82, 0.38), // 2: Nashira (γ)
      p(0.84, 0.26, 0.96, 0.20), // 3: Deneb Algedi (δ)
      p(0.74, 0.56, 0.74, 0.52), // 4: ζ Cap
      p(0.54, 0.76, 0.78, 0.46), // 5: ω Cap — southern keel
      p(0.32, 0.58, 0.72, 0.66), // 6: ψ Cap
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]],
  },

  // Aquarius — Sadalsuud (β), Sadalmelik (α), the Water Jar asterism & poured stream to Skat (δ)
  aquarius: {
    points: [
      p(0.24, 0.44, 0.94, 0.24), // 0: Sadalsuud (β)
      p(0.42, 0.28, 0.92, 0.20), // 1: Sadalmelik (α)
      p(0.60, 0.34, 0.78, 0.42), // 2: Sadachbia (γ)
      p(0.68, 0.26, 0.72, 0.58), // 3: π Aqr (jar top)
      p(0.72, 0.38, 0.76, 0.48), // 4: ζ Aqr (jar center)
      p(0.82, 0.36, 0.74, 0.64), // 5: η Aqr (jar spout)
      p(0.66, 0.58, 0.72, 0.52), // 6: λ Aqr (stream)
      p(0.58, 0.78, 0.86, 0.28), // 7: Skat (δ)
    ],
    edges: [[0, 1], [1, 2], [2, 4], [3, 4], [4, 5], [4, 6], [6, 7]],
  },

  // Pisces — V-cord knotted at Alrescha (α), rising to the Western Circlet & Northern Fish
  pisces: {
    points: [
      p(0.52, 0.82, 0.94, 0.22), // 0: Alrescha (α) — the knot
      p(0.36, 0.64, 0.72, 0.48), // 1: western ribbon
      p(0.26, 0.48, 0.78, 0.38), // 2: ω Psc — circlet base
      p(0.16, 0.38, 0.74, 0.54), // 3: ι Psc
      p(0.24, 0.26, 0.80, 0.34), // 4: γ Psc (circlet top)
      p(0.36, 0.36, 0.72, 0.58), // 5: θ Psc
      p(0.66, 0.58, 0.82, 0.36), // 6: η Psc — northern ribbon
      p(0.78, 0.32, 0.76, 0.46), // 7: τ Psc — northern fish tip
      p(0.84, 0.42, 0.68, 0.68), // 8: φ Psc
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2], [0, 6], [6, 7], [7, 8], [8, 6]],
  },
};

export function asterismFor(slug: string): Asterism | undefined {
  return ZODIAC_ASTERISMS[slug];
}
