"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { NetworkHub } from "@/data/site";
import { Earth } from "./Earth";
import { NetworkConnections } from "./NetworkConnections";
import { SceneViewport } from "./SceneViewport";

interface EarthRigProps {
  selectedHubId: string | null;
  hoveredHubId: string | null;
  onSelectHub: (hub: NetworkHub) => void;
  onHoverHub: (hubId: string | null) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  segments: number;
  highRes: boolean;
  particleScale: number;
  reducedMotion: boolean;
}

function buildStarGeometry(count: number): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const cWhite = new THREE.Color("#D8EAFF");
  const cCyan = new THREE.Color("#56DCFF");
  const cBlue = new THREE.Color("#2D7BFF");

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    const r = 9 + rand() * 18;
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    const pick = rand();
    const color = pick > 0.78 ? cCyan : pick > 0.45 ? cBlue : cWhite;
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geo;
}

function Starfield({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const geometry = useMemo(() => buildStarGeometry(count), [count]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.008;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.055}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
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
  highRes,
  particleScale,
  reducedMotion,
}: EarthRigProps) {
  const globeRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const baseRotY = useRef(-2.78); // Starts facing India / Middle East / Europe corridor cleanly!
  const targetTiltX = useRef(0.28);

  const isCompact = size.width < 900;
  const xOffset = isCompact ? 0 : 1.05;
  const yOffset = isCompact ? -0.35 : 0.0;
  const baseZ = isCompact ? 6.8 : 5.65;

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const sp = scrollProgressRef.current;

    if (globeRef.current) {
      // Gentle natural spin unless hovered/selected
      if (!reducedMotion && !hoveredHubId) {
        baseRotY.current += delta * 0.09;
      }

      const targetRotY = baseRotY.current + mouseRef.current.x * 0.36;
      const targetRotX = targetTiltX.current + mouseRef.current.y * 0.22 + sp * 0.28;

      globeRef.current.rotation.y = THREE.MathUtils.lerp(
        globeRef.current.rotation.y,
        targetRotY,
        0.045
      );
      globeRef.current.rotation.x = THREE.MathUtils.lerp(
        globeRef.current.rotation.x,
        targetRotX,
        0.045
      );
      globeRef.current.position.y = THREE.MathUtils.lerp(
        globeRef.current.position.y,
        yOffset + sp * 0.55,
        0.06
      );
      globeRef.current.position.x = THREE.MathUtils.lerp(
        globeRef.current.position.x,
        xOffset,
        0.06
      );
    }

    // Subtle scroll-linked camera pull-back
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      baseZ + sp * 1.3,
      0.06
    );
  });

  const starCount = Math.max(220, Math.round(680 * particleScale));

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <ambientLight intensity={0.42} color="#6AA5FF" />
      <directionalLight position={[6, 4, 5]} intensity={1.85} color="#CBE8FF" />
      <directionalLight position={[-6, -3, -4]} intensity={1.1} color="#087FFF" />
      <pointLight position={[3, 2, 4]} intensity={14} distance={14} color="#00D9FF" />

      <Starfield count={starCount} />

      <group ref={globeRef} position={[xOffset, yOffset, 0]} rotation={[0.28, -2.78, -0.1]}>
        <Earth radius={2.05} segments={segments} highRes={highRes} />
        <NetworkConnections
          radius={2.05}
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

export function EarthFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#05070B]"
    >
      <div className="relative h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] lg:translate-x-[18%] rounded-full border border-[#00D9FF]/30 bg-[radial-gradient(circle_at_35%_30%,#10386B_0%,#081931_42%,#05070B_75%)] shadow-[0_0_120px_rgba(8,127,255,0.28),inset_-24px_-24px_60px_rgba(0,0,0,0.85),inset_12px_12px_40px_rgba(0,217,255,0.22)]">
        <div className="absolute -inset-6 rounded-full border border-[#087FFF]/20 animate-slow-spin" />
        <div className="absolute -inset-12 rounded-full border border-dashed border-[#00D9FF]/15 animate-slow-spin" style={{ animationDirection: "reverse", animationDuration: "42s" }} />
        <span className="absolute left-[48%] top-[44%] h-2.5 w-2.5 rounded-full bg-[#00D9FF] shadow-[0_0_14px_#00D9FF]" />
        <span className="absolute left-[31%] top-[34%] h-1.5 w-1.5 rounded-full bg-[#087FFF]" />
        <span className="absolute left-[68%] top-[52%] h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
      </div>
    </div>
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
      {({ active, dpr, sphereSegments, allowHighResTextures, particleScale, reducedMotion }) => (
        <Canvas
          dpr={dpr}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 5.65], fov: 44, near: 0.1, far: 100 }}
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
            highRes={allowHighResTextures}
            particleScale={particleScale}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      )}
    </SceneViewport>
  );
}
