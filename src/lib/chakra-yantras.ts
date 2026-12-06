/**
 * Chakra yantras — the shared primitive for the chakra dialect.
 *
 * Each center is drawn the way the Ṣaṭ-cakra-nirūpaṇa describes it: a lotus
 * of N petals around a circle, with the element's yantra figure inside
 * (earth's square, water's crescent, fire's downward triangle, air's
 * hexagram, ether's circle, ajna's lingam-in-triangle, the crown's void).
 *
 * This file is the single geometric source for the 2D glyph (`ChakraYantra`),
 * the 3D totem (`ChakraTotemCanvas`) and the Satori OG renderer, so the mark
 * is one vocabulary across every surface (DESIGN.md §9b/§9c). All paths are
 * cubic-bezier / straight-segment only — no arc commands — per the OG rule.
 *
 * Coordinates live in a 100×100 box centered at (50, 50). The petal counts
 * are literal for every center except the crown: a thousand petals cannot
 * read at 22px, so sahasrara draws two offset rings of twenty — a dense
 * corolla that reads as "uncountable", not as a different number.
 */

import type { YantraFigure } from "@/types/chakras";

export interface Pt {
  x: number;
  y: number;
}

export interface PetalRing {
  count: number;
  /** inner (base) and outer (tip) radius */
  r0: number;
  r1: number;
  /** rotation offset in degrees; 0 puts the first petal at 12 o'clock */
  rotation: number;
  /** half-width of each petal at its base, as a fraction of the slot */
  width: number;
  /** z-layer for the 3D extrusion, 0 (back) .. 1 (front) */
  depth: number;
}

export interface YantraSpec {
  petals: PetalRing[];
  /** radius of the lotus pericarp circle */
  hub: number;
  figure: YantraFigure;
}

export const C = 50;

const SPECS: Record<string, YantraSpec> = {
  muladhara: { petals: [{ count: 4, r0: 30, r1: 47, rotation: 45, width: 0.82, depth: 0.2 }], hub: 30, figure: "square" },
  svadhisthana: { petals: [{ count: 6, r0: 30, r1: 47, rotation: 0, width: 0.86, depth: 0.2 }], hub: 30, figure: "crescent" },
  manipura: { petals: [{ count: 10, r0: 30, r1: 46, rotation: 0, width: 0.9, depth: 0.2 }], hub: 30, figure: "triangle-down" },
  anahata: { petals: [{ count: 12, r0: 30, r1: 46, rotation: 15, width: 0.9, depth: 0.2 }], hub: 30, figure: "hexagram" },
  vishuddha: { petals: [{ count: 16, r0: 30, r1: 45, rotation: 0, width: 0.92, depth: 0.2 }], hub: 30, figure: "circle" },
  ajna: { petals: [{ count: 2, r0: 22, r1: 48, rotation: 90, width: 0.34, depth: 0.2 }], hub: 22, figure: "lingam" },
  sahasrara: {
    petals: [
      { count: 20, r0: 30, r1: 47, rotation: 0, width: 0.95, depth: 0.1 },
      { count: 20, r0: 24, r1: 40, rotation: 9, width: 0.95, depth: 0.35 },
    ],
    hub: 24,
    figure: "void",
  },
};

export function yantraFor(slug: string): YantraSpec | undefined {
  return SPECS[slug];
}

function polar(angleRad: number, r: number): Pt {
  return { x: C + r * Math.cos(angleRad), y: C + r * Math.sin(angleRad) };
}

const f = (n: number) => Math.round(n * 100) / 100;

/** The four cubic segments of one petal: base-left → tip → base-right. */
function petalCurves(ring: PetalRing, i: number): { a: Pt; c1: Pt; c2: Pt; tip: Pt; c3: Pt; c4: Pt; b: Pt } {
  const slot = (Math.PI * 2) / ring.count;
  const theta = -Math.PI / 2 + (ring.rotation * Math.PI) / 180 + i * slot;
  // Two-petal lotus (ajna) uses an absolute half-width, not a slot fraction.
  const w = ring.count <= 2 ? ring.width : (slot / 2) * ring.width;
  const span = ring.r1 - ring.r0;
  return {
    a: polar(theta - w, ring.r0),
    c1: polar(theta - w * 1.12, ring.r0 + span * 0.55),
    c2: polar(theta - w * 0.28, ring.r1 - span * 0.08),
    tip: polar(theta, ring.r1),
    c3: polar(theta + w * 0.28, ring.r1 - span * 0.08),
    c4: polar(theta + w * 1.12, ring.r0 + span * 0.55),
    b: polar(theta + w, ring.r0),
  };
}

export function petalPath(ring: PetalRing, i: number): string {
  const p = petalCurves(ring, i);
  return `M ${f(p.a.x)} ${f(p.a.y)} C ${f(p.c1.x)} ${f(p.c1.y)} ${f(p.c2.x)} ${f(p.c2.y)} ${f(p.tip.x)} ${f(p.tip.y)} C ${f(p.c3.x)} ${f(p.c3.y)} ${f(p.c4.x)} ${f(p.c4.y)} ${f(p.b.x)} ${f(p.b.y)}`;
}

function cubic(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const u = 1 - t;
  return {
    x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
    y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
  };
}

/** The same petal sampled to a polyline — what the 3D totem extrudes. */
export function petalOutline(ring: PetalRing, i: number, steps = 10): Pt[] {
  const p = petalCurves(ring, i);
  const pts: Pt[] = [];
  for (let s = 0; s <= steps; s++) pts.push(cubic(p.a, p.c1, p.c2, p.tip, s / steps));
  for (let s = 1; s <= steps; s++) pts.push(cubic(p.tip, p.c3, p.c4, p.b, s / steps));
  return pts;
}

/** A circle as four cubic segments (Satori-safe; no arc commands). */
export function circlePath(r: number, cx = C, cy = C): string {
  const k = 0.5523 * r;
  return [
    `M ${f(cx)} ${f(cy - r)}`,
    `C ${f(cx + k)} ${f(cy - r)} ${f(cx + r)} ${f(cy - k)} ${f(cx + r)} ${f(cy)}`,
    `C ${f(cx + r)} ${f(cy + k)} ${f(cx + k)} ${f(cy + r)} ${f(cx)} ${f(cy + r)}`,
    `C ${f(cx - k)} ${f(cy + r)} ${f(cx - r)} ${f(cy + k)} ${f(cx - r)} ${f(cy)}`,
    `C ${f(cx - r)} ${f(cy - k)} ${f(cx - k)} ${f(cy - r)} ${f(cx)} ${f(cy - r)} Z`,
  ].join(" ");
}

export function circleOutline(r: number, steps = 48): Pt[] {
  return Array.from({ length: steps + 1 }, (_, s) => polar((s / steps) * Math.PI * 2, r));
}

function poly(pts: Pt[]): string {
  return pts.map((p, i) => `${i === 0 ? "M" : "L"} ${f(p.x)} ${f(p.y)}`).join(" ") + " Z";
}

function triangle(r: number, down: boolean, cy = C): Pt[] {
  const base = down ? Math.PI / 2 : -Math.PI / 2;
  return [0, 1, 2].map((k) => {
    const a = base + (k * Math.PI * 2) / 3;
    return { x: C + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
}

/**
 * The inner yantra as closed polylines. Used directly by the 3D totem and,
 * via `figurePaths`, by both SVG renderers. Curved figures (crescent,
 * circle, lingam oval) are sampled; the SVG renderers draw them from the
 * same sample so 2D and 3D cannot drift.
 */
export function figureOutlines(figure: YantraFigure, hub: number): Pt[][] {
  switch (figure) {
    case "square": {
      const h = hub * 0.68;
      return [[
        { x: C - h, y: C - h },
        { x: C + h, y: C - h },
        { x: C + h, y: C + h },
        { x: C - h, y: C + h },
      ]];
    }
    case "crescent": {
      // Outer arc (lower) and inner arc (offset upward) — a moon lying on its back.
      const R = hub * 0.62;
      const outer: Pt[] = [];
      const inner: Pt[] = [];
      const steps = 18;
      for (let s = 0; s <= steps; s++) {
        const a = Math.PI * 0.08 + (s / steps) * Math.PI * 0.84;
        outer.push({ x: C + R * Math.cos(a), y: C + R * Math.sin(a) - R * 0.15 });
      }
      for (let s = steps; s >= 0; s--) {
        const a = Math.PI * 0.08 + (s / steps) * Math.PI * 0.84;
        inner.push({ x: C + R * 0.78 * Math.cos(a), y: C + R * 0.5 * Math.sin(a) - R * 0.15 });
      }
      return [[...outer, ...inner]];
    }
    case "triangle-down":
      return [triangle(hub * 0.78, true)];
    case "hexagram":
      return [triangle(hub * 0.8, true), triangle(hub * 0.8, false)];
    case "circle":
      return [circleOutline(hub * 0.55, 40)];
    case "lingam": {
      const tri = triangle(hub * 0.72, true);
      const oval: Pt[] = [];
      const steps = 28;
      for (let s = 0; s < steps; s++) {
        const a = (s / steps) * Math.PI * 2;
        oval.push({ x: C + hub * 0.16 * Math.cos(a), y: C + 1 + hub * 0.28 * Math.sin(a) });
      }
      return [tri, oval];
    }
    case "void":
      return [circleOutline(hub * 0.42, 40)];
  }
}

export function figurePaths(figure: YantraFigure, hub: number): string[] {
  return figureOutlines(figure, hub).map(poly);
}

/** Every 2D path of a center, grouped by role, in draw order. */
export function yantraPaths(slug: string): { petals: string[]; hub: string; figure: string[] } | null {
  const spec = SPECS[slug];
  if (!spec) return null;
  const petals: string[] = [];
  for (const ring of spec.petals) {
    for (let i = 0; i < ring.count; i++) petals.push(petalPath(ring, i));
  }
  return { petals, hub: circlePath(spec.hub), figure: figurePaths(spec.figure, spec.hub) };
}
