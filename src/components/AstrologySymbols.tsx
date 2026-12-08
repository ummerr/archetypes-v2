/**
 * Traditional Western astrological supporting symbols — alchemical element
 * triangles (△ ▽ 🜁 🜃), planetary ruler glyphs (☉ ☽ ☿ ♀ ♂ ♃ ♄ ♅ ♆ ⯓),
 * modality crosses (Cardinal / Fixed / Mutable), and the 180° opposition
 * aspect glyph (☍).
 *
 * Pure components backed by `src/lib/zodiac-iconography.ts` (cubic Beziers
 * only, stroke-primary per DESIGN.md §2, Satori-safe).
 */

import type { ZodiacElement, ZodiacModality } from "@/types/astrology";
import {
  elementPaths,
  modalityPaths,
  oppositionPaths,
  planetPaths,
  PLANET_NAMES,
  rulersForSign,
  type PlanetId,
} from "@/lib/zodiac-iconography";

interface BaseProps {
  color?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  title?: string;
}

function toViewBoxStroke(strokeWidth: number): number {
  return Math.round(strokeWidth * (100 / 24) * 100) / 100;
}

export function ElementGlyph({
  element,
  color = "currentColor",
  size = 18,
  strokeWidth = 1.6,
  className,
  title,
}: BaseProps & { element: ZodiacElement }) {
  const paths = elementPaths(element);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke={color}
      strokeWidth={toViewBoxStroke(strokeWidth)}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export function PlanetGlyph({
  planet,
  color = "currentColor",
  size = 16,
  strokeWidth = 1.6,
  className,
  title,
}: BaseProps & { planet: PlanetId }) {
  const paths = planetPaths(planet);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke={color}
      strokeWidth={toViewBoxStroke(strokeWidth)}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/**
 * Renders a sign's traditional ruling planet glyph, paired with its modern
 * co-ruler glyph for Scorpio (Mars / Pluto), Aquarius (Saturn / Uranus),
 * and Pisces (Jupiter / Neptune).
 */
export function SignRulerGlyphs({
  slug,
  color = "currentColor",
  size = 15,
  strokeWidth = 1.6,
  className,
}: BaseProps & { slug: string }) {
  const rulers = rulersForSign(slug);
  if (!rulers) return null;

  return (
    <span className={`inline-flex items-center gap-1 shrink-0 ${className ?? ""}`}>
      <PlanetGlyph
        planet={rulers.traditional}
        color={color}
        size={size}
        strokeWidth={strokeWidth}
        title={PLANET_NAMES[rulers.traditional]}
      />
      {rulers.modern && (
        <>
          <span
            aria-hidden
            className="font-mono text-[10px] leading-none opacity-40 select-none"
            style={{ color }}
          >
            /
          </span>
          <PlanetGlyph
            planet={rulers.modern}
            color={color}
            size={size}
            strokeWidth={strokeWidth}
            className="opacity-75"
            title={PLANET_NAMES[rulers.modern]}
          />
        </>
      )}
    </span>
  );
}

export function ModalityGlyph({
  modality,
  color = "currentColor",
  size = 16,
  strokeWidth = 1.6,
  className,
  title,
}: BaseProps & { modality: ZodiacModality }) {
  const paths = modalityPaths(modality);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke={color}
      strokeWidth={toViewBoxStroke(strokeWidth)}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

export function OppositionGlyph({
  color = "currentColor",
  size = 20,
  strokeWidth = 1.5,
  className,
  title,
}: BaseProps) {
  const paths = oppositionPaths();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke={color}
      strokeWidth={toViewBoxStroke(strokeWidth)}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
