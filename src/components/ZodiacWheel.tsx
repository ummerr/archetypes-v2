"use client";

/**
 * The Zodiac Wheel — a traditional Western horoscopic astrolabe (Natural Wheel).
 *
 * 0° Aries sits at 9 o'clock (East / Ascendant) and the twelve signs proceed
 * counter-clockwise around the ecliptic (Cancer at 6 / IC, Libra at 3 /
 * Descendant, Capricorn at 12 / MC). Stationary 360° graduations mark every
 * 30° sign cusp and 10° traditional decan; an inner planetary ring places each
 * sign's traditional ruler beneath its sigil.
 *
 * Inside the aspect chamber, readers can inspect the four element triplicities
 * (120° trigons), the three modality quadruplicities (90° squares), or the six
 * polarity axes (180° oppositions). Hovering any sign also traces its 180°
 * opposition chord across the wheel — astrology's shadow grammar.
 */

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ALL_ASTROLOGY, ZODIAC_ELEMENTS } from "@/data/astrology/archetypes";
import { useTheme } from "@/components/ThemeProvider";
import ZodiacGlyph from "@/components/ZodiacGlyph";
import {
  ElementGlyph,
  OppositionGlyph,
  PlanetGlyph,
  SignRulerGlyphs,
} from "@/components/AstrologySymbols";
import { rulersForSign, signEclipticSpanDeg } from "@/lib/zodiac-iconography";
import type { ZodiacModality } from "@/types/astrology";

const CX = 220;
const CY = 220;
const R_STAR_RIM = 213;
const R_DEG_OUT = 203;
const R_OUTER = 194;
const R_GLYPH = 171;
const R_SIGN_IN = 148;
const R_PLANET = 136;
const R_PLANET_IN = 124;
const R_ASPECT = 120;
const R_HUB = 92;

type AspectMode = "elements" | "modalities" | "oppositions";

const MODALITIES: { id: ZodiacModality; label: string; color: string }[] = [
  { id: "cardinal", label: "Cardinal", color: "#C96A52" },
  { id: "fixed", label: "Fixed", color: "#B89A52" },
  { id: "mutable", label: "Mutable", color: "#6889A8" },
];

const CARDINAL_ANGLES: { deg: number; label: string }[] = [
  { deg: 180, label: "ASC" },
  { deg: 90,  label: "IC"  },
  { deg: 0,   label: "DSC" },
  { deg: -90, label: "MC"  },
];

const signsByOrder = [...ALL_ASTROLOGY].sort((a, b) => a.order - b.order);
const elementColor = Object.fromEntries(ZODIAC_ELEMENTS.map((e) => [e.id, e.color]));

function polar(angleDeg: number, r: number): [number, number] {
  const a = (angleDeg * Math.PI) / 180;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
}

/**
 * Counter-clockwise annular sector for sign `order` (1..12) from `rInner` to `rOuter`.
 * Decreasing angle in SVG screen coords = sweep-flag 0 on outer, 1 on inner.
 */
function sectorPath(order: number, rOuter: number, rInner: number): string {
  const { startDeg, endDeg } = signEclipticSpanDeg(order);
  const [ox0, oy0] = polar(startDeg, rOuter);
  const [ox1, oy1] = polar(endDeg, rOuter);
  const [ix1, iy1] = polar(endDeg, rInner);
  const [ix0, iy0] = polar(startDeg, rInner);
  return `M ${ox0} ${oy0} A ${rOuter} ${rOuter} 0 0 0 ${ox1} ${oy1} L ${ix1} ${iy1} A ${rInner} ${rInner} 0 0 1 ${ix0} ${iy0} Z`;
}

export default function ZodiacWheel({ size = 460 }: { size?: number }) {
  const router = useRouter();
  const { theme } = useTheme();
  const light = theme === "light";
  const reduced = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState<number | null>(null);
  const [mode, setMode] = useState<AspectMode>("elements");

  const active = hovered != null ? signsByOrder[hovered] : null;
  const activeOppositeIdx = hovered != null ? (hovered + 6) % 12 : null;

  // Stationary 360° degree ticks: every 5° (30° cusps, 10° decans, 5° minor)
  const degreeTicks = useMemo(
    () => Array.from({ length: 72 }, (_, k) => k * 5),
    [],
  );

  // Subtle celestial star dots on the slow outer halo
  const rimStars = useMemo(
    () => Array.from({ length: 36 }, (_, k) => k * 10 + 5),
    [],
  );

  const inkMuted = light ? "#6E6A60" : "#8A8D9A";
  const inkPrimary = light ? "#1A1916" : "#EDEDEC";
  const ringStroke = light ? "rgba(60, 56, 48, 0.18)" : "rgba(180, 192, 220, 0.16)";

  return (
    <div className="w-full flex flex-col items-center">
      <div className="w-full flex justify-center" style={{ maxWidth: size }}>
        <svg
          viewBox="0 0 440 440"
          className="w-full h-auto overflow-visible"
          role="group"
          aria-label="The traditional zodiac wheel — twelve signs arranged counter-clockwise from Aries at the eastern ascendant"
        >
          {/* Faint slowly drifting outer celestial star halo */}
          <motion.g
            animate={reduced ? undefined : { rotate: -360 }}
            transition={{ duration: 300, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: `${CX}px ${CY}px` }}
          >
            <circle
              cx={CX}
              cy={CY}
              r={R_STAR_RIM}
              fill="none"
              stroke={`${active?.accentColor ?? "#7C8CB0"}${light ? "1E" : "16"}`}
              strokeWidth={0.75}
              strokeDasharray="2 6"
            />
            {rimStars.map((deg, k) => {
              const [x, y] = polar(deg, R_STAR_RIM);
              const bright = k % 3 === 0;
              return (
                <circle
                  key={k}
                  cx={x}
                  cy={y}
                  r={bright ? 1.25 : 0.7}
                  fill={active?.accentColor ?? "#7C8CB0"}
                  opacity={bright ? 0.45 : 0.22}
                />
              );
            })}
          </motion.g>

          {/* Stationary 360° ecliptic graduation scale (30° cusps, 10° decans, 5° minor) */}
          <g>
            <circle cx={CX} cy={CY} r={R_DEG_OUT} fill="none" stroke={ringStroke} strokeWidth={0.8} />
            {degreeTicks.map((deg) => {
              const isCusp = deg % 30 === 0;
              const isDecan = !isCusp && deg % 10 === 0;
              const isCardinal = deg % 90 === 0;
              const r0 = R_OUTER;
              const r1 = isCardinal ? R_DEG_OUT + 4 : isCusp ? R_DEG_OUT : isDecan ? R_OUTER + 6 : R_OUTER + 3;
              const [x0, y0] = polar(deg, r0);
              const [x1, y1] = polar(deg, r1);
              return (
                <line
                  key={deg}
                  x1={x0}
                  y1={y0}
                  x2={x1}
                  y2={y1}
                  stroke={isCardinal ? (active?.accentColor ?? "#C6A355") : "#7C8CB0"}
                  strokeWidth={isCardinal ? 1.2 : isCusp ? 0.9 : 0.65}
                  opacity={isCardinal ? 0.65 : isCusp ? 0.42 : isDecan ? 0.3 : 0.16}
                />
              );
            })}

            {/* Traditional Cardinal Angle markers (ASC / IC / DSC / MC) */}
            {CARDINAL_ANGLES.map(({ deg, label }) => {
              const [tx, ty] = polar(deg, R_DEG_OUT + 11);
              return (
                <text
                  key={label}
                  x={tx}
                  y={ty + 2.5}
                  textAnchor="middle"
                  className="font-mono"
                  fontSize={6.5}
                  letterSpacing={1.2}
                  fill={inkMuted}
                  opacity={0.55}
                >
                  {label}
                </text>
              );
            })}
          </g>

          {/* Aspect chamber geometry — Triplicities (120°), Quadruplicities (90°), or Axes (180°) */}
          <g>
            {mode === "elements" &&
              ZODIAC_ELEMENTS.map((el) => {
                const idxs = signsByOrder
                  .map((s, i) => ({ s, i }))
                  .filter(({ s }) => s.element === el.id)
                  .map(({ i }) => i);
                const pts = idxs.map((i) => polar(signEclipticSpanDeg(signsByOrder[i].order).midDeg, R_ASPECT));
                const isSelected = hovered != null && idxs.includes(hovered);
                const dimmed = hovered != null && !isSelected;
                return (
                  <polygon
                    key={el.id}
                    points={pts.map(([x, y]) => `${x},${y}`).join(" ")}
                    fill="none"
                    stroke={el.color}
                    strokeWidth={isSelected ? 1.35 : 0.9}
                    opacity={dimmed ? 0.1 : isSelected ? 0.78 : light ? 0.42 : 0.34}
                    style={{ transition: "opacity 260ms, stroke-width 260ms" }}
                  />
                );
              })}

            {mode === "modalities" &&
              MODALITIES.map((mod) => {
                const idxs = signsByOrder
                  .map((s, i) => ({ s, i }))
                  .filter(({ s }) => s.modality === mod.id)
                  .map(({ i }) => i);
                const pts = idxs.map((i) => polar(signEclipticSpanDeg(signsByOrder[i].order).midDeg, R_ASPECT));
                const isSelected = hovered != null && idxs.includes(hovered);
                const dimmed = hovered != null && !isSelected;
                return (
                  <polygon
                    key={mod.id}
                    points={pts.map(([x, y]) => `${x},${y}`).join(" ")}
                    fill="none"
                    stroke={mod.color}
                    strokeWidth={isSelected ? 1.35 : 0.9}
                    opacity={dimmed ? 0.1 : isSelected ? 0.78 : light ? 0.4 : 0.32}
                    style={{ transition: "opacity 260ms, stroke-width 260ms" }}
                  />
                );
              })}

            {mode === "oppositions" &&
              [0, 1, 2, 3, 4, 5].map((i) => {
                const opp = i + 6;
                const [x0, y0] = polar(signEclipticSpanDeg(signsByOrder[i].order).midDeg, R_ASPECT);
                const [x1, y1] = polar(signEclipticSpanDeg(signsByOrder[opp].order).midDeg, R_ASPECT);
                const isSelected = hovered === i || hovered === opp;
                const dimmed = hovered != null && !isSelected;
                return (
                  <line
                    key={i}
                    x1={x0}
                    y1={y0}
                    x2={x1}
                    y2={y1}
                    stroke={isSelected ? "#C26A6A" : "#7C8CB0"}
                    strokeWidth={isSelected ? 1.4 : 0.85}
                    strokeDasharray={isSelected ? "4 3" : "2 4"}
                    opacity={dimmed ? 0.1 : isSelected ? 0.82 : 0.32}
                    style={{ transition: "opacity 260ms" }}
                  />
                );
              })}

            {/* Always trace the hovered sign's 180° shadow opposition axis */}
            {hovered != null && activeOppositeIdx != null && mode !== "oppositions" && (() => {
              const [x0, y0] = polar(signEclipticSpanDeg(signsByOrder[hovered].order).midDeg, R_ASPECT);
              const [x1, y1] = polar(signEclipticSpanDeg(signsByOrder[activeOppositeIdx].order).midDeg, R_ASPECT);
              return (
                <line
                  x1={x0}
                  y1={y0}
                  x2={x1}
                  y2={y1}
                  stroke="#C26A6A"
                  strokeWidth={1.15}
                  strokeDasharray="3 4"
                  opacity={0.72}
                />
              );
            })()}
          </g>

          {/* Sign & planetary ruler sectors */}
          {signsByOrder.map((sign, i) => {
            const isHover = hovered === i;
            const isOpposite = activeOppositeIdx === i;
            const c = sign.accentColor;
            const elc = elementColor[sign.element] ?? c;
            const { midDeg } = signEclipticSpanDeg(sign.order);
            const [gx, gy] = polar(midDeg, R_GLYPH);
            const [px, py] = polar(midDeg, R_PLANET);
            const rulers = rulersForSign(sign.slug);

            return (
              <g
                key={sign.slug}
                role="link"
                tabIndex={0}
                aria-label={`${sign.name} — ${sign.element}, ${sign.modality}, ruled by ${sign.rulingPlanet} (${sign.dates})`}
                className="cursor-pointer outline-none"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                onClick={() => router.push(`/astrology/archetype/${sign.slug}`)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    router.push(`/astrology/archetype/${sign.slug}`);
                  }
                }}
              >
                {/* Outer zodiac sign sector */}
                <path
                  d={sectorPath(sign.order, R_OUTER, R_SIGN_IN)}
                  fill={
                    isHover
                      ? `${c}${light ? "28" : "24"}`
                      : isOpposite
                        ? `#C26A6A${light ? "16" : "14"}`
                        : `${elc}${light ? "0E" : "09"}`
                  }
                  stroke={
                    isHover
                      ? c
                      : isOpposite
                        ? "#C26A6A88"
                        : `${elc}${light ? "3C" : "2E"}`
                  }
                  strokeWidth={isHover ? 1.45 : isOpposite ? 1.15 : 0.85}
                  style={{ transition: "fill 220ms, stroke 220ms" }}
                />

                {/* Inner planetary rulership sector */}
                <path
                  d={sectorPath(sign.order, R_SIGN_IN, R_PLANET_IN)}
                  fill={isHover ? `${c}${light ? "16" : "14"}` : light ? "#00000003" : "#FFFFFF02"}
                  stroke={`${elc}${light ? "28" : "1E"}`}
                  strokeWidth={0.7}
                  style={{ transition: "fill 220ms" }}
                />

                {/* Traditional zodiac sigil */}
                <g
                  transform={`translate(${gx - 12} ${gy - 12})`}
                  style={{
                    transition: "opacity 220ms",
                    filter: isHover && !light ? `drop-shadow(0 0 6px ${c}95)` : "none",
                  }}
                >
                  <ZodiacGlyph
                    slug={sign.slug}
                    color={
                      isHover
                        ? c
                        : isOpposite
                          ? "#C26A6A"
                          : light
                            ? "#32302B"
                            : "#CECED8"
                    }
                    size={24}
                    strokeWidth={isHover ? 1.75 : 1.45}
                  />
                </g>

                {/* Traditional ruling planet glyph */}
                {rulers && (
                  <g transform={`translate(${px - 6.5} ${py - 6.5})`} opacity={isHover ? 0.95 : 0.45}>
                    <PlanetGlyph
                      planet={rulers.traditional}
                      color={isHover ? c : light ? "#4A463E" : "#B6B9C8"}
                      size={13}
                      strokeWidth={1.65}
                    />
                  </g>
                )}
              </g>
            );
          })}

          {/* Central Mirror Hub */}
          <circle
            cx={CX}
            cy={CY}
            r={R_HUB}
            fill={light ? "#FBF9F4E8" : "#08080EE8"}
            stroke={`${active?.accentColor ?? "#7C8CB0"}${light ? "36" : "2C"}`}
            strokeWidth={1}
          />
          <circle
            cx={CX}
            cy={CY}
            r={R_HUB - 5}
            fill="none"
            stroke={`${active?.accentColor ?? "#7C8CB0"}${light ? "18" : "14"}`}
            strokeWidth={0.7}
            strokeDasharray="2 4"
          />

          {active ? (
            <foreignObject
              x={CX - 82}
              y={CY - 82}
              width={164}
              height={164}
              style={{ pointerEvents: "none" }}
            >
              <div className="w-full h-full flex flex-col items-center justify-center text-center px-2 select-none">
                <div
                  className="mb-1"
                  style={{
                    filter: light ? "none" : `drop-shadow(0 0 10px ${active.accentColor}80)`,
                  }}
                >
                  <ZodiacGlyph
                    slug={active.slug}
                    color={active.accentColor}
                    size={36}
                    strokeWidth={1.5}
                  />
                </div>

                <div
                  className="font-serif text-[21px] leading-tight"
                  style={{ color: inkPrimary }}
                >
                  {active.name}
                </div>

                <div
                  className="mt-1 inline-flex items-center justify-center gap-1.5 font-mono text-[8.5px] tracking-[0.14em] uppercase"
                  style={{ color: active.accentColor }}
                >
                  <ElementGlyph
                    element={active.element}
                    color={active.accentColor}
                    size={10}
                    strokeWidth={1.85}
                    className="shrink-0"
                  />
                  <span>
                    {active.element} · {active.modality}
                  </span>
                </div>

                <div
                  className="mt-1 inline-flex items-center justify-center gap-1.5 font-mono text-[8px] tracking-[0.06em]"
                  style={{ color: inkMuted }}
                >
                  <SignRulerGlyphs
                    slug={active.slug}
                    color={inkMuted}
                    size={10}
                    strokeWidth={1.8}
                  />
                  <span>{active.rulingPlanet.replace(" (trad.)", "")}</span>
                </div>

                <div
                  className="mt-1 font-mono text-[7.5px] tracking-[0.1em] uppercase opacity-75"
                  style={{ color: inkMuted }}
                >
                  {active.dates}
                </div>

                <div className="mt-1.5 inline-flex items-center justify-center gap-1.5 font-mono text-[7.5px] tracking-[0.12em] uppercase text-[#C26A6A]/90">
                  <OppositionGlyph color="#C26A6A" size={10} strokeWidth={1.8} className="shrink-0" />
                  <span>{active.oppositeSign}</span>
                </div>
              </div>
            </foreignObject>
          ) : (
            <>
              {/* Subtle engraved 8-point celestial star ornament */}
              <g stroke="#C6A355" strokeWidth={0.8} opacity={0.45}>
                <line x1={CX} y1={CY - 48} x2={CX} y2={CY - 30} />
                <line x1={CX - 9} y1={CY - 39} x2={CX + 9} y2={CY - 39} />
                <line x1={CX - 5} y1={CY - 44} x2={CX + 5} y2={CY - 34} />
                <line x1={CX + 5} y1={CY - 44} x2={CX - 5} y2={CY - 34} />
              </g>
              <text
                x={CX}
                y={CY - 4}
                textAnchor="middle"
                className="font-serif"
                fontSize={21}
                fill={inkPrimary}
              >
                The Zodiac
              </text>
              <text
                x={CX}
                y={CY + 16}
                textAnchor="middle"
                className="font-mono"
                fontSize={8}
                letterSpacing={1.8}
                fill={inkMuted}
              >
                NATURAL WHEEL
              </text>
              <text
                x={CX}
                y={CY + 34}
                textAnchor="middle"
                className="font-mono"
                fontSize={7.5}
                letterSpacing={1.5}
                fill={inkMuted}
                opacity={0.7}
              >
                HOVER A SIGN
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Aspect chamber mode selector */}
      <div
        role="tablist"
        aria-label="Aspect geometry overlay"
        className="mt-4 inline-flex items-center gap-1 rounded-sm p-1"
        style={{
          background: light ? "rgba(0,0,0,0.035)" : "rgba(255,255,255,0.035)",
          border: `1px solid ${light ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.08)"}`,
        }}
      >
        {(
          [
            { id: "elements", label: "Elements · 120°" },
            { id: "modalities", label: "Modalities · 90°" },
            { id: "oppositions", label: "Axes · 180°" },
          ] as const
        ).map((tab) => {
          const selected = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setMode(tab.id)}
              className="px-2.5 py-1 rounded-sm font-mono text-[10px] tracking-wider uppercase transition-colors cursor-pointer"
              style={{
                color: selected ? (light ? "#1A1916" : "#EDEDEC") : inkMuted,
                background: selected
                  ? light
                    ? "rgba(0,0,0,0.08)"
                    : "rgba(255,255,255,0.1)"
                  : "transparent",
              }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
