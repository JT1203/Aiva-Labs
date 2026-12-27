"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import type { ServiceModuleVariant } from "@/data/experience";
import { SceneViewport } from "./SceneViewport";
import { ServiceObjectFallback } from "./SceneFallbacks";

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
      <RoundedBox args={[2.55, 1.65, 0.04]} radius={0.04} position={[-0.22, 0.14, -0.45]}>
        <meshStandardMaterial color="#0D1829" metalness={0.5} roughness={0.4} />
      </RoundedBox>
      <group>
        <RoundedBox args={[2.55, 1.65, 0.06]} radius={0.04}>
          <meshStandardMaterial color="#0A1424" metalness={0.55} roughness={0.32} />
        </RoundedBox>
        <mesh position={[0, 0.64, 0.036]}>
          <boxGeometry args={[2.32, 0.14, 0.015]} />
          <meshBasicMaterial color="#152847" />
        </mesh>
        {[-1.02, -0.88, -0.74].map((x, idx) => (
          <mesh key={x} position={[x, 0.64, 0.05]}>
            <sphereGeometry args={[0.032, 10, 10]} />
            <meshBasicMaterial color={idx === 0 ? "#00D9FF" : "#087FFF"} />
          </mesh>
        ))}
        <mesh position={[-0.55, 0.08, 0.04]}>
          <boxGeometry args={[1.1, 0.72, 0.02]} />
          <meshBasicMaterial color="#087FFF" transparent opacity={0.32} />
        </mesh>
        <mesh position={[0.62, 0.25, 0.04]}>
          <boxGeometry args={[0.92, 0.34, 0.02]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0.22} />
        </mesh>
        <mesh position={[0.62, -0.18, 0.04]}>
          <boxGeometry args={[0.92, 0.22, 0.02]} />
          <meshBasicMaterial color="#F5F8FF" transparent opacity={0.12} />
        </mesh>
      </group>
      <group position={[0.92, -0.46, 0.45]}>
        <RoundedBox args={[0.88, 1.18, 0.05]} radius={0.04}>
          <meshStandardMaterial color="#0F2038" metalness={0.65} roughness={0.28} />
        </RoundedBox>
        <mesh position={[0, 0.22, 0.035]}>
          <boxGeometry args={[0.66, 0.42, 0.015]} />
          <meshBasicMaterial color="#00D9FF" />
        </mesh>
        <mesh position={[0, -0.22, 0.035]}>
          <boxGeometry args={[0.66, 0.14, 0.015]} />
          <meshBasicMaterial color="#F5F8FF" transparent opacity={0.55} />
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
      outerRef.current.rotation.y += d * 0.26;
      outerRef.current.rotation.x += d * 0.12;
    }
    if (satsRef.current) {
      satsRef.current.rotation.y -= d * 0.3;
      satsRef.current.rotation.z += d * 0.1;
    }
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.38, 22, 22]} />
        <meshBasicMaterial color="#00D9FF" />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial color="#0D1E38" metalness={0.68} roughness={0.3} transparent opacity={0.82} />
      </mesh>
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.18, 1]} />
        <meshBasicMaterial color="#087FFF" wireframe transparent opacity={0.55} />
      </mesh>
      <group ref={satsRef}>
        {satPositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.085, 14, 14]} />
            <meshBasicMaterial color={idx % 2 === 0 ? "#00D9FF" : "#F5F8FF"} />
          </mesh>
        ))}
        <mesh rotation={[Math.PI * 0.4, 0.2, 0]}>
          <torusGeometry args={[1.48, 0.008, 10, 84]} />
          <meshBasicMaterial color="#087FFF" transparent opacity={0.35} />
        </mesh>
        <mesh rotation={[-Math.PI * 0.3, 0.7, 0]}>
          <torusGeometry args={[1.62, 0.006, 10, 84]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0.42} />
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
    if (ringA.current) ringA.current.rotation.z += d * 0.45;
    if (ringB.current) ringB.current.rotation.z -= d * 0.35;
    if (ringC.current) ringC.current.rotation.x += d * 0.35;
    if (nodesRef.current) nodesRef.current.rotation.y += d * 0.3;
  });

  return (
    <group rotation={[0.25, -0.2, 0]}>
      <mesh ref={ringA} position={[-0.62, 0.22, 0]}>
        <torusGeometry args={[0.82, 0.1, 14, 48]} />
        <meshStandardMaterial color="#102542" metalness={0.8} roughness={0.28} />
      </mesh>
      <mesh ref={ringB} position={[0.72, -0.28, 0.18]} rotation={[0.45, 0.3, 0]}>
        <torusGeometry args={[0.66, 0.085, 14, 40]} />
        <meshStandardMaterial color="#087FFF" metalness={0.5} roughness={0.32} />
      </mesh>
      <mesh ref={ringC} rotation={[Math.PI * 0.5, 0.2, 0]}>
        <torusGeometry args={[1.55, 0.01, 10, 84]} />
        <meshBasicMaterial color="#00D9FF" transparent opacity={0.42} />
      </mesh>
      <group ref={nodesRef}>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 1.55, 0, Math.sin(angle) * 1.55]}>
              <octahedronGeometry args={[0.13, 0]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#00D9FF" : "#F5F8FF"} />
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
      child.position.y = (i - 1.5) * 0.42 + Math.sin(t * 1.1 + i * 0.8) * 0.07;
    });
  });

  const layers = [
    { w: 2.15, h: 1.4, color: "#091526" },
    { w: 2.0, h: 1.28, color: "#0E2038" },
    { w: 1.85, h: 1.15, color: "#087FFF" },
    { w: 1.55, h: 0.92, color: "#00D9FF" },
  ];

  return (
    <group ref={stackRef} rotation={[0.68, -0.45, 0.3]}>
      {layers.map((layer, idx) => (
        <group key={idx} position={[0, (idx - 1.5) * 0.42, 0]}>
          <RoundedBox args={[layer.w, layer.h, 0.04]} radius={0.04} rotation={[-Math.PI / 2, 0, 0]}>
            <meshStandardMaterial
              color={layer.color}
              metalness={idx === 3 ? 0.3 : 0.65}
              roughness={0.32}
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
        child.position.y = cubes[idx][1] + Math.sin(t * 1.1 + idx * 0.65) * 0.06;
      }
    });
  });

  return (
    <group ref={groupRef} rotation={[0.3, -0.55, 0.08]}>
      {cubes.map(([x, y, z, accent], idx) => (
        <RoundedBox key={idx} args={[0.54, 0.54, 0.54]} radius={0.04} position={[x, y, z]}>
          <meshStandardMaterial
            color={accent ? "#087FFF" : "#10213A"}
            emissive={accent ? "#00D9FF" : "#000000"}
            emissiveIntensity={accent ? 0.25 : 0}
            metalness={0.65}
            roughness={0.28}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

function AiToolsSculpture({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const bars = [0.65, 1.05, 1.48, 0.92, 1.28];

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    ref.current.children.forEach((c, idx) => {
      c.scale.y = 0.88 + Math.sin(t * 1.35 + idx * 0.7) * 0.14;
    });
  });

  return (
    <group ref={ref} rotation={[0.18, -0.35, 0]} position={[0, -0.55, 0]}>
      {bars.map((h, i) => (
        <mesh key={i} position={[(i - 2) * 0.44, h / 2, 0]}>
          <boxGeometry args={[0.28, h, 0.28]} />
          <meshStandardMaterial
            color={i === 2 ? "#00D9FF" : i % 2 === 0 ? "#087FFF" : "#132642"}
            metalness={0.55}
            roughness={0.3}
          />
        </mesh>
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

  useFrame(() => {
    if (!wrapperRef.current) return;
    wrapperRef.current.rotation.y = THREE.MathUtils.lerp(
      wrapperRef.current.rotation.y,
      pointer.x * 0.5,
      0.06
    );
    wrapperRef.current.rotation.x = THREE.MathUtils.lerp(
      wrapperRef.current.rotation.x,
      -pointer.y * 0.3,
      0.06
    );
    if (!reducedMotion) {
      wrapperRef.current.rotation.z = Math.sin(performance.now() * 0.0006) * 0.03;
    }
  });

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <ambientLight intensity={0.55} color="#DCE8FF" />
      <directionalLight position={[4, 5, 6]} intensity={1.8} color="#F5F8FF" />
      <directionalLight position={[-5, -2, -4]} intensity={0.75} color="#087FFF" />
      <pointLight position={[2, 1, 3.5]} intensity={12} distance={10} color="#00D9FF" />

      <group ref={wrapperRef}>
        {variant === "web-app" && <WebAppSculpture reducedMotion={reducedMotion} />}
        {variant === "ai-neural" && <AiNeuralSculpture reducedMotion={reducedMotion} />}
        {variant === "automation" && <AutomationSculpture reducedMotion={reducedMotion} />}
        {variant === "ui-ux" && <UiUxSculpture reducedMotion={reducedMotion} />}
        {variant === "custom-software" && <CustomSoftwareSculpture reducedMotion={reducedMotion} />}
        {variant === "ai-tools" && <AiToolsSculpture reducedMotion={reducedMotion} />}
      </group>
    </>
  );
}

export default function ServiceObjects({
  variant,
}: {
  variant: ServiceModuleVariant;
}) {
  return (
    <SceneViewport className="h-full w-full" fallback={<ServiceObjectFallback />}>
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
