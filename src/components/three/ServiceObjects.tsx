"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { ServiceModuleVariant } from "@/data/experience";
import { SceneViewport } from "./SceneViewport";

function WebAppSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      child.position.z = (idx - 1) * 0.42 + Math.sin(t * 1.1 + idx) * 0.08;
    });
  });

  return (
    <group ref={groupRef} rotation={[0.14, -0.35, 0.04]}>
      {/* Back wireframe architecture frame */}
      <RoundedBox args={[2.55, 1.65, 0.04]} radius={0.08} position={[-0.22, 0.14, -0.45]}>
        <meshPhysicalMaterial
          color="#081C3A"
          transparent
          opacity={0.55}
          metalness={0.4}
          roughness={0.25}
        />
      </RoundedBox>

      {/* Main glass browser window */}
      <group position={[0, 0, 0]}>
        <RoundedBox args={[2.55, 1.65, 0.06]} radius={0.09}>
          <meshPhysicalMaterial
            color="#0B2242"
            emissive="#087FFF"
            emissiveIntensity={0.22}
            transparent
            opacity={0.78}
            metalness={0.55}
            roughness={0.14}
            clearcoat={1}
          />
        </RoundedBox>
        {/* Header bar */}
        <mesh position={[0, 0.64, 0.036]}>
          <boxGeometry args={[2.32, 0.14, 0.015]} />
          <meshBasicMaterial color="#0A3B73" />
        </mesh>
        {/* Window dots */}
        {[-1.02, -0.88, -0.74].map((x, idx) => (
          <mesh key={x} position={[x, 0.64, 0.05]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color={idx === 0 ? "#00D9FF" : "#3A8FFF"} />
          </mesh>
        ))}
        {/* UI blocks */}
        <mesh position={[-0.55, 0.08, 0.04]}>
          <boxGeometry args={[1.1, 0.72, 0.02]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0.28} />
        </mesh>
        <mesh position={[0.62, 0.25, 0.04]}>
          <boxGeometry args={[0.92, 0.34, 0.02]} />
          <meshBasicMaterial color="#087FFF" transparent opacity={0.42} />
        </mesh>
        <mesh position={[0.62, -0.18, 0.04]}>
          <boxGeometry args={[0.92, 0.22, 0.02]} />
          <meshBasicMaterial color="#58DAFF" transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Foreground floating mobile/component glass slab */}
      <group position={[0.92, -0.46, 0.45]}>
        <RoundedBox args={[0.88, 1.18, 0.05]} radius={0.07}>
          <meshPhysicalMaterial
            color="#0B2E58"
            emissive="#00D9FF"
            emissiveIntensity={0.35}
            transparent
            opacity={0.85}
            metalness={0.6}
            roughness={0.12}
          />
        </RoundedBox>
        <mesh position={[0, 0.22, 0.035]}>
          <boxGeometry args={[0.66, 0.42, 0.015]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0.4} />
        </mesh>
        <mesh position={[0, -0.22, 0.035]}>
          <boxGeometry args={[0.66, 0.14, 0.015]} />
          <meshBasicMaterial color="#F5F8FF" transparent opacity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

function AiNeuralSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const outerRef = useRef<THREE.Mesh>(null);
  const satsRef = useRef<THREE.Group>(null);

  const satPositions = useMemo<[number, number, number][]>(
    () => [
      [1.35, 0.42, 0.2],
      [-1.3, 0.55, -0.25],
      [0.45, 1.25, -0.3],
      [-0.75, -1.18, 0.35],
      [1.05, -0.82, 0.4],
      [-0.35, 0.28, 1.32],
    ],
    []
  );

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    const d = Math.min(rawDelta, 0.05);
    if (outerRef.current) {
      outerRef.current.rotation.y += d * 0.28;
      outerRef.current.rotation.x += d * 0.14;
    }
    if (satsRef.current) {
      satsRef.current.rotation.y -= d * 0.35;
      satsRef.current.rotation.z += d * 0.12;
    }
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshBasicMaterial color="#A8F4FF" />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.92, 2]} />
        <meshPhysicalMaterial
          color="#0A2850"
          emissive="#087FFF"
          emissiveIntensity={0.68}
          transparent
          opacity={0.58}
          metalness={0.6}
          roughness={0.18}
        />
      </mesh>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.18, 1]} />
        <meshBasicMaterial
          color="#00D9FF"
          wireframe
          transparent
          opacity={0.62}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <group ref={satsRef}>
        {satPositions.map((pos, idx) => (
          <group key={idx} position={pos}>
            <mesh>
              <sphereGeometry args={[0.095, 16, 16]} />
              <meshStandardMaterial
                color="#00D9FF"
                emissive="#00D9FF"
                emissiveIntensity={1.6}
              />
            </mesh>
          </group>
        ))}
        <mesh rotation={[Math.PI * 0.4, 0.2, 0]}>
          <torusGeometry args={[1.48, 0.01, 10, 96]} />
          <meshBasicMaterial color="#087FFF" transparent opacity={0.45} />
        </mesh>
        <mesh rotation={[-Math.PI * 0.3, 0.7, 0]}>
          <torusGeometry args={[1.62, 0.008, 10, 96]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function AutomationSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);
  const nodesRef = useRef<THREE.Group>(null);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    const d = Math.min(rawDelta, 0.05);
    if (ringA.current) ringA.current.rotation.z += d * 0.55;
    if (ringB.current) ringB.current.rotation.z -= d * 0.4;
    if (ringC.current) ringC.current.rotation.x += d * 0.45;
    if (nodesRef.current) nodesRef.current.rotation.y += d * 0.35;
  });

  return (
    <group rotation={[0.25, -0.2, 0]}>
      <mesh ref={ringA} position={[-0.62, 0.22, 0]}>
        <torusGeometry args={[0.82, 0.11, 16, 48]} />
        <meshPhysicalMaterial
          color="#0F2D54"
          emissive="#087FFF"
          emissiveIntensity={0.42}
          metalness={0.85}
          roughness={0.22}
        />
      </mesh>
      <mesh ref={ringB} position={[0.72, -0.28, 0.18]} rotation={[0.45, 0.3, 0]}>
        <torusGeometry args={[0.66, 0.09, 16, 40]} />
        <meshPhysicalMaterial
          color="#0B3B6B"
          emissive="#00D9FF"
          emissiveIntensity={0.55}
          metalness={0.85}
          roughness={0.18}
        />
      </mesh>
      <mesh ref={ringC} rotation={[Math.PI * 0.5, 0.2, 0]}>
        <torusGeometry args={[1.55, 0.014, 10, 96]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.5} />
      </mesh>
      <group ref={nodesRef}>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.55, 0, Math.sin(angle) * 1.55]}
            >
              <octahedronGeometry args={[0.14, 0]} />
              <meshStandardMaterial
                color="#E4FBFF"
                emissive="#00D9FF"
                emissiveIntensity={1.6}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function UiUxSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const stackRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!stackRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    stackRef.current.children.forEach((child, i) => {
      child.position.y = (i - 1.5) * 0.42 + Math.sin(t * 1.2 + i * 0.8) * 0.08;
    });
  });

  const layers = [
    { w: 2.15, h: 1.4, color: "#071B37", emissive: "#087FFF", op: 0.55 },
    { w: 2.0, h: 1.28, color: "#0B2950", emissive: "#087FFF", op: 0.65 },
    { w: 1.85, h: 1.15, color: "#0D3566", emissive: "#00D9FF", op: 0.72 },
    { w: 1.55, h: 0.92, color: "#144B86", emissive: "#00D9FF", op: 0.82 },
  ];

  return (
    <group ref={stackRef} rotation={[0.68, -0.45, 0.3]}>
      {layers.map((layer, idx) => (
        <group key={idx} position={[0, (idx - 1.5) * 0.42, 0]}>
          <RoundedBox args={[layer.w, layer.h, 0.04]} radius={0.07} rotation={[-Math.PI / 2, 0, 0]}>
            <meshPhysicalMaterial
              color={layer.color}
              emissive={layer.emissive}
              emissiveIntensity={0.28 + idx * 0.1}
              transparent
              opacity={layer.op}
              metalness={0.45}
              roughness={0.14}
              clearcoat={1}
            />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

function CustomSoftwareSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  const cubes = useMemo<[number, number, number, boolean][]>(
    () => [
      [-0.78, 0.78, 0, false],
      [0, 0.78, 0.45, true],
      [0.78, 0.78, -0.35, false],
      [-0.78, 0, 0.45, true],
      [0, 0, 0, true],
      [0.78, 0, 0.35, false],
      [-0.78, -0.78, -0.35, false],
      [0, -0.78, -0.45, false],
      [0.78, -0.78, 0, true],
    ],
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      if (idx < cubes.length) {
        child.position.y = cubes[idx][1] + Math.sin(t * 1.15 + idx * 0.65) * 0.07;
      }
    });
  });

  return (
    <group ref={groupRef} rotation={[0.3, -0.55, 0.08]}>
      {cubes.map(([x, y, z, accent], idx) => (
        <RoundedBox key={idx} args={[0.56, 0.56, 0.56]} radius={0.07} position={[x, y, z]}>
          <meshPhysicalMaterial
            color={accent ? "#0E3C70" : "#0A1E3B"}
            emissive={accent ? "#00D9FF" : "#087FFF"}
            emissiveIntensity={accent ? 0.55 : 0.22}
            metalness={0.75}
            roughness={0.18}
            clearcoat={1}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

function SculptureRig({
  variant,
  reducedMotion,
}: {
  variant: ServiceModuleVariant;
  reducedMotion: boolean;
}) {
  const wrapperRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame((_, rawDelta) => {
    if (!wrapperRef.current) return;
    const d = Math.min(rawDelta, 0.05);
    const targetY = pointer.x * 0.55;
    const targetX = -pointer.y * 0.35;
    wrapperRef.current.rotation.y = THREE.MathUtils.lerp(
      wrapperRef.current.rotation.y,
      targetY,
      0.06
    );
    wrapperRef.current.rotation.x = THREE.MathUtils.lerp(
      wrapperRef.current.rotation.x,
      targetX,
      0.06
    );
    if (!reducedMotion) {
      wrapperRef.current.rotation.z = Math.sin(performance.now() * 0.0007) * 0.04;
    }
    void d;
  });

  return (
    <>
      <color attach="background" args={["#060A14"]} />
      <ambientLight intensity={0.48} color="#7CB3FF" />
      <directionalLight position={[4, 5, 6]} intensity={2.0} color="#E6F5FF" />
      <directionalLight position={[-5, -2, -4]} intensity={1.1} color="#087FFF" />
      <pointLight position={[2, 1, 3.5]} intensity={16} distance={10} color="#00D9FF" />

      <group ref={wrapperRef}>
        {variant === "web-app" && <WebAppSculpture reducedMotion={reducedMotion} />}
        {variant === "ai-neural" && <AiNeuralSculpture reducedMotion={reducedMotion} />}
        {variant === "automation" && <AutomationSculpture reducedMotion={reducedMotion} />}
        {variant === "ui-ux" && <UiUxSculpture reducedMotion={reducedMotion} />}
        {variant === "custom-software" && <CustomSoftwareSculpture reducedMotion={reducedMotion} />}
      </group>
    </>
  );
}

export function ServiceObjectFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center rounded-3xl bg-[radial-gradient(circle_at_center,rgba(8,127,255,0.22)_0%,#060A14_70%)]"
    >
      <div className="h-36 w-36 rounded-2xl border border-[#00D9FF]/35 bg-[#0B1220]/70 rotate-12 shadow-[0_0_60px_rgba(0,217,255,0.25)]" />
    </div>
  );
}

export default function ServiceObjects({
  variant,
}: {
  variant: ServiceModuleVariant;
}) {
  return (
    <SceneViewport
      className="h-full w-full"
      fallback={<ServiceObjectFallback />}
    >
      {({ active, dpr, reducedMotion }) => (
        <Canvas
          dpr={dpr}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 4.9], fov: 42 }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <SculptureRig variant={variant} reducedMotion={reducedMotion} />
        </Canvas>
      )}
    </SceneViewport>
  );
}
