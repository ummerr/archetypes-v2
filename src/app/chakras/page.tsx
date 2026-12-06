"use client";

import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";
import { CHAKRA_REALMS, getChakrasByRealm } from "@/data/chakras/archetypes";
import { useTheme } from "@/components/ThemeProvider";
import type { ChakraArchetype } from "@/types/chakras";
import CanvasSkeleton from "@/components/shared/CanvasSkeleton";
import ChakraColumn from "@/components/ChakraColumn";
import ChakraYantra from "@/components/ChakraYantra";

const ChakraTotemCanvas = dynamic(
  () => import("@/components/ChakraTotemCanvas"),
  { ssr: false, loading: () => <CanvasSkeleton /> }
);

// Upper triad first: the page reads top-down the way the column stands.
const REALMS_TOP_DOWN = [...CHAKRA_REALMS].reverse();

export default function ChakrasHome() {
  const { theme } = useTheme();
  const light = theme === "light";
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="min-h-screen relative">
      {/* Hero */}
      <div className="px-6 pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="animate-slide-up">
            <p className="font-mono text-kicker tracking-display text-gold/80 uppercase mb-4">
              The Subtle Body
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-medium text-text-primary tracking-tight leading-display mb-5">
              Seven{" "}
              <span className={light ? "text-text-primary" : "text-gold glow-text-subtle animate-flicker"}>
                Centers
              </span>
            </h1>
            <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-2xl font-light">
              A tantric map of the body as a column of lotuses, root to crown —
              each one an element, a feeling to metabolize, and a developmental
              right. The only system on this atlas that locates the archetypes{" "}
              <em>in the body</em>. Read here through Jung&apos;s 1932 seminar and
              Anodea Judith&apos;s developmental psychology — and read honestly:
              the seven-chakra rainbow is a twentieth-century Western composite
              of a much older and more various tradition.{" "}
              <Link href="/chakras/about" className="underline decoration-gold/50 underline-offset-4 hover:text-gold transition-colors">
                What that means for the map.
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* The column */}
      <div className="px-6 pb-16">
        <div className="max-w-4xl mx-auto animate-slide-up" style={{ animationDelay: "150ms" }}>
          <ChakraColumn />
        </div>
      </div>

      {/* Realms */}
      <div className="px-6 pb-24 pt-4">
        <div className="max-w-6xl mx-auto space-y-20">
          {REALMS_TOP_DOWN.map((realm, rIdx) => {
            const members = [...getChakrasByRealm(realm.id)].reverse();
            return (
              <section
                key={realm.id}
                className="animate-slide-up"
                style={{ animationDelay: `${150 + rIdx * 120}ms` }}
              >
                <div className="mb-8">
                  <div className="flex items-center gap-4 mb-3">
                    <span className="font-mono text-label tracking-kicker uppercase" style={{ color: realm.color }}>
                      {realm.label} · {realm.tagline}
                    </span>
                    <div
                      className="h-px flex-1"
                      style={{ background: `linear-gradient(90deg, ${realm.color}${light ? "30" : "18"}, transparent)` }}
                    />
                    <span className="font-mono text-kicker tracking-kicker text-muted uppercase">
                      {members.length === 1 ? "1 center" : `${members.length} centers`}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-2xl font-light">
                    {realm.description}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {members.map((a: ChakraArchetype, i) => {
                    const isHovered = hovered === a.slug;
                    return (
                      <Link
                        key={a.slug}
                        href={`/chakras/archetype/${a.slug}`}
                        className="group block animate-slide-up"
                        style={{ animationDelay: `${250 + rIdx * 120 + i * 60}ms` }}
                        onMouseEnter={() => setHovered(a.slug)}
                        onMouseLeave={() => setHovered(null)}
                      >
                        <div
                          className="relative overflow-visible rounded-sm transition-all duration-500 h-full p-5"
                          style={{
                            background: `linear-gradient(145deg, ${a.accentColor}${light ? "0C" : "06"} 0%, var(--color-bg) 50%)`,
                            border: `1px solid ${isHovered ? a.accentColor + (light ? "40" : "30") : a.accentColor + (light ? "20" : "10")}`,
                            boxShadow: isHovered
                              ? light
                                ? `0 4px 28px rgba(0,0,0,0.08)`
                                : `0 0 32px ${a.accentColor}10`
                              : "none",
                          }}
                        >
                          <div
                            className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
                            style={{
                              background: `linear-gradient(90deg, transparent, ${a.accentColor}50, transparent)`,
                              opacity: isHovered ? 1 : 0,
                            }}
                          />

                          <div className="flex items-start justify-between mb-2">
                            <span className="font-mono text-kicker tracking-kicker uppercase" style={{ color: realm.color }}>
                              {a.order} · {cap(a.element)}
                            </span>
                            <span className="font-mono text-kicker tracking-kicker text-muted/70 uppercase ml-auto">
                              {a.name}
                            </span>
                          </div>

                          <div className="w-full h-32 -mt-1 mb-2" aria-hidden>
                            <ChakraTotemCanvas slug={a.slug} color={a.accentColor} isHovered={isHovered} />
                          </div>

                          <h3
                            className="font-serif text-xl md:text-2xl font-medium tracking-tight mb-2 transition-all duration-300 flex items-center gap-2"
                            style={{
                              color: light ? "var(--color-text-primary)" : a.accentColor,
                              textShadow: isHovered && !light ? `0 0 16px ${a.accentColor}50` : "none",
                            }}
                          >
                            <ChakraYantra
                              slug={a.slug}
                              color={light ? "var(--color-text-primary)" : a.accentColor}
                              size={22}
                              strokeWidth={1.4}
                              bare
                              className="opacity-75 shrink-0"
                            />
                            {a.english}
                          </h3>

                          <p className="font-mono text-label italic text-text-secondary/80 mb-3 leading-relaxed">
                            &ldquo;{a.motto}&rdquo;
                          </p>

                          <div className="pt-3 border-t border-surface-light/30 grid grid-cols-2 gap-3">
                            <div>
                              <p className="font-mono text-kicker tracking-label text-muted uppercase mb-1">Right</p>
                              <p className="text-xs text-text-secondary leading-snug line-clamp-2">{a.right}</p>
                            </div>
                            <div>
                              <p className="font-mono text-kicker tracking-label text-muted uppercase mb-1">Demon</p>
                              <p className="text-xs text-text-secondary leading-snug line-clamp-2">{a.demon}</p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}

          <div className="text-center pt-6">
            <Link
              href="/chakras/about"
              className="inline-flex items-center gap-2 font-mono text-kicker tracking-label text-muted uppercase hover:text-gold transition-colors duration-300"
            >
              <span className="w-6 h-px bg-current" />
              The framework behind the seven
              <span className="w-6 h-px bg-current" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function cap(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
