"use client";

import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";
import type { ChakraArchetype, ChakraRealmGroup, ChakraShadowPole } from "@/types/chakras";
import { useTheme } from "@/components/ThemeProvider";
import CrossSystemResonance from "@/components/resonance/CrossSystemResonance";
import CrossSystemResonanceInline from "@/components/resonance/CrossSystemResonanceInline";
import ArchetypeShareCard from "@/components/viz/ArchetypeShareCard";
import ArchetypeRadar from "@/components/viz/ArchetypeRadar";
import ResonanceNetwork from "@/components/viz/ResonanceNetwork";
import ExemplarsTabs from "@/components/shared/ExemplarsTabs";
import CanvasSkeleton from "@/components/shared/CanvasSkeleton";
import { getChakraExemplars } from "@/data/chakras/exemplars";
import ChakraYantra from "@/components/ChakraYantra";

const ChakraTotemCanvas = dynamic(
  () => import("@/components/ChakraTotemCanvas"),
  { ssr: false, loading: () => <CanvasSkeleton /> }
);

interface Props {
  archetype: ChakraArchetype;
  realm: ChakraRealmGroup;
  below?: ChakraArchetype;
  above?: ChakraArchetype;
  column: ChakraArchetype[];
}

type State = "thriving" | "pressure";

export default function ChakraDetailClient({ archetype, realm, below, above, column }: Props) {
  const { theme } = useTheme();
  const light = theme === "light";
  const color = archetype.accentColor;
  const [state, setState] = useState<State>("thriving");

  const growthColor = "#7FA68A";
  const stressColor = "#C26A6A";
  const activeColor = state === "thriving" ? growthColor : stressColor;
  const activeNarrative =
    state === "thriving" ? archetype.thrivingNarrative : archetype.pressureNarrative;

  const petalLabel = archetype.petals === 1000 ? "A thousand" : String(archetype.petals);

  const fields: { label: string; body: string }[] = [
    { label: "Element · Seat", body: `${cap(archetype.element)} — ${archetype.location}` },
    { label: "Lotus · Bija", body: `${petalLabel} petals · ${archetype.bija}` },
    { label: "Right", body: archetype.right },
    { label: "Developmental Window", body: archetype.developmentalAge },
    { label: "Identity", body: archetype.identity },
    { label: "Demon", body: archetype.demon },
    { label: "Gift", body: archetype.gift },
    { label: "Trap (Shadow)", body: archetype.trap },
  ];

  const card = (c: string) => ({
    background: `linear-gradient(145deg, ${c}${light ? "0A" : "06"}, transparent)`,
    border: `1px solid ${c}${light ? "22" : "14"}`,
  });

  return (
    <div className="min-h-screen px-6 pt-24 pb-24 md:pt-32">
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-6 animate-slide-up flex-wrap">
          <Link
            href="/chakras"
            className="font-mono text-kicker tracking-kicker text-muted uppercase hover:text-gold transition-colors"
          >
            Chakras
          </Link>
          <span className="text-muted/40 font-mono text-label">/</span>
          <span className="font-mono text-kicker tracking-kicker uppercase" style={{ color: realm.color }}>
            {realm.label}
          </span>
          <span className="text-muted/40 font-mono text-label">/</span>
          <span aria-current="page" className="font-mono text-kicker tracking-kicker text-muted uppercase">
            Chakra {archetype.order}
          </span>
          <span className="text-muted/40 font-mono text-label ml-1">·</span>
          <Link
            href="/chakras/about"
            className="font-mono text-kicker tracking-kicker text-muted/80 uppercase hover:text-gold transition-colors"
          >
            About
          </Link>
        </nav>

        {/* Hero */}
        <div className="mb-10 animate-slide-up delay-100">
          <div className="flex items-start gap-4 sm:gap-5 mb-4">
            <div className="w-28 h-28 sm:w-40 sm:h-40 md:w-56 md:h-56 flex-shrink-0 -mt-2 sm:-mt-4" aria-hidden>
              <ChakraTotemCanvas slug={archetype.slug} color={color} isHovered />
            </div>
            <div className="flex-1 min-w-0 pt-1">
              <p className="font-mono text-label tracking-kicker uppercase mb-2" style={{ color: color + "CC" }}>
                Chakra {archetype.order} · {cap(archetype.element)}
              </p>
              <h1
                className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-display flex items-center gap-3"
                style={{ color, textShadow: !light ? `0 0 24px ${color}30` : "none" }}
              >
                <ChakraYantra slug={archetype.slug} color={color} size={46} strokeWidth={1.4} className="opacity-85 shrink-0" />
                {archetype.english}
              </h1>
              <p className="font-mono text-label tracking-kicker uppercase mt-2" style={{ color: color + "AA" }}>
                {archetype.iast} · &ldquo;{archetype.meaning}&rdquo;
              </p>
            </div>
          </div>

          <p className="font-serif text-xl md:text-2xl italic text-text-secondary/90 mb-5 mt-4">
            &ldquo;{archetype.motto}&rdquo;
          </p>

          <p className="text-text-secondary text-base md:text-lg leading-relaxed font-light max-w-2xl">
            {archetype.description}
          </p>

          <CrossSystemResonanceInline system="chakras" slug={archetype.slug} />
        </div>

        {/* The column — wayfinding along the seven */}
        <nav aria-label="The seven chakras" className="mb-16 animate-slide-up delay-150">
          <div className="flex items-end justify-between gap-1 sm:gap-3 rounded-sm px-3 py-4" style={card(CHAKRA_ACCENT)}>
            {column.map((c) => {
              const here = c.slug === archetype.slug;
              return (
                <Link
                  key={c.slug}
                  href={`/chakras/archetype/${c.slug}`}
                  aria-current={here ? "page" : undefined}
                  className="group flex flex-col items-center gap-1.5 flex-1 min-w-0"
                >
                  <span
                    className="transition-all duration-300"
                    style={{
                      opacity: here ? 1 : 0.5,
                      filter: here && !light ? `drop-shadow(0 0 6px ${c.accentColor}90)` : "none",
                    }}
                  >
                    <ChakraYantra slug={c.slug} color={c.accentColor} size={here ? 40 : 28} strokeWidth={1.3} bare={!here} />
                  </span>
                  <span
                    className="font-mono text-[9px] sm:text-kicker tracking-kicker uppercase truncate max-w-full group-hover:opacity-100 transition-opacity"
                    style={{ color: here ? c.accentColor : "var(--color-muted)", opacity: here ? 1 : 0.7 }}
                  >
                    {c.english}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Fields grid */}
        <div className="grid md:grid-cols-2 gap-4 mb-16 animate-slide-up delay-200">
          {fields.map((f) => (
            <div key={f.label} className="rounded-sm p-5" style={card(color)}>
              <p className="font-mono text-kicker tracking-kicker uppercase mb-2" style={{ color: color + "CC" }}>
                {f.label}
              </p>
              <p className="text-text-primary text-sm md:text-base leading-relaxed font-light">{f.body}</p>
            </div>
          ))}
        </div>

        {/* How the center enters the atlas */}
        <div className="mb-16 animate-slide-up delay-250">
          <SectionRule label="How the center enters the atlas" color={color} light={light} />
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-sm p-5" style={card(color)}>
              <p className="font-mono text-kicker tracking-kicker uppercase mb-1 text-muted">
                Jung&rsquo;s Kundalini seminar · 1932
              </p>
              <p className="text-sm text-text-secondary leading-relaxed mt-1 font-light">{archetype.jungReading}</p>
            </div>
            {archetype.jungianSlug && (
              <Link
                href={`/jungian/archetype/${archetype.jungianSlug}`}
                className="group block rounded-sm p-5 transition-all duration-300"
                style={card(color)}
              >
                <p className="font-mono text-kicker tracking-kicker uppercase mb-1 text-muted">
                  Archetypal reading · Jungian
                </p>
                <p
                  className="font-serif text-lg font-medium group-hover:underline decoration-1 underline-offset-4"
                  style={{ color }}
                >
                  {archetype.jungianCorrelation}
                </p>
                <p className="text-xs text-text-secondary leading-snug mt-1 font-light">
                  The Jung / Judith reading — a deliberate translation, always dissented.
                </p>
              </Link>
            )}
          </div>
          <p className="font-mono text-kicker tracking-kicker uppercase text-muted/70 mt-4 leading-relaxed">
            Colour note · the rainbow accent is modern (1970s). The 1577 text gives: {archetype.traditionalColor.toLowerCase()}.
          </p>
        </div>

        {/* State toggle + imbalance shadow */}
        <div className="mb-16 animate-slide-up delay-300">
          <SectionRule label="The center in motion" color={activeColor} light={light} />

          <div
            className="inline-flex rounded-sm p-1 mb-6"
            style={{
              background: light ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${activeColor}22`,
            }}
          >
            {(
              [
                { id: "thriving", label: "In Balance", c: growthColor },
                { id: "pressure", label: "Under Pressure", c: stressColor },
              ] as const
            ).map((opt) => {
              const isActive = state === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setState(opt.id)}
                  aria-pressed={isActive}
                  className="px-4 py-2 font-mono text-label tracking-kicker uppercase transition-all duration-300 rounded-sm"
                  style={{
                    color: isActive ? "#FFFFFF" : "var(--color-muted)",
                    background: isActive ? opt.c : "transparent",
                    boxShadow: isActive ? `0 0 16px ${opt.c}55` : "none",
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <p className="text-text-secondary text-base md:text-lg leading-relaxed font-light max-w-2xl mb-8">
            {activeNarrative}
          </p>

          {/* Imbalance: deficiency ← demon → excess */}
          <div
            className="rounded-sm p-6"
            style={{
              background: `linear-gradient(145deg, ${stressColor}${light ? "0C" : "07"}, transparent)`,
              border: `1px solid ${stressColor}${light ? "26" : "18"}`,
            }}
          >
            <div className="flex flex-col items-center text-center mb-5">
              <span className="font-mono text-kicker tracking-kicker uppercase mb-1" style={{ color: stressColor }}>
                The demon at the center
              </span>
              <span className="font-serif text-2xl font-medium" style={{ color }}>
                {archetype.demon}
              </span>
              <svg width="140" height="14" viewBox="0 0 140 14" fill="none" stroke={stressColor} strokeWidth={1.2} strokeLinecap="round" aria-hidden className="mt-2">
                <path d="M8 7 H132" strokeDasharray="3 3" />
                <path d="M8 7 L13 3 M8 7 L13 11" />
                <path d="M132 7 L127 3 M132 7 L127 11" />
                <circle cx="70" cy="7" r="2.5" fill={color} stroke="none" />
              </svg>
              <p className="text-xs text-text-secondary/80 font-light mt-2 max-w-md">
                Too little or too much — the chakra&rsquo;s shadow is imbalance in either direction around the feeling it has not yet metabolized.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <PoleCard kicker="Deficiency · too cold" pole={archetype.deficiency} color={stressColor} />
              <PoleCard kicker="Excess · too hot" pole={archetype.excess} color={stressColor} />
            </div>
          </div>
        </div>

        {/* Characteristics */}
        <div className="mb-16 animate-slide-up delay-400">
          <SectionRule label="Key Characteristics" color={color} light={light} />
          <ul className="space-y-2.5">
            {archetype.keyCharacteristics.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <span className="mt-2 block w-1.5 h-1.5 rounded-full shrink-0" style={{ background: color }} />
                <span className="text-text-secondary text-sm md:text-base leading-relaxed font-light">{c}</span>
              </li>
            ))}
          </ul>
        </div>

        {(() => {
          const exemplars = getChakraExemplars(archetype.slug);
          if (!exemplars) return null;
          return (
            <div className="animate-slide-up delay-450">
              <ExemplarsTabs color={color} exemplars={exemplars} />
            </div>
          );
        })()}

        <div className="animate-slide-up delay-500 grid md:grid-cols-2 gap-8 mt-12 mb-12">
          <ArchetypeRadar system="chakras" slug={archetype.slug} />
          <ResonanceNetwork system="chakras" slug={archetype.slug} />
        </div>

        <CrossSystemResonance
          system="chakras"
          slug={archetype.slug}
          accentColor={archetype.accentColor}
          delay="delay-500"
        />

        <ArchetypeShareCard
          system="chakras"
          slug={archetype.slug}
          displayName={`${archetype.english} (${archetype.name})`}
          className="mt-10 animate-slide-up delay-500"
        />

        {/* Along the column */}
        <div className="animate-slide-up delay-500">
          <SectionRule label="Along the column" color={realm.color} light={light} muted />
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { c: below, dir: "Descend to" },
              { c: above, dir: "Ascend to" },
            ].map(({ c, dir }) =>
              c ? (
                <Link
                  key={c.slug}
                  href={`/chakras/archetype/${c.slug}`}
                  className={`group block rounded-sm p-4 transition-all duration-300 ${dir === "Ascend to" ? "sm:col-start-2" : ""}`}
                  style={{
                    background: `linear-gradient(145deg, ${c.accentColor}${light ? "08" : "04"}, transparent)`,
                    border: `1px solid ${c.accentColor}${light ? "20" : "10"}`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <ChakraYantra
                      slug={c.slug}
                      color={c.accentColor}
                      size={30}
                      strokeWidth={1.3}
                      className="opacity-70 group-hover:opacity-100 transition-opacity shrink-0"
                    />
                    <div>
                      <p className="font-mono text-kicker tracking-kicker uppercase text-muted mb-0.5">
                        {dir} · {c.order}
                      </p>
                      <p className="font-serif text-base font-medium" style={{ color: c.accentColor }}>
                        {c.english} <span className="font-mono text-kicker text-muted">{c.name}</span>
                      </p>
                      <p className="font-mono text-kicker italic text-muted mt-0.5">&ldquo;{c.motto}&rdquo;</p>
                    </div>
                  </div>
                </Link>
              ) : null,
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const CHAKRA_ACCENT = "#4F9A8A";

function SectionRule({ label, color, light, muted }: { label: string; color: string; light: boolean; muted?: boolean }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <span className={`font-mono text-label tracking-kicker uppercase ${muted ? "text-muted" : "text-gold/80"}`}>
        {label}
      </span>
      <div
        className="h-px flex-1"
        style={{ background: `linear-gradient(90deg, ${color}${light ? "30" : "18"}, transparent)` }}
      />
    </div>
  );
}

function PoleCard({ kicker, pole, color }: { kicker: string; pole: ChakraShadowPole; color: string }) {
  return (
    <div className="rounded-sm p-4" style={{ border: `1px solid ${color}22` }}>
      <p className="font-mono text-kicker tracking-kicker uppercase mb-1" style={{ color }}>
        {kicker}
      </p>
      <p className="font-serif text-lg font-medium text-text-primary mb-2">{pole.name}</p>
      <p className="text-sm text-text-secondary leading-relaxed font-light mb-3">{pole.description}</p>
      <ul className="flex flex-wrap gap-1.5">
        {pole.traits.map((t) => (
          <li
            key={t}
            className="font-mono text-kicker tracking-kicker uppercase px-2 py-0.5 rounded-sm text-muted"
            style={{ border: `1px solid ${color}1A` }}
          >
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
