/**
 * Chakra yantra — the 2D mark of each center: the lotus of N petals, the
 * pericarp circle, the element's yantra figure, and the bindu at the center.
 * The z=0 projection of `ChakraTotemCanvas`; both read the shared primitive
 * in `src/lib/chakra-yantras.ts`, so the mark is one vocabulary across
 * ambient, hero, and OG surfaces (DESIGN.md §9b/§9c).
 *
 * Stroke-primary per DESIGN.md §2: petals and figure are stroked; fill
 * appears only as a faint petal wash. One accent color. No hooks, no
 * Fragments — safe to render anywhere, including server components.
 */

import { yantraPaths, C } from "@/lib/chakra-yantras";

interface Props {
  slug: string;
  color: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
  /** Hide the faint petal wash (used on dense ambient surfaces). */
  bare?: boolean;
  title?: string;
}

export default function ChakraYantra({
  slug,
  color,
  size = 32,
  strokeWidth = 1.6,
  className,
  bare = false,
  title,
}: Props) {
  const paths = yantraPaths(slug);
  if (!paths) return null;
  // Scale stroke with the viewBox so it reads the same at every size.
  const sw = strokeWidth * (100 / Math.max(size, 1)) * 0.9;
  const dense = paths.petals.length > 16;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {paths.petals.map((d, i) => (
        <path
          key={`p${i}`}
          d={d}
          stroke={color}
          strokeWidth={dense ? sw * 0.7 : sw}
          strokeLinejoin="round"
          fill={bare ? "none" : color}
          fillOpacity={bare ? undefined : 0.08}
          opacity={0.85}
        />
      ))}
      <path key="hub" d={paths.hub} stroke={color} strokeWidth={sw} opacity={0.7} />
      {paths.figure.map((d, i) => (
        <path
          key={`f${i}`}
          d={d}
          stroke={color}
          strokeWidth={sw * 1.05}
          strokeLinejoin="round"
          opacity={0.95}
        />
      ))}
      <circle key="bindu" cx={C} cy={C} r={Math.max(2.2, sw * 1.1)} fill={color} />
    </svg>
  );
}
