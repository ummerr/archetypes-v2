/**
 * Astrology emblem — the 2D z=0 projection of `AstrologyTotemCanvas`.
 *
 * Unifies the Astrology dialect across ambient (`totemRenderers.tsx`), 3D
 * (`AstrologyTotemCanvas`), and OG (`og-totems.tsx`) surfaces (DESIGN.md §9b/§9c):
 *   1. Graduated ecliptic ring with the sign's 30° zodiacal sector highlighted
 *   2. Faint traditional alchemical element triangle (Fire / Earth / Air / Water)
 *   3. Crisp central traditional Zodiac Sigil — unmistakably recognizable even at 32px
 *   4. Subtle constellation star points at larger sizes (`size >= 56`)
 *
 * Pure component, cubic Beziers only, zero `<filter>` or hooks.
 */

import { getAstrologyBySlug } from "@/data/astrology/archetypes";
import { asterismFor } from "@/lib/zodiac-asterisms";
import {
  chainToSvgPath,
  circleChain,
  elementPaths,
  ICON_C,
  sigilPaths,
  signEclipticArcPath,
} from "@/lib/zodiac-iconography";

interface Props {
  slug: string;
  color: string;
  size?: number;
  /** Show subtle outer asterism stars (enabled automatically at >= 56px). */
  showStars?: boolean;
  title?: string;
}

const ECLIPTIC_RING = chainToSvgPath(circleChain(ICON_C, ICON_C, 45));

export default function AstrologyConstellation({
  slug,
  color,
  size = 36,
  showStars,
  title,
}: Props) {
  const sigil = sigilPaths(slug);
  const sign = getAstrologyBySlug(slug);
  if (!sigil || !sign) return null;

  const elPaths = elementPaths(sign.element);
  const sectorArc = signEclipticArcPath(sign.order, 45);
  const asterism = (showStars ?? size >= 56) ? asterismFor(slug) : undefined;

  // Optical stroke calibration so marks hold clarity from 28px to 200px.
  const sigilStroke = size <= 44 ? 6.2 : 4.8;
  const frameStroke = size <= 44 ? 2.4 : 1.7;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label={title ?? `${sign.name} — Astrology`}
    >
      {/* Subtle constellation starfield at larger scales */}
      {asterism &&
        asterism.points.map((s, i) => {
          const px = 14 + s.x * 72;
          const py = 14 + s.y * 72;
          return (
            <circle
              key={`st${i}`}
              cx={px}
              cy={py}
              r={0.8 + s.m * 1.1}
              fill={color}
              opacity={0.22 + s.m * 0.2}
            />
          );
        })}

      {/* Outer ecliptic ring + highlighted 30° sign house arc */}
      <path
        d={ECLIPTIC_RING}
        stroke={color}
        strokeWidth={frameStroke}
        opacity={0.28}
      />
      <path
        d={sectorArc}
        stroke={color}
        strokeWidth={frameStroke * 2.1}
        strokeLinecap="round"
        opacity={0.9}
      />

      {/* Faint alchemical element triangle */}
      <g transform="translate(50 50) scale(0.84) translate(-50 -50)">
        {elPaths.map((d, i) => (
          <path
            key={`el${i}`}
            d={d}
            stroke={color}
            strokeWidth={frameStroke * 1.05}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.24}
          />
        ))}
      </g>

      {/* Centerpiece — traditional zodiac sigil */}
      <g transform="translate(50 50) scale(0.6) translate(-50 -50)">
        {sigil.map((d, i) => (
          <path
            key={`sg${i}`}
            d={d}
            stroke={color}
            strokeWidth={sigilStroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.98}
          />
        ))}
      </g>
    </svg>
  );
}
