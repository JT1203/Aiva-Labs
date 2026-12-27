"use client";

import { useRef } from "react";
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
  reducedMotion: boolean;
}

function EarthRig({
  selectedHubId,
  hoveredHubId,
  onSelectHub,
  onHoverHub,
  scrollProgressRef,
  mouseRef,
  segments,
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

  return (
    <>
      <color attach="background" args={["#0E0E11"]} />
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
    <SceneViewport
      eager
      className="h-full w-full"
      fallback={<EarthFallback />}
    >
      {({ active, dpr, sphereSegments, reducedMotion }) => (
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
            reducedMotion={reducedMotion}
          />
        </Canvas>
      )}
    </SceneViewport>
  );
}
