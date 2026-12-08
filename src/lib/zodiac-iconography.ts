/**
 * Traditional Western astrological iconography — the single canonical geometric
 * source for the Astrology dialect (DESIGN.md §9b/§9c).
 *
 * Every mark lives in a 100×100 coordinate box centered at (50, 50) and is
 * expressed strictly as straight segments and cubic Beziers (no SVG `A` or `Q`
 * commands), so the exact same geometry drives:
 *   1. 2D inline / wheel / micro SVG components (`ZodiacGlyph`, `AstrologySymbols`)
 *   2. 2D ambient emblems (`AstrologyConstellation`)
 *   3. 3D extruded armillary totems (`AstrologyTotemCanvas`, via sampled polylines)
 *   4. Satori / resvg OG share cards (`src/lib/og-totems.tsx`)
 *
 * No React hooks, no DOM globals, no Fragments — pure geometry.
 */

import type { ZodiacElement, ZodiacModality } from "@/types/astrology";

export interface Pt {
  x: number;
  y: number;
}

export type StrokeSeg =
  | { kind: "line"; to: Pt }
  | { kind: "cubic"; c1: Pt; c2: Pt; to: Pt };

export interface StrokeChain {
  start: Pt;
  segs: StrokeSeg[];
  closed?: boolean;
  /** Subtle z-layer hint (-1..1) for 3D sculptural separation on crossing strokes. */
  z?: number;
}

export type PlanetId =
  | "sun"
  | "moon"
  | "mercury"
  | "venus"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune"
  | "pluto";

export const ICON_C = 50;

const r2 = (n: number) => Math.round(n * 100) / 100;

const pt = (x: number, y: number): Pt => ({ x, y });

function lineChain(x0: number, y0: number, x1: number, y1: number, z = 0): StrokeChain {
  return { start: pt(x0, y0), segs: [{ kind: "line", to: pt(x1, y1) }], z };
}

function polyChain(points: [number, number][], closed = false, z = 0): StrokeChain {
  const [first, ...rest] = points;
  return {
    start: pt(first[0], first[1]),
    segs: rest.map(([x, y]) => ({ kind: "line" as const, to: pt(x, y) })),
    closed,
    z,
  };
}

/**
 * Exact circular arc approximated by tangent cubic Beziers (<= 60 deg per span).
 * Angles are in degrees in SVG screen space (0 = 3 o'clock, +90 = 6 o'clock).
 * Works cleanly for both positive (CW) and negative (CCW) sweeps.
 */
export function arcChain(
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
  z = 0,
): StrokeChain {
  const totalRad = ((endDeg - startDeg) * Math.PI) / 180;
  const count = Math.max(1, Math.ceil(Math.abs(endDeg - startDeg) / 60));
  const step = totalRad / count;
  const a0 = (startDeg * Math.PI) / 180;
  const start = pt(cx + r * Math.cos(a0), cy + r * Math.sin(a0));
  const segs: StrokeSeg[] = [];

  for (let i = 0; i < count; i++) {
    const ta = a0 + i * step;
    const tb = ta + step;
    const k = (4 / 3) * Math.tan(step / 4);
    const p0x = cx + r * Math.cos(ta);
    const p0y = cy + r * Math.sin(ta);
    const p3x = cx + r * Math.cos(tb);
    const p3y = cy + r * Math.sin(tb);
    const c1 = pt(p0x - k * r * Math.sin(ta), p0y + k * r * Math.cos(ta));
    const c2 = pt(p3x + k * r * Math.sin(tb), p3y - k * r * Math.cos(tb));
    segs.push({ kind: "cubic", c1, c2, to: pt(p3x, p3y) });
  }
  return { start, segs, z };
}

/** Full circle as 4 cubic Beziers (Satori-safe; zero `A` commands). */
export function circleChain(cx: number, cy: number, r: number, z = 0): StrokeChain {
  const k = 0.55228475 * r;
  return {
    start: pt(cx, cy - r),
    segs: [
      { kind: "cubic", c1: pt(cx + k, cy - r), c2: pt(cx + r, cy - k), to: pt(cx + r, cy) },
      { kind: "cubic", c1: pt(cx + r, cy + k), c2: pt(cx + k, cy + r), to: pt(cx, cy + r) },
      { kind: "cubic", c1: pt(cx - k, cy + r), c2: pt(cx - r, cy + k), to: pt(cx - r, cy) },
      { kind: "cubic", c1: pt(cx - r, cy - k), c2: pt(cx - k, cy - r), to: pt(cx, cy - r) },
    ],
    closed: true,
    z,
  };
}

/** Serialize a StrokeChain to a Satori-safe SVG path string. */
export function chainToSvgPath(chain: StrokeChain): string {
  const parts: string[] = [`M ${r2(chain.start.x)} ${r2(chain.start.y)}`];
  for (const s of chain.segs) {
    if (s.kind === "line") {
      parts.push(`L ${r2(s.to.x)} ${r2(s.to.y)}`);
    } else {
      parts.push(
        `C ${r2(s.c1.x)} ${r2(s.c1.y)} ${r2(s.c2.x)} ${r2(s.c2.y)} ${r2(s.to.x)} ${r2(s.to.y)}`,
      );
    }
  }
  if (chain.closed) parts.push("Z");
  return parts.join(" ");
}

/**
 * Scale and recenter a 100×100 StrokeChain into an arbitrary target coordinate
 * box without SVG `<g transform>`, keeping Satori/resvg output flat and safe.
 */
export function scaleChain(
  chain: StrokeChain,
  scale: number,
  targetCenter = ICON_C,
): StrokeChain {
  const map = (p: Pt): Pt => ({
    x: targetCenter + (p.x - ICON_C) * scale,
    y: targetCenter + (p.y - ICON_C) * scale,
  });
  return {
    start: map(chain.start),
    segs: chain.segs.map((s) =>
      s.kind === "line"
        ? { kind: "line" as const, to: map(s.to) }
        : { kind: "cubic" as const, c1: map(s.c1), c2: map(s.c2), to: map(s.to) },
    ),
    closed: chain.closed,
    z: chain.z,
  };
}

function evalCubic(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

/** Sample a StrokeChain into dense 2D polylines for 3D extrusion. */
export function sampleChain(chain: StrokeChain, curveSteps = 14): { points: Pt[]; closed: boolean; z: number } {
  const points: Pt[] = [chain.start];
  let curr = chain.start;
  for (const seg of chain.segs) {
    if (seg.kind === "line") {
      // Subdivide straight lines slightly so CatmullRom / tube stays crisp
      const dx = seg.to.x - curr.x;
      const dy = seg.to.y - curr.y;
      const len = Math.hypot(dx, dy);
      const sub = Math.max(2, Math.ceil(len / 12));
      for (let i = 1; i <= sub; i++) {
        const t = i / sub;
        points.push({ x: curr.x + dx * t, y: curr.y + dy * t });
      }
      curr = seg.to;
    } else {
      for (let i = 1; i <= curveSteps; i++) {
        points.push(evalCubic(curr, seg.c1, seg.c2, seg.to, i / curveSteps));
      }
      curr = seg.to;
    }
  }
  return { points, closed: !!chain.closed, z: chain.z ?? 0 };
}

// ─── 1. THE TWELVE TRADITIONAL ZODIAC SIGILS ────────────────────────────────

export const ZODIAC_SIGILS: Record<string, StrokeChain[]> = {
  // Aries (♈) — symmetrical ram's horns springing cleanly from a unified stem
  aries: [
    {
      start: pt(50, 86),
      segs: [
        { kind: "line", to: pt(50, 44) },
        { kind: "cubic", c1: pt(50, 20), c2: pt(28, 12), to: pt(18, 25) },
        { kind: "cubic", c1: pt(12, 33), c2: pt(16, 44), to: pt(25, 44) },
      ],
    },
    {
      start: pt(50, 44),
      segs: [
        { kind: "cubic", c1: pt(50, 20), c2: pt(72, 12), to: pt(82, 25) },
        { kind: "cubic", c1: pt(88, 33), c2: pt(84, 44), to: pt(75, 44) },
      ],
    },
  ],

  // Taurus (♉) — lunar crescent resting tangentially atop the solar disc
  taurus: [
    circleChain(50, 62, 21),
    {
      start: pt(19, 18),
      segs: [
        { kind: "cubic", c1: pt(26, 19), c2: pt(26, 41), to: pt(50, 41) },
        { kind: "cubic", c1: pt(74, 41), c2: pt(74, 19), to: pt(81, 18) },
      ],
      z: 0.15,
    },
  ],

  // Gemini (♊) — twin pillars clasped by concave, flared horizontal serifs
  gemini: [
    lineChain(36, 23, 36, 77),
    lineChain(64, 23, 64, 77),
    {
      start: pt(20, 18),
      segs: [{ kind: "cubic", c1: pt(34, 25.5), c2: pt(66, 25.5), to: pt(80, 18) }],
      z: 0.15,
    },
    {
      start: pt(20, 82),
      segs: [{ kind: "cubic", c1: pt(34, 74.5), c2: pt(66, 74.5), to: pt(80, 82) }],
      z: 0.15,
    },
  ],

  // Cancer (♋) — interlocking claws (upper-left orb sweeping right, lower-right orb sweeping left)
  cancer: [
    circleChain(32, 39, 11.5, 0.25),
    {
      start: pt(32, 27.5),
      segs: [{ kind: "cubic", c1: pt(52, 22), c2: pt(73, 28), to: pt(82, 46) }],
      z: 0.25,
    },
    circleChain(68, 61, 11.5, -0.25),
    {
      start: pt(68, 72.5),
      segs: [{ kind: "cubic", c1: pt(48, 78), c2: pt(27, 72), to: pt(18, 54) }],
      z: -0.25,
    },
  ],

  // Leo (♌) — circular head rising tangentially into a soaring mane arch and curled tail
  leo: [
    circleChain(28, 63, 11.5),
    {
      start: pt(39.5, 63),
      segs: [
        { kind: "cubic", c1: pt(39.5, 36), c2: pt(40, 18), to: pt(56, 18) },
        { kind: "cubic", c1: pt(72, 18), c2: pt(76, 36), to: pt(68, 56) },
        { kind: "cubic", c1: pt(62, 71), c2: pt(66, 82), to: pt(77, 80) },
        { kind: "cubic", c1: pt(83, 79), c2: pt(86, 73), to: pt(84, 67) },
      ],
      z: 0.15,
    },
  ],

  // Virgo (♍) — cursive M whose third stem carries the crossed maiden/sheaf loop
  virgo: [
    {
      start: pt(16, 27),
      segs: [
        { kind: "cubic", c1: pt(19, 24), c2: pt(23, 24), to: pt(23, 30) },
        { kind: "line", to: pt(23, 72) },
      ],
    },
    {
      start: pt(23, 34),
      segs: [
        { kind: "cubic", c1: pt(23, 20), c2: pt(41, 20), to: pt(41, 34) },
        { kind: "line", to: pt(41, 72) },
      ],
    },
    {
      start: pt(41, 34),
      segs: [
        { kind: "cubic", c1: pt(41, 20), c2: pt(59, 20), to: pt(59, 34) },
        { kind: "line", to: pt(59, 62) },
        { kind: "cubic", c1: pt(59, 71), c2: pt(62, 78), to: pt(68, 83) },
      ],
    },
    {
      start: pt(59, 44),
      segs: [
        { kind: "cubic", c1: pt(66, 28), c2: pt(84, 30), to: pt(82, 48) },
        { kind: "cubic", c1: pt(80, 64), c2: pt(65, 72), to: pt(46, 84) },
      ],
      z: 0.35,
    },
  ],

  // Libra (♎) — setting-sun Ω dome (>180°) poised above the level horizon bar
  libra: [
    lineChain(16, 74, 84, 74),
    lineChain(16, 58, 35, 58),
    arcChain(50, 44, 20.5, 137, 403, 0.15),
    lineChain(65, 58, 84, 58),
  ],

  // Scorpio (♏) — cursive M matching Virgo's cadence, third leg sweeping up-right into a barb
  scorpio: [
    {
      start: pt(14, 27),
      segs: [
        { kind: "cubic", c1: pt(17, 24), c2: pt(21, 24), to: pt(21, 30) },
        { kind: "line", to: pt(21, 70) },
      ],
    },
    {
      start: pt(21, 34),
      segs: [
        { kind: "cubic", c1: pt(21, 20), c2: pt(39, 20), to: pt(39, 34) },
        { kind: "line", to: pt(39, 70) },
      ],
    },
    {
      start: pt(39, 34),
      segs: [
        { kind: "cubic", c1: pt(39, 20), c2: pt(57, 20), to: pt(57, 34) },
        { kind: "line", to: pt(57, 58) },
        { kind: "cubic", c1: pt(57, 76), c2: pt(72, 79), to: pt(83, 64) },
      ],
    },
    polyChain([[72, 65], [83, 64], [84, 75]], false, 0.2),
  ],

  // Sagittarius (♐) — the archer's arrow and perpendicular bow crossbar
  sagittarius: [
    lineChain(20, 80, 80, 20),
    polyChain([[56, 20], [80, 20], [80, 44]], false, 0.15),
    lineChain(25, 49, 51, 75, 0.25),
  ],

  // Capricorn (♑) — angular V-horned goat's head flowing into a crossed sea-goat fishtail loop
  capricorn: [
    {
      start: pt(15, 29),
      segs: [
        { kind: "cubic", c1: pt(18, 25), c2: pt(21, 24), to: pt(22, 24) },
        { kind: "line", to: pt(34, 58) },
        { kind: "line", to: pt(49, 26) },
        { kind: "cubic", c1: pt(54, 40), c2: pt(56, 56), to: pt(59, 68) },
      ],
    },
    {
      start: pt(59, 68),
      segs: [
        { kind: "cubic", c1: pt(62, 82), c2: pt(82, 80), to: pt(83, 64) },
        { kind: "cubic", c1: pt(84, 50), c2: pt(68, 46), to: pt(61, 58) },
        { kind: "cubic", c1: pt(55, 68), c2: pt(46, 78), to: pt(35, 82) },
      ],
      z: 0.35,
    },
  ],

  // Aquarius (♒) — twin parallel triple-crest water currents
  aquarius: [
    polyChain([[15, 43], [26.7, 31], [38.3, 43], [50, 31], [61.7, 43], [73.3, 31], [85, 43]], false, 0.15),
    polyChain([[15, 69], [26.7, 57], [38.3, 69], [50, 57], [61.7, 69], [73.3, 57], [85, 69]], false, -0.15),
  ],

  // Pisces (♓) — two back-to-back crescents `)—(` bound at the waist by the cord
  pisces: [
    arcChain(-2, 50, 40, -52, 52),
    arcChain(102, 50, 40, 128, 232),
    lineChain(18, 50, 82, 50, 0.25),
  ],
};

// ─── 2. THE FOUR ALCHEMICAL ELEMENT TRIANGLES ───────────────────────────────

export const ELEMENT_SIGILS: Record<ZodiacElement, StrokeChain[]> = {
  // Fire (△) — upward equilateral triangle
  fire: [polyChain([[50, 16], [81, 72], [19, 72]], true)],
  // Water (▽) — downward equilateral triangle
  water: [polyChain([[50, 84], [19, 28], [81, 28]], true)],
  // Air (🜁) — upward triangle barred across the upper third
  air: [
    polyChain([[50, 16], [81, 72], [19, 72]], true),
    lineChain(27, 39, 73, 39),
  ],
  // Earth (🜃) — downward triangle barred across the lower third
  earth: [
    polyChain([[50, 84], [19, 28], [81, 28]], true),
    lineChain(27, 61, 73, 61),
  ],
};

// ─── 3. THE TEN TRADITIONAL PLANETARY RULER GLYPHS ──────────────────────────

export const PLANET_SIGILS: Record<PlanetId, StrokeChain[]> = {
  // Sun (☉) — circle of spirit with central point
  sun: [
    circleChain(50, 50, 30),
    circleChain(50, 50, 4),
  ],
  // Moon (☽) — classical crescent of soul
  moon: [
    arcChain(48, 50, 30, -108, 108),
    {
      start: pt(38.7, 21.5),
      segs: [{ kind: "cubic", c1: pt(57, 30), c2: pt(57, 70), to: pt(38.7, 78.5) }],
    },
  ],
  // Mercury (☿) — crescent horns over solar disc over cross of matter
  mercury: [
    circleChain(50, 50, 16),
    {
      start: pt(33, 18),
      segs: [{ kind: "cubic", c1: pt(37, 34), c2: pt(63, 34), to: pt(67, 18) }],
    },
    lineChain(50, 66, 50, 88),
    lineChain(37, 77, 63, 77),
  ],
  // Venus (♀) — solar disc over cross of matter
  venus: [
    circleChain(50, 38, 20),
    lineChain(50, 58, 50, 86),
    lineChain(36, 73, 64, 73),
  ],
  // Mars (♂) — shield circle with northeast spear
  mars: [
    circleChain(41, 59, 21),
    lineChain(55.8, 44.2, 79, 21),
    polyChain([[61, 21], [79, 21], [79, 39]]),
  ],
  // Jupiter (♃) — crescent of soul rising above the cross of matter
  jupiter: [
    {
      start: pt(24, 30),
      segs: [
        { kind: "cubic", c1: pt(30, 17), c2: pt(50, 18), to: pt(49, 34) },
        { kind: "cubic", c1: pt(48, 48), c2: pt(34, 57), to: pt(22, 60) },
        { kind: "line", to: pt(78, 60) },
      ],
    },
    lineChain(62, 22, 62, 84),
  ],
  // Saturn (♄) — cross of matter surmounting the sickle of time
  saturn: [
    lineChain(34, 16, 34, 68),
    lineChain(21, 28, 47, 28),
    {
      start: pt(34, 46),
      segs: [
        { kind: "cubic", c1: pt(42, 34), c2: pt(66, 36), to: pt(64, 54) },
        { kind: "cubic", c1: pt(62, 68), c2: pt(52, 74), to: pt(58, 82) },
        { kind: "cubic", c1: pt(62, 86), c2: pt(71, 85), to: pt(75, 79) },
      ],
    },
  ],
  // Uranus (♅) — Herschel's classical astrological H-glyph over solar orb
  uranus: [
    lineChain(26, 20, 26, 60),
    lineChain(74, 20, 74, 60),
    lineChain(26, 40, 74, 40),
    lineChain(50, 20, 50, 62),
    circleChain(50, 74, 12),
  ],
  // Neptune (♆) — trident crescent piercing the cross of matter
  neptune: [
    lineChain(50, 16, 50, 86),
    {
      start: pt(24, 24),
      segs: [
        { kind: "cubic", c1: pt(24, 54), c2: pt(36, 60), to: pt(50, 60) },
        { kind: "cubic", c1: pt(64, 60), c2: pt(76, 54), to: pt(76, 24) },
      ],
    },
    lineChain(35, 74, 65, 74),
  ],
  // Pluto (⯓) — traditional archetypal glyph: orb of spirit poised in crescent cup over cross
  pluto: [
    circleChain(50, 28, 11),
    arcChain(50, 34, 24, 20, 160),
    lineChain(50, 58, 50, 86),
    lineChain(36, 73, 64, 73),
  ],
};

export interface SignRulership {
  traditional: PlanetId;
  modern?: PlanetId;
}

export const SIGN_RULERS: Record<string, SignRulership> = {
  aries: { traditional: "mars" },
  taurus: { traditional: "venus" },
  gemini: { traditional: "mercury" },
  cancer: { traditional: "moon" },
  leo: { traditional: "sun" },
  virgo: { traditional: "mercury" },
  libra: { traditional: "venus" },
  scorpio: { traditional: "mars", modern: "pluto" },
  sagittarius: { traditional: "jupiter" },
  capricorn: { traditional: "saturn" },
  aquarius: { traditional: "saturn", modern: "uranus" },
  pisces: { traditional: "jupiter", modern: "neptune" },
};

export const PLANET_NAMES: Record<PlanetId, string> = {
  sun: "The Sun",
  moon: "The Moon",
  mercury: "Mercury",
  venus: "Venus",
  mars: "Mars",
  jupiter: "Jupiter",
  saturn: "Saturn",
  uranus: "Uranus",
  neptune: "Neptune",
  pluto: "Pluto",
};

// ─── 4. MODALITIES (CROSSES) & OPPOSITION ASPECT (☍) ────────────────────────

export const MODALITY_SIGILS: Record<ZodiacModality, StrokeChain[]> = {
  // Cardinal — initiating cross / cardinal axes radiating from center
  cardinal: [
    lineChain(50, 16, 50, 84),
    lineChain(16, 50, 84, 50),
    polyChain([[50, 36], [64, 50], [50, 64], [36, 50]], true),
  ],
  // Fixed — grounded, sustaining square
  fixed: [
    polyChain([[22, 22], [78, 22], [78, 78], [22, 78]], true),
    circleChain(50, 50, 7),
  ],
  // Mutable — adapting cross / saltire in motion
  mutable: [
    lineChain(22, 22, 78, 78),
    lineChain(78, 22, 22, 78),
    arcChain(50, 50, 28, -35, 35),
    arcChain(50, 50, 28, 145, 215),
  ],
};

// Traditional 180° Opposition aspect glyph (☍)
export const OPPOSITION_SIGIL: StrokeChain[] = [
  circleChain(26, 74, 13),
  circleChain(74, 26, 13),
  lineChain(35.2, 64.8, 64.8, 35.2),
];

// ─── 5. PUBLIC ACCESSORS ────────────────────────────────────────────────────

const sigilPathCache = new Map<string, string[]>();

export function sigilPaths(slug: string): string[] | undefined {
  const cached = sigilPathCache.get(slug);
  if (cached) return cached;
  const chains = ZODIAC_SIGILS[slug];
  if (!chains) return undefined;
  const paths = chains.map(chainToSvgPath);
  sigilPathCache.set(slug, paths);
  return paths;
}

export function sigilPolylines(slug: string, curveSteps = 14) {
  const chains = ZODIAC_SIGILS[slug];
  if (!chains) return undefined;
  return chains.map((c) => sampleChain(c, curveSteps));
}

export function elementPaths(element: ZodiacElement): string[] {
  return ELEMENT_SIGILS[element].map(chainToSvgPath);
}

export function elementPolylines(element: ZodiacElement) {
  return ELEMENT_SIGILS[element].map((c) => sampleChain(c, 8));
}

export function planetPaths(planet: PlanetId): string[] {
  return PLANET_SIGILS[planet].map(chainToSvgPath);
}

export function modalityPaths(modality: ZodiacModality): string[] {
  return MODALITY_SIGILS[modality].map(chainToSvgPath);
}

export function oppositionPaths(): string[] {
  return OPPOSITION_SIGIL.map(chainToSvgPath);
}

export function rulersForSign(slug: string): SignRulership | undefined {
  return SIGN_RULERS[slug];
}

/**
 * Natural Horoscopic Wheel angle for sign order 1..12:
 * 0° Aries begins at 9 o'clock (180° in SVG) and proceeds counter-clockwise
 * (decreasing angle in SVG screen coords). Each sign spans 30°.
 */
export function signEclipticSpanDeg(order: number): { startDeg: number; endDeg: number; midDeg: number } {
  // Sign 1 (Aries): 180° -> 150° (lower-left / 9-to-8 o'clock)
  // Sign 4 (Cancer): 90° -> 60° (bottom / 6-to-5 o'clock)
  // Sign 7 (Libra): 0° -> -30° (3-to-2 o'clock)
  // Sign 10 (Capricorn): -90° -> -120° (12-to-11 o'clock)
  const startDeg = 180 - (order - 1) * 30;
  const endDeg = startDeg - 30;
  return { startDeg, endDeg, midDeg: startDeg - 15 };
}

/** Satori-safe SVG path for a sign's 30° ecliptic arc on a circle of radius `r`. */
export function signEclipticArcPath(order: number, r: number, cx = ICON_C, cy = ICON_C): string {
  const { startDeg, endDeg } = signEclipticSpanDeg(order);
  return chainToSvgPath(arcChain(cx, cy, r, startDeg, endDeg));
}
