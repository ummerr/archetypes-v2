"use client";

/**
 * Chakra totem — the 3D lotus. Each center's yantra (`src/lib/chakra-yantras.ts`)
 * is extruded into a cupped lotus: petals rise out of the plane in proportion
 * to their distance from the pericarp, the yantra figure floats just in front,
 * and the bindu glows at the center. The literal z-extrusion of the 2D
 * `ChakraYantra` — one vocabulary in two dimensionalities (DESIGN.md §9b).
 *
 * Grounded in the tradition: a faint vertical thread (the suṣumnā channel)
 * runs behind every lotus, so each totem reads as one station on the column.
 * The element tunes the motion — earth holds, water undulates, fire flickers,
 * air drifts, ether ripples, light glows, thought barely moves — all through
 * `useMotionFrame`, so reduced-motion stills it entirely.
 */

import { useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useMotionFrame } from "@/lib/usePrefersReducedMotion";
import { useTheme } from "@/components/ThemeProvider";
import { materialParams, bloomAccent } from "@/lib/inversion-palette";
import {
  yantraFor,
  petalOutline,
  figureOutlines,
  circleOutline,
  C,
  type Pt,
} from "@/lib/chakra-yantras";
import { getChakraBySlug } from "@/data/chakras/archetypes";
import type { ChakraElement } from "@/types/chakras";

const SCALE = 0.9;
const CUP = 0.32;

// spin = lotus rotation; breathe = petal-cup pulse; flicker = high-freq jitter;
// bob = vertical drift.
const ELEMENT_MOTION: Record<ChakraElement, { spin: number; breathe: number; bAmp: number; flicker: number; bob: number }> = {
  earth:   { spin: 0,    breathe: 0.8, bAmp: 0.03, flicker: 0,   bob: 0.0 },
  water:   { spin: 0.09, breathe: 1.1, bAmp: 0.07, flicker: 0,   bob: 0.05 },
  fire:    { spin: 0.14, breathe: 1.6, bAmp: 0.05, flicker: 0.05, bob: 0.02 },
  air:     { spin: 0.12, breathe: 0.9, bAmp: 0.06, flicker: 0,   bob: 0.06 },
  ether:   { spin: 0.08, breathe: 1.0, bAmp: 0.05, flicker: 0,   bob: 0.03 },
  light:   { spin: 0.06, breathe: 0.7, bAmp: 0.04, flicker: 0,   bob: 0.02 },
  thought: { spin: 0.03, breathe: 0.5, bAmp: 0.03, flicker: 0,   bob: 0.01 },
};

function to3(p: Pt, z = 0): [number, number, number] {
  return [((p.x - C) / C) * SCALE, (-(p.y - C) / C) * SCALE, z];
}

function lineGeometry(loops: [number, number, number][][]): THREE.BufferGeometry {
  const verts: number[] = [];
  for (const loop of loops) {
    for (let i = 0; i < loop.length; i++) {
      const a = loop[i];
      const b = loop[(i + 1) % loop.length];
      verts.push(...a, ...b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  return g;
}

interface TotemProps {
  slug: string;
  color: string;
  intensity: number;
  light: boolean;
}

function LotusTotem({ slug, color, intensity, light }: TotemProps) {
  const group = useRef<THREE.Group>(null);
  const lotus = useRef<THREE.Group>(null);
  const bindu = useRef<THREE.Mesh>(null);
  const spec = yantraFor(slug);
  const element = getChakraBySlug(slug)?.element ?? "earth";
  const motion = ELEMENT_MOTION[element];
  const accent = bloomAccent(color, light);
  const mp = materialParams(light);

  const { petalLines, petalFill, hubLine, figureLine } = useMemo(() => {
    if (!spec) return { petalLines: null, petalFill: null, hubLine: null, figureLine: null };
    const loops: [number, number, number][][] = [];
    const fills: THREE.BufferGeometry[] = [];
    for (const ring of spec.petals) {
      const zBase = (ring.depth - 0.2) * 0.25;
      for (let i = 0; i < ring.count; i++) {
        const outline = petalOutline(ring, i, ring.count > 12 ? 6 : 10);
        // Cup: lift each point by its radial progress from base to tip.
        const lifted = outline.map((p) => {
          const r = Math.hypot(p.x - C, p.y - C);
          const t = Math.max(0, Math.min(1, (r - ring.r0) / (ring.r1 - ring.r0)));
          return to3(p, zBase + t * t * CUP);
        });
        loops.push(lifted);
        const shape = new THREE.Shape(lifted.map(([x, y]) => new THREE.Vector2(x, y)));
        const geo = new THREE.ShapeGeometry(shape);
        const pos = geo.attributes.position as THREE.BufferAttribute;
        for (let k = 0; k < pos.count; k++) {
          const x = pos.getX(k);
          const y = pos.getY(k);
          const r = (Math.hypot(x, y) / SCALE) * C;
          const t = Math.max(0, Math.min(1, (r - ring.r0) / (ring.r1 - ring.r0)));
          pos.setZ(k, zBase + t * t * CUP);
        }
        fills.push(geo);
      }
    }
    const hub = circleOutline(spec.hub, 48).map((p) => to3(p, 0.01));
    const fig = figureOutlines(spec.figure, spec.hub).map((loop) => loop.map((p) => to3(p, 0.06)));
    return {
      petalLines: lineGeometry(loops),
      petalFill: fills,
      hubLine: lineGeometry([hub]),
      figureLine: lineGeometry(fig),
    };
  }, [spec]);

  const thread = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute([0, -1.2, -0.25, 0, 1.2, -0.25], 3));
    return g;
  }, []);

  useMotionFrame((s) => {
    const t = s.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.x = -0.35 + Math.sin(t * 0.25) * 0.08;
      group.current.rotation.y = Math.sin(t * 0.2) * 0.25;
      group.current.position.y = Math.sin(t * 0.7) * motion.bob;
    }
    if (lotus.current) {
      lotus.current.rotation.z = t * motion.spin;
      const k = 1 + Math.sin(t * motion.breathe) * motion.bAmp + (motion.flicker ? Math.sin(t * 13) * motion.flicker * 0.3 : 0);
      lotus.current.scale.set(k, k, 1 + (k - 1) * 3);
    }
    if (bindu.current) {
      const p = 1 + Math.sin(t * 1.8) * 0.18;
      bindu.current.scale.setScalar(p);
    }
  });

  if (!spec || !petalLines || !petalFill || !hubLine || !figureLine) return null;

  return (
    <group ref={group}>
      {/* suṣumnā — the central channel every lotus is threaded on */}
      <lineSegments geometry={thread}>
        <lineBasicMaterial color={color} transparent opacity={(light ? 0.2 : 0.22) * intensity} />
      </lineSegments>

      <group ref={lotus}>
        {petalFill.map((g, i) => (
          <mesh key={i} geometry={g}>
            <meshBasicMaterial
              color={color}
              transparent
              opacity={(light ? 0.1 : 0.035) * intensity}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}
        <lineSegments geometry={petalLines}>
          <lineBasicMaterial color={color} transparent opacity={(light ? 0.7 : 0.9) * Math.min(intensity, 1.1)} />
        </lineSegments>
        <lineSegments geometry={hubLine}>
          <lineBasicMaterial color={color} transparent opacity={(light ? 0.6 : 0.5) * intensity} />
        </lineSegments>
      </group>

      {/* The yantra figure — still, while the lotus turns around it */}
      <lineSegments geometry={figureLine}>
        <lineBasicMaterial color={accent} transparent opacity={(light ? 0.9 : 0.85) * Math.min(intensity, 1.2)} />
      </lineSegments>

      {/* bindu */}
      <mesh ref={bindu} position={[0, 0, 0.08]}>
        <sphereGeometry args={[0.055, 18, 18]} />
        <meshStandardMaterial
          color={accent}
          emissive={color}
          emissiveIntensity={light ? 0 : 2.4 * intensity}
          {...mp}
        />
      </mesh>
      {!light && (
        <pointLight color={color} position={[0, 0, 0.4]} intensity={1.1 * intensity} distance={3.5} decay={2} />
      )}
    </group>
  );
}

export default function ChakraTotemCanvas({
  slug,
  color,
  isHovered,
}: {
  slug: string;
  color: string;
  isHovered: boolean;
}) {
  const { theme } = useTheme();
  const light = theme === "light";
  const intensity = isHovered ? 1.35 : 1.0;
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 3.1], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]}
      >
        {light ? (
          <>
            <ambientLight intensity={0.6} />
            <directionalLight position={[2, 3, 2]} intensity={0.4} color="#FFFFFF" />
          </>
        ) : (
          <>
            <ambientLight intensity={0.05} />
            <directionalLight position={[2, 3, 2]} intensity={0.2} color="#E8DCC8" />
          </>
        )}
        <LotusTotem slug={slug} color={color} intensity={intensity} light={light} />
        {!light && (
          <EffectComposer>
            <Bloom
              intensity={isHovered ? 0.85 : 0.55}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
