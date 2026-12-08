/**
 * Bespoke traditional zodiac sigils — the astrology system's identifier
 * vocabulary, drawn as stroke marks from the canonical geometry library
 * (`src/lib/zodiac-iconography.ts`). One shared primitive: the wheel, sign
 * cards, detail hero, ambient emblem, atlas mark, and OG cards all render
 * through the same paths so the glyph is congruent on every surface
 * (DESIGN.md §9b/§9c).
 *
 * Pure component (no hooks, no Fragments, cubic Beziers only) so it renders
 * identically in React DOM, Server Components, and Satori/OG.
 */

import { sigilPaths } from "@/lib/zodiac-iconography";

interface Props {
  slug: string;
  color?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  title?: string;
}

export default function ZodiacGlyph({
  slug,
  color = "currentColor",
  size = 24,
  strokeWidth = 1.6,
  className,
  title,
}: Props) {
  const paths = sigilPaths(slug);
  if (!paths) return null;

  // Convert the caller's 24px-calibrated strokeWidth to the 100×100 viewBox.
  const sw = Math.round(strokeWidth * (100 / 24) * 100) / 100;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke={color}
      strokeWidth={sw}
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
