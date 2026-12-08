"use client";

/**
 * Astrology totem — the 3D Celestial Armillary.
 *
 * The literal 3D extrusion of the unified Astrology emblem (`AstrologyConstellation`
 * and `og-totems.tsx`), driven by the single canonical geometry source
 * (`src/lib/zodiac-iconography.ts`) so 2D, 3D, and OG surfaces stay in strict
 * parity (DESIGN.md §9b/§9c):
 *   1. Sculpted 3D traditional Zodiac Sigil (exact CubicBezier/Line TubeGeometry)
 *   2. Floating alchemical element triangle behind the sigil
 *   3. Nested armillary rings (ecliptic with 12 cusp ticks + 30° sign house arc,
 *      plus faint meridian ring)
 *   4. Planet-distinct ruling body orbiting the ecliptic (e.g., Saturn's rings,
 *      Sun's corona, Moon's halo, plus subtle modern co-ruler where applicable)
 *   5. Astronomically faithful IAU constellation starfield with real 3D depth
 *
 * Element tunes motion; all animation runs through `useMotionFrame` so
 * `prefers-reduced-motion` stills it completely.
 */

import { useEffect, useMemo, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { useMotionFrame } from "@/lib/usePrefersReducedMotion";
import { useTheme } from "@/components/ThemeProvider";
import { materialParams, bloomAccent } from "@/lib/inversion-palette";
import { getAstrologyBySlug } from "@/data/astrology/archetypes";
import { asterismFor } from "@/lib/zodiac-asterisms";
import {
  ELEMENT_SIGILS,
  ICON_C,
  rulersForSign,
  ZODIAC_SIGILS,
  type PlanetId,
  type Pt,
  type StrokeChain,
} from "@/lib/zodiac-iconography";
import type { ZodiacElement } from "@/types/astrology";

const SIGIL_SCALE = 0.68;
const ELEMENT_SCALE = 0.88;
const STAR_SCALE = 1.65;
const STAR_ZSPREAD = 0.64;
const ECLIPTIC_R = 1.06;
const TUBE_R = 0.025;

// Element tunes motion: twinkle = star shimmer; bob = vertical undulation;
// ring = armillary drift; orbit = ruling planet speed; sway = gentle pitch/yaw.
const ELEMENT_MOTION: Record<
  ZodiacElement,
  { twinkle: number; twAmp: number; bob: number; bobAmp: number; ring: number; orbit: number; sway: number }
> = {
  fire:  { twinkle: 4.0, twAmp: 0.28, bob: 0.9,  bobAmp: 0.02, ring: 0.16, orbit: 0.52, sway: 0.34 },
  air:   { twinkle: 2.6, twAmp: 0.20, bob: 1.0,  bobAmp: 0.045, ring: 0.14, orbit: 0.42, sway: 0.30 },
  water: { twinkle: 1.5, twAmp: 0.16, bob: 0.72, bobAmp: 0.06, ring: 0.09, orbit: 0.30, sway: 0.24 },
  earth: { twinkle: 1.1, twAmp: 0.10, bob: 0.35, bobAmp: 0.018, ring: 0.06, orbit: 0.22, sway: 0.16 },
};

function to3(p: Pt, scale: number, z: number): THREE.Vector3 {
  return new THREE.Vector3(
    ((p.x - ICON_C) / ICON_C) * scale,
    (-(p.y - ICON_C) / ICON_C) * scale,
    z,
  );
}

/**
 * Convert canonical StrokeChains into exact 3D TubeGeometries + joint spheres
 * so smooth Beziers stay silky and sharp corners (Aquarius, Scorpio, Capricorn,
 * Sagittarius) stay razor-crisp without Frenet-frame pinching.
 */
function buildSigilGeometry(chains: StrokeChain[], scale: number, radius: number) {
  const tubes: THREE.TubeGeometry[] = [];
  const joints: [number, number, number][] = [];
  const jointSet = new Set<string>();

  const addJoint = (v: THREE.Vector3) => {
    const key = `${Math.round(v.x * 200)},${Math.round(v.y * 200)},${Math.round(v.z * 200)}`;
    if (!jointSet.has(key)) {
      jointSet.add(key);
      joints.push([v.x, v.y, v.z]);
    }
  };

  for (const chain of chains) {
    const z = (chain.z ?? 0) * 0.12;
    let curr = to3(chain.start, scale, z);
    addJoint(curr);

    // Group smooth closed circles into a single closed CurvePath; build other
    // segments individually with rounded joint spheres so corners stay crisp.
    if (chain.closed && chain.segs.every((s) => s.kind === "cubic")) {
      const path = new THREE.CurvePath<THREE.Vector3>();
      for (const seg of chain.segs) {
        if (seg.kind !== "cubic") continue;
        const c1 = to3(seg.c1, scale, z);
        const c2 = to3(seg.c2, scale, z);
        const end = to3(seg.to, scale, z);
        path.add(new THREE.CubicBezierCurve3(curr, c1, c2, end));
        curr = end;
      }
      tubes.push(new THREE.TubeGeometry(path, 36, radius, 8, true));
      continue;
    }

    for (const seg of chain.segs) {
      if (seg.kind === "line") {
        const end = to3(seg.to, scale, z);
        if (curr.distanceTo(end) > 0.001) {
          tubes.push(new THREE.TubeGeometry(new THREE.LineCurve3(curr, end), 4, radius, 8, false));
          addJoint(end);
        }
        curr = end;
      } else {
        const c1 = to3(seg.c1, scale, z);
        const c2 = to3(seg.c2, scale, z);
        const end = to3(seg.to, scale, z);
        tubes.push(new THREE.TubeGeometry(new THREE.CubicBezierCurve3(curr, c1, c2, end), 16, radius, 8, false));
        addJoint(end);
        curr = end;
      }
    }
  }

  return { tubes, joints };
}

function buildElementLines(chains: StrokeChain[], scale: number, z: number): THREE.BufferGeometry {
  const verts: number[] = [];
  for (const chain of chains) {
    let curr = to3(chain.start, scale, z);
    const first = curr;
    for (const seg of chain.segs) {
      const next = to3(seg.to, scale, z);
      verts.push(curr.x, curr.y, curr.z, next.x, next.y, next.z);
      curr = next;
    }
    if (chain.closed) {
      verts.push(curr.x, curr.y, curr.z, first.x, first.y, first.z);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  return g;
}

function buildEclipticTicks(radius: number): THREE.BufferGeometry {
  const verts: number[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI * 2) / 12;
    const major = i % 3 === 0;
    const r0 = radius - (major ? 0.075 : 0.045);
    const r1 = radius + (major ? 0.045 : 0.025);
    verts.push(
      Math.cos(a) * r0, Math.sin(a) * r0, 0,
      Math.cos(a) * r1, Math.sin(a) * r1, 0,
    );
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
  return g;
}

function PlanetBody({
  planet,
  radius,
  color,
  accent,
  intensity,
  light,
  mp,
  scale = 1,
}: {
  planet: PlanetId;
  radius: number;
  color: string;
  accent: string;
  intensity: number;
  light: boolean;
  mp: { metalness: number; roughness: number };
  scale?: number;
}) {
  const rBase =
    planet === "sun"
      ? 0.068
      : planet === "jupiter"
        ? 0.064
        : planet === "saturn"
          ? 0.054
          : planet === "moon"
            ? 0.056
            : 0.048;
  const r = rBase * scale;

  return (
    <group position={[radius, 0, 0]}>
      <mesh>
        <sphereGeometry args={[r, 16, 16]} />
        <meshStandardMaterial
          color={accent}
          emissive={color}
          emissiveIntensity={light ? 0 : 2.1 * intensity}
          {...mp}
        />
      </mesh>
      {planet === "saturn" && (
        <mesh rotation={[1.05, 0.3, 0]}>
          <torusGeometry args={[r * 1.95, 0.008 * scale, 6, 32]} />
          <meshStandardMaterial
            color={accent}
            emissive={color}
            emissiveIntensity={light ? 0 : 1.4 * intensity}
            transparent
            opacity={0.85}
            {...mp}
          />
        </mesh>
      )}
      {planet === "uranus" && (
        <mesh rotation={[0.15, 1.4, 0]}>
          <torusGeometry args={[r * 1.85, 0.005 * scale, 6, 28]} />
          <meshBasicMaterial color={accent} transparent opacity={0.65} />
        </mesh>
      )}
      {planet === "sun" && (
        <mesh rotation={[0.4, 0.4, 0]}>
          <torusGeometry args={[r * 1.65, 0.004 * scale, 6, 28]} />
          <meshBasicMaterial color={accent} transparent opacity={0.55} />
        </mesh>
      )}
      {planet === "moon" && (
        <mesh position={[r * 0.42, 0, r * 0.25]}>
          <sphereGeometry args={[r * 0.82, 12, 12]} />
          <meshBasicMaterial color={light ? "#F4F2EC" : "#06060A"} />
        </mesh>
      )}
      {planet === "jupiter" && (
        <mesh rotation={[Math.PI / 2, 0.2, 0]}>
          <torusGeometry args={[r * 1.28, 0.005 * scale, 6, 28]} />
          <meshBasicMaterial color={accent} transparent opacity={0.45} />
        </mesh>
      )}
    </group>
  );
}

interface TotemProps {
  slug: string;
  color: string;
  intensity: number;
  light: boolean;
}

function ArmillaryTotem({ slug, color, intensity, light }: TotemProps) {
  const group = useRef<THREE.Group>(null);
  const ecliptic = useRef<THREE.Group>(null);
  const meridian = useRef<THREE.Mesh>(null);
  const rulerOrbit = useRef<THREE.Group>(null);
  const modernOrbit = useRef<THREE.Group>(null);
  const starRefs = useRef<(THREE.Mesh | null)[]>([]);

  const sign = getAstrologyBySlug(slug);
  const element = sign?.element ?? "fire";
  const order = sign?.order ?? 1;
  const rulers = rulersForSign(slug) ?? { traditional: "sun" as PlanetId };
  const motion = ELEMENT_MOTION[element];
  const accent = bloomAccent(color, light);
  const mp = materialParams(light);
  const asterism = asterismFor(slug);

  const { tubes, joints } = useMemo(() => {
    const chains = ZODIAC_SIGILS[slug];
    if (!chains) return { tubes: [], joints: [] };
    return buildSigilGeometry(chains, SIGIL_SCALE, TUBE_R);
  }, [slug]);

  const elementGeo = useMemo(
    () => buildElementLines(ELEMENT_SIGILS[element], ELEMENT_SCALE, -0.22),
    [element],
  );

  const tickGeo = useMemo(() => buildEclipticTicks(ECLIPTIC_R), []);

  const stars = useMemo(() => {
    if (!asterism) return [] as { pos: [number, number, number]; r: number; m: number }[];
    return asterism.points.map((s) => ({
      pos: [
        (s.x - 0.5) * STAR_SCALE,
        -(s.y - 0.5) * STAR_SCALE,
        (s.depth - 0.62) * STAR_ZSPREAD - 0.16,
      ] as [number, number, number],
      r: 0.018 + s.m * 0.026,
      m: s.m,
    }));
  }, [asterism]);

  const starLineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    if (!asterism || stars.length === 0) return g;
    const verts: number[] = [];
    for (const [a, b] of asterism.edges) {
      verts.push(...stars[a].pos, ...stars[b].pos);
    }
    g.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    return g;
  }, [asterism, stars]);

  // Clean up GPU buffers on slug/element change or unmount.
  useEffect(() => {
    return () => {
      for (const t of tubes) t.dispose();
      elementGeo.dispose();
      tickGeo.dispose();
      starLineGeo.dispose();
    };
  }, [tubes, elementGeo, tickGeo, starLineGeo]);

  // Sign's 30° arc angle on the ecliptic ring (Natural Wheel: Aries at π, CCW).
  const houseStartRad = Math.PI - (order - 1) * (Math.PI / 6) - Math.PI / 6;

  useMotionFrame((s) => {
    const t = s.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * motion.sway) * 0.28;
      group.current.rotation.x = Math.sin(t * motion.sway * 0.72) * 0.10;
      group.current.position.y = Math.sin(t * motion.bob) * motion.bobAmp;
    }
    if (ecliptic.current) {
      ecliptic.current.rotation.z = t * motion.ring;
    }
    if (meridian.current) {
      meridian.current.rotation.y = -t * motion.ring * 0.75;
    }
    if (rulerOrbit.current) {
      rulerOrbit.current.rotation.z = t * motion.orbit;
    }
    if (modernOrbit.current) {
      modernOrbit.current.rotation.z = -t * motion.orbit * 0.58 + Math.PI;
    }
    for (let i = 0; i < starRefs.current.length; i++) {
      const mesh = starRefs.current[i];
      if (!mesh) continue;
      const k = 1 + Math.sin(t * motion.twinkle + i * 1.7) * motion.twAmp;
      mesh.scale.setScalar(k);
    }
  });

  if (tubes.length === 0) return null;

  return (
    <group ref={group}>
      {/* 1. Sculpted 3D Traditional Zodiac Sigil (centerpiece) */}
      <group>
        {tubes.map((geo, i) => (
          <mesh key={`t${i}`} geometry={geo}>
            <meshStandardMaterial
              color={light ? color : accent}
              emissive={color}
              emissiveIntensity={light ? 0 : 1.55 * intensity}
              {...mp}
            />
          </mesh>
        ))}
        {joints.map((pos, i) => (
          <mesh key={`j${i}`} position={pos}>
            <sphereGeometry args={[TUBE_R * 1.02, 10, 10]} />
            <meshStandardMaterial
              color={light ? color : accent}
              emissive={color}
              emissiveIntensity={light ? 0 : 1.55 * intensity}
              {...mp}
            />
          </mesh>
        ))}
      </group>

      {/* 2. Alchemical Element Triangle plane behind the sigil */}
      <lineSegments geometry={elementGeo}>
        <lineBasicMaterial
          color={light ? color : accent}
          transparent
          opacity={(light ? 0.42 : 0.34) * intensity}
        />
      </lineSegments>

      {/* 3. Celestial Armillary — 23.4°-oblique ecliptic ring + 12 cusp ticks + 30° house arc */}
      <group rotation={[1.06, 0.24, -0.408]}>
        <group ref={ecliptic}>
          <mesh>
            <torusGeometry args={[ECLIPTIC_R, 0.0065, 8, 96]} />
            <meshBasicMaterial
              color={light ? color : accent}
              transparent
              opacity={(light ? 0.36 : 0.34) * intensity}
            />
          </mesh>
          {/* Highlighted 30° sign sector arc */}
          <mesh rotation={[0, 0, houseStartRad]}>
            <torusGeometry args={[ECLIPTIC_R, 0.017, 8, 20, Math.PI / 6]} />
            <meshStandardMaterial
              color={light ? color : accent}
              emissive={color}
              emissiveIntensity={light ? 0 : 1.7 * intensity}
              {...mp}
            />
          </mesh>
          {/* 12 zodiacal division ticks */}
          <lineSegments geometry={tickGeo}>
            <lineBasicMaterial
              color={light ? color : accent}
              transparent
              opacity={(light ? 0.42 : 0.35) * intensity}
            />
          </lineSegments>
        </group>

        {/* 4. Distinct Ruling Planet orbiting the ecliptic */}
        <group ref={rulerOrbit}>
          <PlanetBody
            planet={rulers.traditional}
            radius={ECLIPTIC_R}
            color={color}
            accent={light ? color : accent}
            intensity={intensity}
            light={light}
            mp={mp}
          />
        </group>

        {/* Optional modern co-ruler on outer counter-orbit (Scorpio/Aquarius/Pisces) */}
        {rulers.modern && (
          <group ref={modernOrbit}>
            <PlanetBody
              planet={rulers.modern}
              radius={ECLIPTIC_R + 0.09}
              color={color}
              accent={light ? color : accent}
              intensity={intensity * 0.78}
              light={light}
              mp={mp}
              scale={0.72}
            />
          </group>
        )}
      </group>

      {/* Secondary fine meridian ring for armillary depth */}
      <mesh ref={meridian} rotation={[0.42, -0.78, 0.22]}>
        <torusGeometry args={[0.96, 0.004, 8, 84]} />
        <meshBasicMaterial
          color={light ? color : accent}
          transparent
          opacity={(light ? 0.16 : 0.15) * intensity}
        />
      </mesh>

      {/* 5. Astronomically faithful 3D constellation backdrop with real depth */}
      {stars.length > 0 && (
        <group>
          <lineSegments geometry={starLineGeo}>
            <lineBasicMaterial
              color={light ? color : accent}
              transparent
              opacity={(light ? 0.22 : 0.16) * intensity}
            />
          </lineSegments>
          {stars.map((s, i) => (
            <mesh
              key={`st${i}`}
              position={s.pos}
              ref={(el) => {
                starRefs.current[i] = el;
              }}
            >
              <sphereGeometry args={[s.r, 10, 10]} />
              <meshStandardMaterial
                color={light ? color : accent}
                emissive={color}
                emissiveIntensity={light ? 0 : (0.7 + s.m * 0.8) * intensity}
                transparent
                opacity={light ? 0.55 + s.m * 0.35 : 0.7 + s.m * 0.3}
                {...mp}
              />
            </mesh>
          ))}
        </group>
      )}

      {!light && (
        <pointLight color={color} position={[0, 0.3, 1.4]} intensity={1.3 * intensity} distance={5} decay={2} />
      )}
    </group>
  );
}

export default function AstrologyTotemCanvas({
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
        camera={{ position: [0, 0, 3.65], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
        dpr={[1, 1.5]}
      >
        {light ? (
          <>
            <ambientLight intensity={0.68} />
            <directionalLight position={[2, 3, 2]} intensity={0.45} color="#FFFFFF" />
          </>
        ) : (
          <>
            <ambientLight intensity={0.08} />
            <directionalLight position={[2, 3, 2]} intensity={0.22} color="#B8C4E0" />
            <directionalLight position={[-1, -2, 1]} intensity={0.1} color="#7C8CB0" />
          </>
        )}
        <ArmillaryTotem slug={slug} color={color} intensity={intensity} light={light} />
        {!light && (
          <EffectComposer>
            <Bloom
              intensity={isHovered ? 0.85 : 0.55}
              luminanceThreshold={0.2}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}
