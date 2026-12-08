"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { LayerId } from "@/data/portfolio";
import type { ColorScheme } from "@/lib/theme";

interface Hero3DCubeProps {
  activeLayer: LayerId | "all";
  onSelectLayer: (layer: LayerId) => void;
  isPaused: boolean;
  theme: ColorScheme;
}

interface SlabConfig {
  id: LayerId;
  baseY: number;
  darkColor: string;
  lightColor: string;
  edgeDark: string;
  edgeLight: string;
}

const SLABS: SlabConfig[] = [
  {
    id: "frontend",
    baseY: 0.72,
    darkColor: "#6366f1",
    lightColor: "#4f46e5",
    edgeDark: "#a5b4fc",
    edgeLight: "#818cf8",
  },
  {
    id: "api",
    baseY: 0,
    darkColor: "#06b6d4",
    lightColor: "#0891b2",
    edgeDark: "#67e8f9",
    edgeLight: "#22d3ee",
  },
  {
    id: "data",
    baseY: -0.72,
    darkColor: "#10b981",
    lightColor: "#059669",
    edgeDark: "#6ee7b7",
    edgeLight: "#34d399",
  },
];

function FullStackCubeScene({
  activeLayer,
  onSelectLayer,
  isPaused,
  theme,
  prefersReducedMotion,
}: Hero3DCubeProps & { prefersReducedMotion: boolean }) {
  const rootRef = useRef<THREE.Group>(null);
  const slabRefs = useRef<Record<LayerId, THREE.Group | null>>({
    frontend: null,
    api: null,
    data: null,
  });
  const [hoveredCanvas, setHoveredCanvas] = useState(false);
  const [hoveredSlab, setHoveredSlab] = useState<LayerId | null>(null);

  const slabGeometry = useMemo(() => new RoundedBoxGeometry(2.45, 0.34, 2.45, 4, 0.08), []);
  const edgeGeometry = useMemo(() => new THREE.EdgesGeometry(slabGeometry, 20), [slabGeometry]);
  const pillarGeometry = useMemo(() => new THREE.CylinderGeometry(0.032, 0.032, 1.45, 12), []);

  useEffect(() => {
    return () => {
      slabGeometry.dispose();
      edgeGeometry.dispose();
      pillarGeometry.dispose();
    };
  }, [slabGeometry, edgeGeometry, pillarGeometry]);

  const isStatic = isPaused || prefersReducedMotion;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const root = rootRef.current;
    if (!root) return;

    const pointerX = state.pointer.x;
    const pointerY = state.pointer.y;

    const targetRotX = isStatic ? 0.38 : 0.38 - pointerY * 0.22;
    const targetRotY = isStatic
      ? -0.58
      : -0.58 + pointerX * 0.35 + Math.sin(state.clock.elapsedTime * 0.45) * 0.14;

    root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetRotX, dt * 4.5);
    root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetRotY, dt * 4.5);

    const isExpanded = hoveredCanvas || activeLayer !== "all";
    const spread = isExpanded ? 1.32 : 1.0;

    SLABS.forEach((slab, idx) => {
      const group = slabRefs.current[slab.id];
      if (!group) return;

      const isSelected = activeLayer === slab.id || hoveredSlab === slab.id;
      const idleBob = isStatic
        ? 0
        : Math.sin(state.clock.elapsedTime * 1.35 + idx * 0.9) * 0.035;

      const targetY =
        slab.baseY * spread + (isSelected && activeLayer === slab.id ? 0.08 : 0) + idleBob;
      const targetScale = isSelected ? 1.045 : activeLayer === "all" ? 1 : 0.96;

      group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, dt * 7);
      group.scale.x = THREE.MathUtils.lerp(group.scale.x, targetScale, dt * 7);
      group.scale.z = THREE.MathUtils.lerp(group.scale.z, targetScale, dt * 7);
    });
  });

  const pillarColor = theme === "dark" ? "#94a3b8" : "#64748b";

  return (
    <group
      ref={rootRef}
      rotation={[0.38, -0.58, 0]}
      onPointerOver={() => setHoveredCanvas(true)}
      onPointerOut={() => {
        setHoveredCanvas(false);
        setHoveredSlab(null);
      }}
    >
      {/* Vertical corner data conduits connecting the 3 layers */}
      {[
        [-0.9, -0.9],
        [0.9, -0.9],
        [-0.9, 0.9],
        [0.9, 0.9],
      ].map(([x, z], idx) => (
        <mesh key={idx} geometry={pillarGeometry} position={[x, 0, z]}>
          <meshStandardMaterial
            color={pillarColor}
            transparent
            opacity={theme === "dark" ? 0.28 : 0.35}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
      ))}

      {SLABS.map((slab) => {
        const isActive = activeLayer === slab.id;
        const isDimmed = activeLayer !== "all" && !isActive;
        const color = theme === "dark" ? slab.darkColor : slab.lightColor;
        const edgeColor = theme === "dark" ? slab.edgeDark : slab.edgeLight;

        return (
          <group
            key={slab.id}
            ref={(el) => {
              slabRefs.current[slab.id] = el;
            }}
            position={[0, slab.baseY, 0]}
          >
            <mesh
              geometry={slabGeometry}
              onClick={(e) => {
                e.stopPropagation();
                onSelectLayer(slab.id);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                setHoveredSlab(slab.id);
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                setHoveredSlab(null);
                document.body.style.cursor = "auto";
              }}
            >
              <meshPhysicalMaterial
                color={color}
                transparent
                opacity={isDimmed ? 0.38 : theme === "dark" ? 0.78 : 0.84}
                roughness={0.22}
                metalness={0.18}
                clearcoat={0.9}
                clearcoatRoughness={0.15}
                emissive={color}
                emissiveIntensity={isActive ? 0.35 : 0.08}
              />
            </mesh>

            <lineSegments geometry={edgeGeometry}>
              <lineBasicMaterial
                color={edgeColor}
                transparent
                opacity={isDimmed ? 0.2 : isActive ? 0.95 : 0.55}
              />
            </lineSegments>
          </group>
        );
      })}
    </group>
  );
}

export function Hero3DCube({
  activeLayer,
  onSelectLayer,
  isPaused,
  theme,
}: Hero3DCubeProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.cursor = "auto";
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.25, 5.1], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <ambientLight intensity={theme === "dark" ? 0.75 : 1.05} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={theme === "dark" ? 1.8 : 2.1}
        color="#ffffff"
      />
      <pointLight
        position={[-4, -2, 3]}
        intensity={theme === "dark" ? 1.4 : 0.9}
        color="#38bdf8"
      />
      <FullStackCubeScene
        activeLayer={activeLayer}
        onSelectLayer={onSelectLayer}
        isPaused={isPaused}
        theme={theme}
        prefersReducedMotion={prefersReducedMotion}
      />
    </Canvas>
  );
}
