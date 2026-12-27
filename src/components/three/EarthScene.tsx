"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { NetworkHub } from "@/data/site";
import { Earth } from "./Earth";
import { NetworkConnections } from "./NetworkConnections";
import { SceneViewport } from "./SceneViewport";
import { EarthFallback } from "./SceneFallbacks";

interface EarthRigProps {
  selectedHubId: string | null;
  hoveredHubId: string | null;
  onSelectHub: (hub: NetworkHub) => void;
  onHoverHub: (hubId: string | null) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  segments: number;
  particleScale: number;
  reducedMotion: boolean;
}

function HeroParticles({
  count,
  mouseRef,
}: {
  count: number;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cBlue = new THREE.Color("#087FFF");
    const cCyan = new THREE.Color("#00D9FF");
    const cIce = new THREE.Color("#D8E8FF");

    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const r = 3.2 + rand() * 7.5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 1.5;

      const pick = rand();
      const c = pick > 0.7 ? cCyan : pick > 0.35 ? cBlue : cIce;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, rawDelta) => {
    if (!ref.current) return;
    ref.current.rotation.y += Math.min(rawDelta, 0.05) * 0.014;
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      mouseRef.current.x * 0.32,
      0.04
    );
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      -mouseRef.current.y * 0.22,
      0.04
    );
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.48}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function FloatingGeos({
  xOffset,
  reducedMotion,
}: {
  xOffset: number;
  reducedMotion: boolean;
}) {
  const octaRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }, rawDelta) => {
    if (reducedMotion) return;
    const d = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();
    if (octaRef.current) {
      octaRef.current.rotation.y += d * 0.2;
      octaRef.current.rotation.x += d * 0.1;
      octaRef.current.position.y = 1.65 + Math.sin(t * 0.7) * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += d * 0.08;
    }
  });

  return (
    <group position={[xOffset, 0, 0]}>
      <mesh ref={octaRef} position={[-2.4, 1.65, -0.6]}>
        <octahedronGeometry args={[0.38, 0]} />
        <meshBasicMaterial color="#00D9FF" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh ref={ringRef} rotation={[Math.PI * 0.42, 0.24, 0]}>
        <torusGeometry args={[2.65, 0.006, 8, 96]} />
        <meshBasicMaterial color="#087FFF" transparent opacity={0.28} depthWrite={false} />
      </mesh>
    </group>
  );
}

function EarthRig({
  selectedHubId,
  hoveredHubId,
  onSelectHub,
  onHoverHub,
  scrollProgressRef,
  mouseRef,
  segments,
  particleScale,
  reducedMotion,
}: EarthRigProps) {
  const globeRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const baseRotY = useRef(-2.78);
  const targetTiltX = useRef(0.28);

  const isCompact = size.width < 960;
  const xOffset = isCompact ? 0 : 1.55;
  const yOffset = isCompact ? -0.3 : 0.0;
  const baseZ = isCompact ? 6.6 : 5.4;

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const sp = scrollProgressRef.current;
    const vel = typeof window !== "undefined" ? (window.__lenisVelocity ?? 0) : 0;

    if (globeRef.current) {
      if (!reducedMotion && !hoveredHubId) {
        baseRotY.current += delta * (0.055 + Math.min(0.4, Math.abs(vel) * 0.02));
      }

      const targetRotY = baseRotY.current + mouseRef.current.x * 0.28 + sp * 1.15;
      const targetRotX =
        targetTiltX.current + mouseRef.current.y * 0.16 + sp * 0.36;
      const targetRotZ = -0.08 + Math.max(-0.12, Math.min(0.12, vel * 0.01));

      globeRef.current.rotation.y = THREE.MathUtils.lerp(
        globeRef.current.rotation.y,
        targetRotY,
        0.05
      );
      globeRef.current.rotation.x = THREE.MathUtils.lerp(
        globeRef.current.rotation.x,
        targetRotX,
        0.05
      );
      globeRef.current.rotation.z = THREE.MathUtils.lerp(
        globeRef.current.rotation.z,
        targetRotZ,
        0.05
      );
      globeRef.current.position.y = THREE.MathUtils.lerp(
        globeRef.current.position.y,
        yOffset + sp * 0.65,
        0.055
      );
      globeRef.current.position.x = THREE.MathUtils.lerp(
        globeRef.current.position.x,
        xOffset - sp * 0.45,
        0.055
      );
    }

    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      baseZ + sp * 1.4,
      0.055
    );
  });

  const particleCount = Math.max(90, Math.round(240 * particleScale));

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <HeroParticles count={particleCount} mouseRef={mouseRef} />
      <FloatingGeos xOffset={xOffset} reducedMotion={reducedMotion} />

      <group
        ref={globeRef}
        position={[xOffset, yOffset, 0]}
        rotation={[0.28, -2.78, -0.08]}
      >
        <Earth radius={2.15} segments={segments} />
        <NetworkConnections
          radius={2.15}
          selectedHubId={selectedHubId}
          hoveredHubId={hoveredHubId}
          onSelectHub={onSelectHub}
          onHoverHub={onHoverHub}
          reducedMotion={reducedMotion}
        />
      </group>
    </>
  );
}

interface EarthSceneProps {
  selectedHubId: string | null;
  hoveredHubId: string | null;
  onSelectHub: (hub: NetworkHub) => void;
  onHoverHub: (hubId: string | null) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

export default function EarthScene({
  selectedHubId,
  hoveredHubId,
  onSelectHub,
  onHoverHub,
  scrollProgressRef,
  mouseRef,
}: EarthSceneProps) {
  return (
    <SceneViewport eager className="h-full w-full" fallback={<EarthFallback />}>
      {({ active, dpr, sphereSegments, particleScale, reducedMotion }) => (
        <Canvas
          dpr={dpr}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 5.4], fov: 44, near: 0.1, far: 100 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
            });
          }}
          className="h-full w-full"
        >
          <EarthRig
            selectedHubId={selectedHubId}
            hoveredHubId={hoveredHubId}
            onSelectHub={onSelectHub}
            onHoverHub={onHoverHub}
            scrollProgressRef={scrollProgressRef}
            mouseRef={mouseRef}
            segments={sphereSegments}
            particleScale={particleScale}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      )}
    </SceneViewport>
  );
}
