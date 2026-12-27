"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SceneViewport } from "./SceneViewport";
import { PipelineFallback } from "./SceneFallbacks";

interface PipelineRigProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

/**
 * Scroll-driven 5-stage 3D transformation pipeline:
 * 0.0-0.2: IDEA (core glowing seed sphere)
 * 0.2-0.4: DESIGN (wireframe structural grid expands)
 * 0.4-0.6: DEVELOPMENT (modular UI blocks assemble around core)
 * 0.6-0.8: INTELLIGENCE (orbital neural ring & node links connect)
 * 0.8-1.0: REAL-WORLD SOLUTION (complete illuminated precision cube product)
 */
function PipelineRig({ progressRef, reducedMotion }: PipelineRigProps) {
  const rootRef = useRef<THREE.Group>(null);
  const seedRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const partsRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);

  const offsets = useMemo<[number, number, number][]>(
    () => [
      [-1.05, 0.72, 0.25],
      [1.05, 0.72, -0.25],
      [-1.05, -0.72, -0.25],
      [1.05, -0.72, 0.25],
      [0, 0.95, -0.4],
      [0, -0.95, 0.4],
    ],
    []
  );

  useFrame((state, rawDelta) => {
    const d = Math.min(rawDelta, 0.05);
    const p = Math.max(0, Math.min(1, progressRef.current));
    const t = reducedMotion ? 0.5 : state.clock.getElapsedTime();

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        p * Math.PI * 1.45 + Math.sin(t * 0.35) * 0.12,
        0.06
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        0.22 + (p - 0.5) * 0.3,
        0.06
      );
    }

    // Stage 1: Seed core
    if (seedRef.current) {
      const s = 0.65 + Math.sin(Math.min(1, p * 2.5) * Math.PI * 0.5) * 0.45;
      seedRef.current.scale.setScalar(s * (1 + Math.sin(t * 2.1) * 0.04));
    }

    // Stage 2: Wireframe blueprint forms
    if (wireRef.current) {
      const wireAmt = THREE.MathUtils.clamp((p - 0.12) / 0.25, 0, 1);
      wireRef.current.scale.setScalar(0.5 + wireAmt * 0.85);
      (wireRef.current.material as THREE.MeshBasicMaterial).opacity =
        0.12 + wireAmt * 0.52;
    }

    // Stage 3: Components assemble inward from exploded offsets
    if (partsRef.current) {
      const asm = THREE.MathUtils.clamp((p - 0.32) / 0.32, 0, 1);
      const ease = 1 - Math.pow(1 - asm, 3);
      partsRef.current.children.forEach((child, idx) => {
        const [ox, oy, oz] = offsets[idx];
        const spread = 1.6 - ease * 1.05;
        child.position.set(ox * spread, oy * spread, oz * spread);
        child.scale.setScalar(0.2 + ease * 0.8);
      });
    }

    // Stage 4: Intelligence rings connect
    const intel = THREE.MathUtils.clamp((p - 0.55) / 0.25, 0, 1);
    if (ringARef.current) {
      ringARef.current.scale.setScalar(0.4 + intel * 0.9);
      (ringARef.current.material as THREE.MeshBasicMaterial).opacity =
        intel * 0.75;
      if (!reducedMotion) ringARef.current.rotation.z += d * (0.2 + intel * 0.45);
    }
    if (ringBRef.current) {
      ringBRef.current.scale.setScalar(0.35 + intel * 0.95);
      (ringBRef.current.material as THREE.MeshBasicMaterial).opacity =
        intel * 0.48;
      if (!reducedMotion) ringBRef.current.rotation.x -= d * (0.15 + intel * 0.35);
    }

    // Stage 5: Real-world product shell locks in
    if (shellRef.current) {
      const finalAmt = THREE.MathUtils.clamp((p - 0.78) / 0.22, 0, 1);
      shellRef.current.scale.setScalar(0.75 + finalAmt * 0.42);
      (shellRef.current.material as THREE.MeshBasicMaterial).opacity =
        finalAmt * 0.48;
    }
  });

  return (
    <>
      <color attach="background" args={["#0B0F17"]} />
      <ambientLight intensity={0.5} color="#D8E8FF" />
      <directionalLight position={[5, 6, 5]} intensity={1.7} color="#F5F8FF" />
      <pointLight position={[0, 0, 2]} intensity={10} distance={10} color="#00D9FF" />

      <group ref={rootRef}>
        {/* Stage 1: Idea Seed */}
        <mesh ref={seedRef}>
          <icosahedronGeometry args={[0.42, 1]} />
          <meshStandardMaterial
            color="#087FFF"
            emissive="#00D9FF"
            emissiveIntensity={0.65}
            metalness={0.55}
            roughness={0.22}
          />
        </mesh>

        {/* Stage 2: Design Wireframe Blueprint */}
        <mesh ref={wireRef}>
          <boxGeometry args={[1.45, 1.45, 1.45]} />
          <meshBasicMaterial
            color="#00D9FF"
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Stage 3: Assembling Engineering Components */}
        <group ref={partsRef}>
          {offsets.map((_, idx) => (
            <RoundedBox key={idx} args={[0.46, 0.32, 0.22]} radius={0.03}>
              <meshStandardMaterial
                color={idx % 2 === 0 ? "#10233F" : "#0B1628"}
                emissive={idx % 2 === 0 ? "#087FFF" : "#00D9FF"}
                emissiveIntensity={0.25}
                metalness={0.75}
                roughness={0.25}
              />
            </RoundedBox>
          ))}
        </group>

        {/* Stage 4: Connected Intelligence Rings */}
        <mesh ref={ringARef} rotation={[Math.PI * 0.38, 0.25, 0]}>
          <torusGeometry args={[1.52, 0.015, 10, 96]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-Math.PI * 0.4, 0.55, 0]}>
          <torusGeometry args={[1.76, 0.012, 10, 96]} />
          <meshBasicMaterial color="#087FFF" transparent opacity={0} />
        </mesh>

        {/* Stage 5: Completed Solution Frame */}
        <mesh ref={shellRef}>
          <octahedronGeometry args={[1.85, 0]} />
          <meshBasicMaterial
            color="#F5F8FF"
            wireframe
            transparent
            opacity={0}
          />
        </mesh>
      </group>
    </>
  );
}

export default function PipelineScene({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  return (
    <SceneViewport className="h-full w-full" fallback={<PipelineFallback />}>
      {({ active, dpr, reducedMotion }) => (
        <Canvas
          dpr={dpr}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 5.4], fov: 42 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: "high-performance",
          }}
          className="h-full w-full"
        >
          <PipelineRig progressRef={progressRef} reducedMotion={reducedMotion} />
        </Canvas>
      )}
    </SceneViewport>
  );
}
