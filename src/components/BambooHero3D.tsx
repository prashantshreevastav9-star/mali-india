import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
  type ErrorInfo,
  type ReactNode,
} from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Gltf,
  Html,
  Lightformer,
  OrbitControls,
} from '@react-three/drei';
import * as THREE from 'three';
import { Pause, Play, RotateCcw, Sparkles, ArrowRight, X, Eye } from 'lucide-react';
import { ProductPhoto } from './ProductPhoto';

export type HotspotId = 'leaves' | 'water' | 'roots';

interface HotspotData {
  id: HotspotId;
  number: string;
  label: string;
  title: string;
  summary: string;
  actionLabel?: string;
  position3D: [number, number, number];
  position2D: { top: string; left: string };
}

const HOTSPOTS: HotspotData[] = [
  {
    id: 'leaves',
    number: '01',
    label: 'Glossy Leaves',
    title: 'Bright Indirect Light & Organic Leaf Care',
    summary:
      'Keep near an east or north-facing window with filtered daylight. Wipe foliage every 10 days with a damp cotton cloth and mist lightly with diluted cold-pressed neem water once a month.',
    position3D: [0.58, 1.32, 0.24],
    position2D: { top: '26%', left: '66%' },
  },
  {
    id: 'water',
    number: '02',
    label: '1-Inch Water & Pebbles',
    title: 'The 1-Inch RO Water Rule & Algae Prevention',
    summary:
      'Maintain only 1 inch of RO or filtered drinking water covering the white river pebbles—never tap water high in chlorine. Rinse pebbles gently under plain water every 10–14 days without soap.',
    position3D: [-0.74, -0.52, 0.46],
    position2D: { top: '63%', left: '29%' },
  },
  {
    id: 'roots',
    number: '03',
    label: 'Roots & Nutrition',
    title: 'Roots & Pure Organic Nutrition',
    summary:
      'Noticing yellowing stalks, cloudy water, or mushy lower nodes? Skip synthetic blue drops—get a 15-minute live video checkup for exact root trimming and natural revival guidance.',
    actionLabel: 'Book ₹99 Live Plant Checkup',
    position3D: [0.46, -0.92, 0.56],
    position2D: { top: '76%', left: '63%' },
  },
];

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Gracefully switches to 2D apothecary fallback
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface StalkSpec {
  id: string;
  x: number;
  z: number;
  height: number;
  radius: number;
  nodes: number;
  leanX: number;
  leanZ: number;
  shade: string;
  leafSeed: number;
}

interface PebbleSpec {
  id: string;
  pos: [number, number, number];
  scale: [number, number, number];
  rot: [number, number, number];
  color: string;
}

function createCurvedLeafGeometry(): THREE.BufferGeometry {
  const geo = new THREE.PlaneGeometry(0.145, 0.56, 6, 12);
  const pos = geo.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Normalize y from 0 (base) to 1 (tip)
    const t = (y + 0.28) / 0.56;
    // Taper width cleanly into base petiole and sharp botanical apex
    const widthEnvelope = Math.sin(Math.pow(t, 0.68) * Math.PI);
    const taperedX = x * widthEnvelope;
    // Gentle outward botanical arch & slight center midrib crease
    const archZ = -Math.pow(t, 1.85) * 0.22 + Math.abs(taperedX) * 0.16;
    const shiftedY = t * 0.56;

    pos.setXYZ(i, taperedX, shiftedY, archZ);
  }

  geo.computeVertexNormals();
  return geo;
}

function createGlassBowlGeometry(): THREE.LatheGeometry {
  // Thick-walled rounded apothecary bowl profile
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.42, 0.01),
    new THREE.Vector2(0.64, 0.07),
    new THREE.Vector2(0.86, 0.24),
    new THREE.Vector2(0.99, 0.48),
    new THREE.Vector2(1.01, 0.72),
    new THREE.Vector2(0.95, 0.88),
    new THREE.Vector2(0.92, 0.90),
    new THREE.Vector2(0.895, 0.88),
    new THREE.Vector2(0.945, 0.71),
    new THREE.Vector2(0.92, 0.48),
    new THREE.Vector2(0.79, 0.26),
    new THREE.Vector2(0.58, 0.11),
    new THREE.Vector2(0.38, 0.065),
    new THREE.Vector2(0.0, 0.06),
  ];

  const geom = new THREE.LatheGeometry(pts, 56);
  geom.computeVertexNormals();
  return geom;
}

const ProceduralLuckyBamboo: React.FC = () => {
  const canopyRef = useRef<THREE.Group>(null);
  const waterDiscRef = useRef<THREE.Mesh>(null);

  const bowlGeo = useMemo(() => createGlassBowlGeometry(), []);
  const leafGeo = useMemo(() => createCurvedLeafGeometry(), []);

  useEffect(() => {
    return () => {
      bowlGeo.dispose();
      leafGeo.dispose();
    };
  }, [bowlGeo, leafGeo]);

  // Deterministic 3-tier stalk layout (3 center + 7 middle + 9 outer = 19 auspicious stalks)
  const stalks = useMemo<StalkSpec[]>(() => {
    const list: StalkSpec[] = [];
    const shades = ['#145B37', '#1C6E44', '#0F4D2E', '#22754A'];

    // Tier 1: Center Crown (3 tall stalks)
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.3;
      list.push({
        id: `t1-${i}`,
        x: Math.cos(a) * 0.085,
        z: Math.sin(a) * 0.085,
        height: 2.28 + (i % 2) * 0.12,
        radius: 0.066,
        nodes: 5,
        leanX: Math.sin(a) * 0.02,
        leanZ: -Math.cos(a) * 0.02,
        shade: shades[i % shades.length],
        leafSeed: i * 1.4,
      });
    }

    // Tier 2: Middle Ring (7 medium stalks)
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.15;
      list.push({
        id: `t2-${i}`,
        x: Math.cos(a) * 0.235,
        z: Math.sin(a) * 0.235,
        height: 1.66 + (i % 3) * 0.07,
        radius: 0.061,
        nodes: 4,
        leanX: Math.sin(a) * 0.035,
        leanZ: -Math.cos(a) * 0.035,
        shade: shades[(i + 1) % shades.length],
        leafSeed: i * 0.9 + 2.1,
      });
    }

    // Tier 3: Outer Collar (9 outer stalks)
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      list.push({
        id: `t3-${i}`,
        x: Math.cos(a) * 0.39,
        z: Math.sin(a) * 0.39,
        height: 1.18 + (i % 3) * 0.055,
        radius: 0.056,
        nodes: 3,
        leanX: Math.sin(a) * 0.045,
        leanZ: -Math.cos(a) * 0.045,
        shade: shades[(i + 2) % shades.length],
        leafSeed: i * 1.1 + 4.3,
      });
    }

    return list;
  }, []);

  // Deterministic river pebbles inside bowl
  const pebbles = useMemo<PebbleSpec[]>(() => {
    const palette = ['#F4F0E7', '#EAE4D6', '#DDD6C5', '#F7F4EC', '#E3DDD0'];
    const items: PebbleSpec[] = [];
    const total = 38;

    for (let i = 0; i < total; i++) {
      const goldenAngle = i * 2.39996;
      const radial = 0.24 + Math.sqrt(i / total) * 0.56;
      const layerY = i < 16 ? -0.92 : -0.82;
      const rx = Math.cos(goldenAngle) * radial;
      const rz = Math.sin(goldenAngle) * radial;

      // Skip pebbles dead-center where inner stalks stand tightly
      if (radial < 0.28 && i < 8) continue;

      const sx = 0.14 + ((i * 7) % 9) * 0.011;
      const sy = 0.065 + ((i * 3) % 5) * 0.008;
      const sz = 0.12 + ((i * 5) % 8) * 0.011;

      items.push({
        id: `pebble-${i}`,
        pos: [rx, layerY + (i % 3) * 0.018, rz],
        scale: [sx, sy, sz],
        rot: [(i % 4) * 0.2, goldenAngle, ((i + 2) % 3) * 0.15],
        color: palette[i % palette.length],
      });
    }
    return items;
  }, []);

  const teakSlats = useMemo(() => {
    const count = 7;
    return Array.from({ length: count }, (_, idx) => {
      const z = -0.69 + idx * 0.23;
      return { id: `slat-${idx}`, z };
    });
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (canopyRef.current) {
      canopyRef.current.rotation.z = Math.sin(t * 0.9) * 0.014;
      canopyRef.current.rotation.x = Math.cos(t * 0.7) * 0.01;
    }
    if (waterDiscRef.current) {
      waterDiscRef.current.position.y = -0.685 + Math.sin(t * 1.4) * 0.004;
      waterDiscRef.current.rotation.y = t * 0.12;
    }
  });

  const baseY = -0.96;

  return (
    <group position={[0, -0.1, 0]}>
      {/* Slatted Teak-Wood Plinth */}
      <group position={[0, -1.16, 0]}>
        {/* Recessed dark teak core frame */}
        <mesh castShadow receiveShadow position={[0, -0.02, 0]}>
          <boxGeometry args={[2.18, 0.1, 1.56]} />
          <meshStandardMaterial color="#593A23" roughness={0.72} metalness={0.04} />
        </mesh>

        {/* 7 Parallel Teak Wood Slats */}
        {teakSlats.map((slat) => (
          <mesh key={slat.id} castShadow receiveShadow position={[0, 0.055, slat.z]}>
            <boxGeometry args={[2.34, 0.07, 0.18]} />
            <meshStandardMaterial color="#8A5E3B" roughness={0.56} metalness={0.05} />
          </mesh>
        ))}

        {/* Plinth corner feet */}
        {[
          [-0.95, -0.09, -0.64],
          [0.95, -0.09, -0.64],
          [-0.95, -0.09, 0.64],
          [0.95, -0.09, 0.64],
        ].map(([fx, fy, fz], idx) => (
          <mesh key={`foot-${idx}`} castShadow position={[fx, fy, fz]}>
            <cylinderGeometry args={[0.07, 0.06, 0.06, 16]} />
            <meshStandardMaterial color="#4A2E1A" roughness={0.78} />
          </mesh>
        ))}
      </group>

      {/* Smooth Matte White River Pebbles */}
      <group>
        {pebbles.map((p) => (
          <mesh
            key={p.id}
            position={p.pos}
            scale={p.scale}
            rotation={p.rot}
            castShadow
            receiveShadow
          >
            <sphereGeometry args={[1, 16, 12]} />
            <meshStandardMaterial color={p.color} roughness={0.86} metalness={0.01} />
          </mesh>
        ))}
      </group>

      {/* 3-Tier Lucky Bamboo Stalks & Leaf Canopy */}
      <group ref={canopyRef}>
        {stalks.map((s) => {
          const topY = s.height;
          const leafClusterCount = s.height > 2 ? 5 : s.height > 1.5 ? 4 : 3;

          return (
            <group
              key={s.id}
              position={[s.x, baseY, s.z]}
              rotation={[s.leanX, 0, s.leanZ]}
            >
              {/* Main Bamboo Stalk Shaft */}
              <mesh castShadow receiveShadow position={[0, s.height / 2, 0]}>
                <cylinderGeometry args={[s.radius * 0.94, s.radius, s.height, 18]} />
                <meshPhysicalMaterial
                  color={s.shade}
                  roughness={0.32}
                  clearcoat={0.35}
                  clearcoatRoughness={0.28}
                />
              </mesh>

              {/* Top Wax Seal Cap */}
              <mesh position={[0, topY + 0.006, 0]}>
                <cylinderGeometry args={[s.radius * 0.92, s.radius * 0.94, 0.016, 16]} />
                <meshStandardMaterial color="#2E7D51" roughness={0.45} />
              </mesh>

              {/* Bamboo Nodal Joint Rings */}
              {Array.from({ length: s.nodes }, (_, ni) => {
                const ny = ((ni + 1) / (s.nodes + 0.5)) * s.height;
                return (
                  <mesh
                    key={`${s.id}-node-${ni}`}
                    position={[0, ny, 0]}
                    rotation={[Math.PI / 2, 0, 0]}
                  >
                    <torusGeometry args={[s.radius * 1.01, 0.0085, 8, 20]} />
                    <meshStandardMaterial color="#3B915E" roughness={0.45} />
                  </mesh>
                );
              })}

              {/* Sprouting Side Shoot + Glossy Leaf Fan */}
              <group position={[0, topY - 0.14, 0]} rotation={[0, s.leafSeed, 0]}>
                <mesh position={[0.04, 0.06, 0]} rotation={[0, 0, -0.35]}>
                  <cylinderGeometry args={[0.016, 0.022, 0.14, 10]} />
                  <meshStandardMaterial color="#2B7D4F" roughness={0.35} />
                </mesh>

                {Array.from({ length: leafClusterCount }, (_, li) => {
                  const angleY = (li / leafClusterCount) * Math.PI * 2 + s.leafSeed;
                  const tiltOut = 0.42 + (li % 2) * 0.24;
                  const leafScale = s.height > 2 ? 1.02 : s.height > 1.5 ? 0.9 : 0.78;
                  return (
                    <mesh
                      key={`${s.id}-leaf-${li}`}
                      geometry={leafGeo}
                      position={[0.04, 0.1, 0]}
                      rotation={[tiltOut, angleY, 0]}
                      scale={leafScale}
                      castShadow
                    >
                      <meshPhysicalMaterial
                        color={li % 2 === 0 ? '#18643D' : '#1E7648'}
                        roughness={0.22}
                        clearcoat={0.55}
                        clearcoatRoughness={0.18}
                        side={THREE.DoubleSide}
                      />
                    </mesh>
                  );
                })}
              </group>
            </group>
          );
        })}

        {/* Refined Crimson Silk Ribbon Accent around middle tier */}
        <group position={[0, -0.1, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <torusGeometry args={[0.452, 0.028, 16, 48]} />
            <meshPhysicalMaterial
              color="#8C1D24"
              roughness={0.32}
              metalness={0.12}
              clearcoat={0.38}
            />
          </mesh>
          {/* Silk Knot & Hanging Tails on front-right */}
          <group position={[0.35, -0.01, 0.31]} rotation={[0, 0.72, 0]}>
            <mesh scale={[1.1, 0.85, 0.9]}>
              <sphereGeometry args={[0.044, 14, 14]} />
              <meshPhysicalMaterial color="#9E222A" roughness={0.28} clearcoat={0.4} />
            </mesh>
            {/* Left bow loop */}
            <mesh position={[-0.065, 0.02, 0]} rotation={[0, 0, 0.4]} scale={[1.2, 0.7, 0.5]}>
              <torusGeometry args={[0.045, 0.016, 10, 22]} />
              <meshPhysicalMaterial color="#8C1D24" roughness={0.3} />
            </mesh>
            {/* Right bow loop */}
            <mesh position={[0.065, 0.02, 0]} rotation={[0, 0, -0.4]} scale={[1.2, 0.7, 0.5]}>
              <torusGeometry args={[0.045, 0.016, 10, 22]} />
              <meshPhysicalMaterial color="#8C1D24" roughness={0.3} />
            </mesh>
            {/* Flowing silk tails */}
            <mesh position={[-0.04, -0.13, 0.02]} rotation={[0.12, 0, -0.22]}>
              <boxGeometry args={[0.036, 0.24, 0.008]} />
              <meshPhysicalMaterial color="#8C1D24" roughness={0.34} />
            </mesh>
            <mesh position={[0.045, -0.15, 0.02]} rotation={[0.14, 0, 0.2]}>
              <boxGeometry args={[0.036, 0.27, 0.008]} />
              <meshPhysicalMaterial color="#7D1820" roughness={0.34} />
            </mesh>
          </group>
        </group>
      </group>

      {/* 1-Inch Translucent Water Layer inside bowl */}
      <group>
        <mesh position={[0, -0.81, 0]}>
          <cylinderGeometry args={[0.88, 0.65, 0.24, 48]} />
          <meshPhysicalMaterial
            color="#D4EAE1"
            transparent
            opacity={0.34}
            roughness={0.07}
            clearcoat={1}
            depthWrite={false}
          />
        </mesh>
        {/* Subtle shimmering water meniscus */}
        <mesh ref={waterDiscRef} position={[0, -0.685, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.89, 48]} />
          <meshPhysicalMaterial
            color="#E5F4EE"
            transparent
            opacity={0.44}
            roughness={0.04}
            metalness={0.08}
            clearcoat={1}
            depthWrite={false}
          />
        </mesh>
        <mesh position={[0, -0.684, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.885, 0.006, 10, 56]} />
          <meshBasicMaterial color="#FFFFFF" transparent opacity={0.45} />
        </mesh>
      </group>

      {/* Crystal-Clear Round Glass Bowl */}
      <group position={[0, -1.035, 0]}>
        <mesh geometry={bowlGeo} renderOrder={2}>
          <meshPhysicalMaterial
            color="#F5FAF7"
            transparent
            opacity={0.27}
            roughness={0.05}
            metalness={0.06}
            reflectivity={0.94}
            clearcoat={1}
            clearcoatRoughness={0.04}
            envMapIntensity={1.55}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
        {/* Polished top glass rim catchlight */}
        <mesh position={[0, 0.895, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={3}>
          <torusGeometry args={[0.92, 0.013, 14, 64]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            transparent
            opacity={0.55}
            roughness={0.04}
            clearcoat={1}
          />
        </mesh>
      </group>
    </group>
  );
};

interface SceneContentProps {
  modelUrl?: string;
  autoRotate: boolean;
  activeHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId) => void;
  controlsRef: React.RefObject<ComponentRef<typeof OrbitControls> | null>;
}

const SceneContent: React.FC<SceneContentProps> = ({
  modelUrl,
  autoRotate,
  activeHotspot,
  onSelectHotspot,
  controlsRef,
}) => {
  return (
    <>
      <ambientLight intensity={0.75} color="#FFFBF2" />
      <directionalLight
        position={[4.5, 6.5, 4.2]}
        intensity={1.65}
        color="#FFF7E8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-4, 3, -3]} intensity={0.65} color="#E6F1EA" />
      <pointLight position={[0, 2.5, 2.5]} intensity={0.45} color="#FFFDF8" />

      {/* 100% self-contained studio Lightformer environment (zero external HDR network fetches) */}
      <Environment resolution={128}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#FFF9EE"
            scale={[6, 4, 1]}
            position={[0, 4, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="circle"
            intensity={1.6}
            color="#F7F5EE"
            scale={[3, 3, 1]}
            position={[-4, 2, 3]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color="#DCEBE2"
            scale={[5, 3, 1]}
            position={[4, 1, -3]}
            target={[0, 0, 0]}
          />
        </group>
      </Environment>

      {modelUrl ? (
        <Suspense fallback={<ProceduralLuckyBamboo />}>
          <Gltf src={modelUrl} position={[0, -1.0, 0]} />
        </Suspense>
      ) : (
        <ProceduralLuckyBamboo />
      )}

      {/* 3 Clickable 3D Botanical Hotspots */}
      {HOTSPOTS.map((spot) => {
        const isActive = activeHotspot === spot.id;
        return (
          <Html
            key={spot.id}
            position={spot.position3D}
            center
            distanceFactor={6.5}
            zIndexRange={[10, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectHotspot(spot.id);
              }}
              aria-label={`Inspect ${spot.label}`}
              className={`group relative flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide transition-all duration-200 backdrop-blur-md whitespace-nowrap ${
                isActive
                  ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                  : 'border-[#DCD6C8] bg-[#F7F5EE]/90 text-[#1C2621] hover:border-[#0C472D] hover:bg-[#F7F5EE]'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                    isActive ? 'bg-[#DF9D26]' : 'bg-[#0C472D]'
                  }`}
                />
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    isActive ? 'bg-[#DF9D26]' : 'bg-[#0C472D]'
                  }`}
                />
              </span>
              <span>{spot.label}</span>
            </button>
          </Html>
        );
      })}

      <ContactShadows
        position={[0, -1.32, 0]}
        opacity={0.32}
        scale={4.8}
        blur={2.4}
        far={2.6}
        color="#1C2621"
      />

      <OrbitControls
        ref={controlsRef}
        target={[0, 0.12, 0]}
        enableZoom={false}
        enablePan={false}
        autoRotate={autoRotate}
        autoRotateSpeed={0.85}
        minPolarAngle={Math.PI * 0.22}
        maxPolarAngle={Math.PI * 0.48}
        enableDamping
        dampingFactor={0.05}
      />
    </>
  );
};

export interface BambooHero3DProps {
  /** Optional path/URL to a custom .glb botanical asset to replace the procedural scene */
  modelUrl?: string;
  onBookCheckup: (prefillIssue?: string) => void;
}

export const BambooHero3D: React.FC<BambooHero3DProps> = ({
  modelUrl,
  onBookCheckup,
}) => {
  const [webGLAvailable] = useState<boolean>(() => detectWebGLSupport());
  const [prefer2DMode, setPrefer2DMode] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeHotspot, setActiveHotspot] = useState<HotspotId | null>(null);
  const controlsRef = useRef<ComponentRef<typeof OrbitControls>>(null);

  const selectedSpot = useMemo(
    () => HOTSPOTS.find((h) => h.id === activeHotspot) ?? null,
    [activeHotspot]
  );

  const handleToggleHotspot = (id: HotspotId) => {
    setActiveHotspot((prev) => (prev === id ? null : id));
  };

  const handleResetView = () => {
    setActiveHotspot(null);
    controlsRef.current?.reset();
    setAutoRotate(true);
  };

  const fallback2DScene = (
    <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
      <div className="relative h-72 w-72 overflow-hidden rounded-t-[150px] rounded-b-3xl border border-[#DCD6C8] bg-[#EDEAE0] sm:h-80 sm:w-80">
        <ProductPhoto
          productId="lucky-bamboo-glass-bowl"
          alt="3-Tier Lucky Bamboo Arrangement"
          fallbackIllustration="lucky-bamboo"
          priority
        />
        {HOTSPOTS.map((spot) => {
          const isActive = activeHotspot === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => handleToggleHotspot(spot.id)}
              style={{ top: spot.position2D.top, left: spot.position2D.left }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'border-[#0C472D] bg-[#0C472D] text-[#F7F5EE]'
                  : 'border-[#DCD6C8] bg-[#F7F5EE]/95 text-[#1C2621] hover:border-[#0C472D]'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-[#DF9D26]" />
              <span>{spot.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const show3D = webGLAvailable && !prefer2DMode;

  return (
    <div className="relative flex flex-col items-center">
      {/* Architectural Warm Linen Arch Container */}
      <div className="relative w-full max-w-[490px] overflow-hidden rounded-t-[240px] rounded-b-3xl border border-[#DCD6C8] bg-gradient-to-b from-[#EDEAE0]/90 via-[#F4F1E8] to-[#F7F5EE]">
        {/* Top subtle apothecary badge */}
        <div className="pointer-events-none absolute top-5 left-1/2 z-10 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD6C8] bg-[#F7F5EE]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#4A5951] backdrop-blur-sm whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-[#DF9D26]" />
            3-Tier Lucky Bamboo Specimen
          </span>
        </div>

        {/* 3D Canvas or Graceful Fallback */}
        <div className="relative h-[400px] sm:h-[465px] w-full">
          {show3D ? (
            <WebGLErrorBoundary fallback={fallback2DScene}>
              <Canvas
                shadows
                dpr={[1, 2]}
                camera={{ position: [0.35, 1.45, 5.95], fov: 36 }}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                onPointerMissed={() => setActiveHotspot(null)}
                className="touch-pan-y cursor-grab active:cursor-grabbing"
              >
                <SceneContent
                  modelUrl={modelUrl}
                  autoRotate={autoRotate}
                  activeHotspot={activeHotspot}
                  onSelectHotspot={handleToggleHotspot}
                  controlsRef={controlsRef}
                />
              </Canvas>
            </WebGLErrorBoundary>
          ) : (
            fallback2DScene
          )}

          {/* Active Hotspot Glassmorphic Care Card */}
          {selectedSpot && (
            <div className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-[#DCD6C8] bg-[#F7F5EE]/92 p-4 backdrop-blur-md transition-all">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#DF9D26]/20 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#1C2621]">
                      SPOT {selectedSpot.number}
                    </span>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#4A5951]">
                      {selectedSpot.label}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-lg font-semibold leading-snug text-[#0C472D]">
                    {selectedSpot.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveHotspot(null)}
                  aria-label="Close botanical tip"
                  className="rounded-full border border-[#DCD6C8] p-1 text-[#4A5951] hover:border-[#0C472D] hover:text-[#0C472D]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </div>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#4A5951]">
                {selectedSpot.summary}
              </p>
              {selectedSpot.actionLabel && (
                <button
                  type="button"
                  onClick={() =>
                    onBookCheckup(
                      'Lucky Bamboo root nutrition, yellow stalks, or indoor RO water care'
                    )
                  }
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#0C472D] px-3.5 py-1.5 text-xs font-medium text-[#F7F5EE] transition-colors hover:bg-[#083521]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#DF9D26]" strokeWidth={1.5} />
                  <span>{selectedSpot.actionLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Clean Controls & Instruction Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCD6C8] bg-[#EDEAE0]/60 px-4 py-2.5 text-[11px] text-[#4A5951]">
          <span className="font-medium">
            {show3D
              ? 'Drag to rotate 360° • Tap dots to inspect'
              : 'Interactive specimen • Tap dots to inspect'}
          </span>

          <div className="flex items-center gap-1.5">
            {show3D && (
              <>
                <button
                  type="button"
                  onClick={() => setAutoRotate((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-2.5 py-1 text-[11px] font-medium text-[#1C2621] transition-colors hover:border-[#0C472D] hover:text-[#0C472D]"
                >
                  {autoRotate ? (
                    <>
                      <Pause className="h-3 w-3" strokeWidth={1.5} />
                      <span>Pause Rotation</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" strokeWidth={1.5} />
                      <span>Resume</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-2.5 py-1 text-[11px] font-medium text-[#1C2621] transition-colors hover:border-[#0C472D] hover:text-[#0C472D]"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                  <span>Reset View</span>
                </button>
              </>
            )}

            {webGLAvailable && (
              <button
                type="button"
                onClick={() => setPrefer2DMode((prev) => !prev)}
                title="Switch between 3D View and Eco 2D Specimen"
                className="inline-flex items-center gap-1 rounded-full border border-[#DCD6C8] bg-[#F7F5EE] px-2.5 py-1 text-[11px] font-medium text-[#4A5951] transition-colors hover:border-[#0C472D] hover:text-[#0C472D]"
              >
                <Eye className="h-3 w-3" strokeWidth={1.5} />
                <span>{prefer2DMode ? '3D View' : '2D Eco'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
