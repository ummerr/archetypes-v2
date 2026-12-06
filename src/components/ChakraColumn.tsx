"use client";

/**
 * The chakra column — the seven centers threaded on the suṣumnā, root at the
 * base and crown at the top, with the two side channels (iḍā and piṅgalā)
 * braiding up the spine and crossing at every lotus. Each station is drawn
 * from the shared yantra primitive; hover or focus a center to read it in the
 * panel below, click to open it. Stroke-primary, one accent per center,
 * motion gated by reduced-motion (DESIGN.md §2, §7).
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ALL_CHAKRAS, CHAKRA_COLORS } from "@/data/chakras/archetypes";
import { useTheme } from "@/components/ThemeProvider";
import ChakraYantra from "@/components/ChakraYantra";

const W = 360;
const H = 620;
const X = W / 2;
const TOP = 62;
const BOTTOM = 560;
const ordered = [...ALL_CHAKRAS].sort((a, b) => a.order - b.order);
const STEP = (BOTTOM - TOP) / (ordered.length - 1);

function yFor(order: number): number {
  return BOTTOM - (order - 1) * STEP;
}

// iḍā and piṅgalā: two channels that leave the root on either side and cross
// at each center up to ajna, where they meet. Built from cubic segments.
function channel(side: 1 | -1): string {
  const amp = 34;
  let d = `M ${X} ${yFor(1)}`;
  for (let o = 1; o < 6; o++) {
    const y0 = yFor(o);
    const y1 = yFor(o + 1);
    const s = (o % 2 === 1 ? 1 : -1) * side;
    d += ` C ${X + s * amp} ${y0 - STEP * 0.15} ${X + s * amp} ${y1 + STEP * 0.15} ${X} ${y1}`;
  }
  return d;
}

export default function ChakraColumn() {
  const router = useRouter();
  const { theme } = useTheme();
  const light = theme === "light";
  const reduced = useReducedMotion() ?? false;
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered != null ? ordered[hovered] : null;
  const ink = light ? "#3A3A3A" : "#C8C8D0";

  return (
    <div className="w-full flex flex-col md:flex-row items-center md:items-stretch gap-6 md:gap-10">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-[340px] h-auto shrink-0"
        role="group"
        aria-label="The seven chakras, root to crown"
      >
        {/* suṣumnā */}
        <line x1={X} y1={TOP - 40} x2={X} y2={BOTTOM + 30} stroke={`${CHAKRA_COLORS.accent}${light ? "55" : "40"}`} strokeWidth={1.2} />
        {/* iḍā / piṅgalā */}
        <path d={channel(1)} fill="none" stroke={`${light ? "#5B5EA6" : "#8C8FD0"}`} strokeWidth={1} opacity={light ? 0.4 : 0.35} />
        <path d={channel(-1)} fill="none" stroke={`${light ? "#B5443A" : "#D07A6A"}`} strokeWidth={1} opacity={light ? 0.4 : 0.35} />

        {/* The rising current — a mote that climbs the column */}
        {!reduced && (
          <motion.circle
            cx={X}
            r={2.6}
            fill={active?.accentColor ?? CHAKRA_COLORS.accent}
            initial={{ cy: BOTTOM + 20, opacity: 0 }}
            animate={{ cy: [BOTTOM + 20, TOP - 30], opacity: [0, 0.9, 0.9, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", times: [0, 0.1, 0.9, 1] }}
          />
        )}

        {ordered.map((c, i) => {
          const y = yFor(c.order);
          const isHover = hovered === i;
          const s = c.slug === "sahasrara" ? 68 : c.slug === "ajna" ? 58 : 54;
          const tint = isHover ? c.accentColor : ink;
          return (
            <g
              key={c.slug}
              role="link"
              tabIndex={0}
              aria-label={`${c.english} — ${c.name}`}
              className="cursor-pointer outline-none"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              onClick={() => router.push(`/chakras/archetype/${c.slug}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") router.push(`/chakras/archetype/${c.slug}`);
              }}
            >
              <circle cx={X} cy={y} r={s / 2 + 6} fill={isHover ? `${c.accentColor}${light ? "18" : "14"}` : light ? "#FFFFFF00" : "#00000000"} />
              <g
                transform={`translate(${X - s / 2} ${y - s / 2})`}
                style={{
                  transition: "opacity 250ms",
                  filter: isHover && !light ? `drop-shadow(0 0 8px ${c.accentColor}90)` : "none",
                }}
                opacity={hovered == null || isHover ? 1 : 0.55}
              >
                <ChakraYantra slug={c.slug} color={hovered == null ? c.accentColor : tint} size={s} strokeWidth={isHover ? 1.5 : 1.2} />
              </g>
              <text
                x={X - s / 2 - 16}
                y={y + 4}
                textAnchor="end"
                className="font-serif"
                fontSize={15}
                fill={isHover ? c.accentColor : light ? "#2A2A2A" : "#DADAD6"}
                style={{ transition: "fill 250ms" }}
              >
                {c.english}
              </text>
              <text
                x={X + s / 2 + 16}
                y={y + 4}
                textAnchor="start"
                className="font-mono"
                fontSize={9}
                letterSpacing={1.4}
                fill={isHover ? c.accentColor : light ? "#777" : "#8A8A8A"}
                style={{ transition: "fill 250ms" }}
              >
                {c.name.toUpperCase()}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Readout */}
      <div
        className="w-full md:flex-1 rounded-sm p-6 md:self-center min-h-[240px] transition-all duration-300"
        style={{
          background: `linear-gradient(145deg, ${(active?.accentColor ?? CHAKRA_COLORS.accent)}${light ? "0C" : "08"}, transparent)`,
          border: `1px solid ${(active?.accentColor ?? CHAKRA_COLORS.accent)}${light ? "26" : "18"}`,
        }}
        aria-live="polite"
      >
        {active ? (
          <>
            <p className="font-mono text-kicker tracking-kicker uppercase mb-2" style={{ color: active.accentColor }}>
              {active.order} · {active.element} · {active.petals === 1000 ? "a thousand" : active.petals} petals
            </p>
            <p className="font-serif text-3xl font-medium tracking-tight mb-1" style={{ color: light ? "var(--color-text-primary)" : active.accentColor }}>
              {active.english}
            </p>
            <p className="font-mono text-label italic text-text-secondary/80 mb-4">
              {active.iast} — &ldquo;{active.meaning}&rdquo;
            </p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <dt className="font-mono text-kicker tracking-kicker uppercase text-muted mb-0.5">Right</dt>
                <dd className="text-text-secondary font-light leading-snug">{active.right}</dd>
              </div>
              <div>
                <dt className="font-mono text-kicker tracking-kicker uppercase text-muted mb-0.5">Demon</dt>
                <dd className="text-text-secondary font-light leading-snug">{active.demon}</dd>
              </div>
              <div>
                <dt className="font-mono text-kicker tracking-kicker uppercase text-muted mb-0.5">Window</dt>
                <dd className="text-text-secondary font-light leading-snug">{active.developmentalAge}</dd>
              </div>
              <div>
                <dt className="font-mono text-kicker tracking-kicker uppercase text-muted mb-0.5">Seat</dt>
                <dd className="text-text-secondary font-light leading-snug">{active.location}</dd>
              </div>
            </dl>
          </>
        ) : (
          <>
            <p className="font-mono text-kicker tracking-kicker uppercase text-gold/80 mb-2">
              Seven centers · one column
            </p>
            <p className="font-serif text-2xl font-medium tracking-tight text-text-primary mb-3">
              Root to crown
            </p>
            <p className="text-text-secondary text-sm leading-relaxed font-light">
              The suṣumnā runs up the spine; iḍā and piṅgalā braid around it and
              cross at every lotus. Read upward it is the path of liberation —
              matter thinning into spirit. Read downward it is the path of
              manifestation — an idea becoming a body. Hover a center to read it;
              select it to open.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
