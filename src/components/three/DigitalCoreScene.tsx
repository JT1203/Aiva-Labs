"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { SceneViewport } from "./SceneViewport";
import { EarthFallback } from "./SceneFallbacks";

export interface CoreNodeInfo {
  id: string;
  label: string;
  code: string;
  summary: string;
  position: [number, number, number];
}

export const CORE_NODES: CoreNodeInfo[] = [
  {
    id: "ai",
    label: "AI Solutions",
    code: "01",
    summary: "Context-aware assistants, document intelligence & safe LLM APIs.",
    position: [-1.85, 1.15, 0.35],
  },
  {
    id: "software",
    label: "Web & Software",
    code: "02",
    summary: "Custom Next.js platforms, role-based portals & typed API systems.",
    position: [1.9, 1.05, -0.25],
  },
  {
    id: "automation",
    label: "Automation",
    code: "03",
    summary: "Connected forms, WhatsApp routing, email workflows & API syncs.",
    position: [-1.75, -1.1, -0.2],
  },
  {
    id: "experience",
    label: "Digital Craft",
    code: "04",
    summary: "Responsive UI systems, purposeful 3D visuals & 60fps interaction.",
    position: [1.85, -1.05, 0.4],
  },
];

function CoreParticles({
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
    const cIce = new THREE.Color("#E2EEFF");

    let seed = 8821;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i++) {
      const r = 2.6 + rand() * 5.8;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) - 1.2;

      const pick = rand();
      const c = pick > 0.65 ? cCyan : pick > 0.25 ? cBlue : cIce;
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
    ref.current.rotation.y += Math.min(rawDelta, 0.05) * 0.015;
    ref.current.position.x = THREE.MathUtils.lerp(
      ref.current.position.x,
      mouseRef.current.x * 0.28,
      0.04
    );
    ref.current.position.y = THREE.MathUtils.lerp(
      ref.current.position.y,
      -mouseRef.current.y * 0.2,
      0.04
    );
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

interface CoreRigProps {
  activeNodeId: string | null;
  onSelectNode: (node: CoreNodeInfo | null) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  particleScale: number;
  reducedMotion: boolean;
}

function DigitalCoreRig({
  activeNodeId,
  onSelectNode,
  scrollProgressRef,
  mouseRef,
  particleScale,
  reducedMotion,
}: CoreRigProps) {
  const rootRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const glassRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pulseRef = useRef<THREE.InstancedMesh>(null);
  const nodeRefs = useRef<(THREE.Group | null)[]>([]);
  const assemblyRef = useRef(reducedMotion ? 1 : 0);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const { size } = useThree();

  const isCompact = size.width < 960;
  const xOffset = isCompact ? 0 : 1.75;
  const yOffset = isCompact ? -0.35 : 0.0;
  const baseZ = isCompact ? 6.8 : 5.5;

  const links = useMemo(() => {
    const origin = new THREE.Vector3(0, 0, 0);
    return CORE_NODES.map((node, idx) => {
      const target = new THREE.Vector3(...node.position);
      const mid = origin.clone().lerp(target, 0.5);
      mid.z += idx % 2 === 0 ? 0.5 : -0.45;
      const curve = new THREE.QuadraticBezierCurve3(origin, mid, target);
      const pts = curve.getPoints(36);
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      const material = new THREE.LineBasicMaterial({
        color: "#087FFF",
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      });
      return {
        id: node.id,
        curve,
        geometry,
        material,
        lineObject: new THREE.Line(geometry, material),
      };
    });
  }, []);

  useEffect(() => {
    return () => {
      links.forEach((l) => {
        l.geometry.dispose();
        l.material.dispose();
      });
    };
  }, [links]);

  useEffect(() => {
    links.forEach((l) => {
      const matched = activeNodeId === l.id;
      l.material.color.set(matched ? "#00D9FF" : "#087FFF");
      l.material.opacity = matched ? 0.95 : activeNodeId ? 0.16 : 0.42;
    });
  }, [links, activeNodeId]);

  const glassPanels = useMemo<
    { pos: [number, number, number]; rot: [number, number, number]; scale: [number, number, number] }[]
  >(
    () => [
      { pos: [-1.15, 0.35, 1.05], rot: [0.1, 0.38, 0.04], scale: [0.78, 0.48, 0.02] },
      { pos: [1.22, -0.35, 0.9], rot: [-0.08, -0.35, -0.05], scale: [0.85, 0.42, 0.02] },
      { pos: [0.1, 1.48, -0.55], rot: [0.22, 0.05, 0.02], scale: [1.05, 0.32, 0.02] },
    ],
    []
  );

  useFrame((state, rawDelta) => {
    const d = Math.min(rawDelta, 0.05);
    const t = reducedMotion ? 0.5 : state.clock.getElapsedTime();
    const sp = scrollProgressRef.current;

    // Smooth initial assembly from 0 -> 1 over ~1s
    assemblyRef.current = THREE.MathUtils.lerp(assemblyRef.current, 1, 0.06);
    const a = assemblyRef.current;

    if (rootRef.current) {
      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        xOffset - sp * 0.65,
        0.055
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        yOffset + sp * 0.72,
        0.055
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        mouseRef.current.x * 0.32 + sp * 0.95 + Math.sin(t * 0.25) * 0.1,
        0.05
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        mouseRef.current.y * 0.18 + sp * 0.28,
        0.05
      );
      rootRef.current.scale.setScalar(0.65 + a * 0.35);
    }

    if (innerRef.current && !reducedMotion) {
      innerRef.current.rotation.y += d * 0.24;
      innerRef.current.rotation.x += d * 0.14;
      const pulse = 1 + Math.sin(t * 1.9) * 0.035;
      innerRef.current.scale.setScalar(pulse);
    }
    if (cageRef.current && !reducedMotion) {
      cageRef.current.rotation.y -= d * 0.16;
      cageRef.current.rotation.z += d * 0.08;
    }
    if (ringARef.current && !reducedMotion) {
      ringARef.current.rotation.z += d * 0.22;
    }
    if (ringBRef.current && !reducedMotion) {
      ringBRef.current.rotation.x -= d * 0.18;
      ringBRef.current.rotation.y += d * 0.14;
    }

    CORE_NODES.forEach((node, idx) => {
      const g = nodeRefs.current[idx];
      if (!g) return;
      const spread = 0.55 + a * 0.45;
      g.position.set(
        node.position[0] * spread,
        node.position[1] * spread + (reducedMotion ? 0 : Math.sin(t * 0.95 + idx * 1.3) * 0.07),
        node.position[2] * spread
      );
      if (!reducedMotion) g.rotation.y += d * (activeNodeId === node.id ? 0.8 : 0.32);
    });

    glassPanels.forEach((panel, idx) => {
      const m = glassRefs.current[idx];
      if (!m || reducedMotion) return;
      m.position.y = panel.pos[1] + Math.sin(t * 0.75 + idx * 1.8) * 0.08;
    });

    const inst = pulseRef.current;
    if (inst) {
      links.forEach((l, i) => {
        const matched = activeNodeId === l.id;
        const speed = matched ? 0.58 : 0.26;
        const progress = (t * speed + i * 0.27) % 1;
        l.curve.getPoint(progress, tmpPos);
        dummy.position.copy(tmpPos);
        dummy.scale.setScalar(matched ? 1.45 : 0.95);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
    }

    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      baseZ + sp * 1.4,
      0.055
    );
  });

  const particleCount = Math.max(90, Math.round(230 * particleScale));

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <ambientLight intensity={0.48} color="#DCE8FF" />
      <directionalLight position={[5, 6, 5]} intensity={1.7} color="#F5F8FF" />
      <pointLight position={[1.5, 0.5, 2.5]} intensity={14} distance={10} color="#00D9FF" />
      <pointLight position={[-2, -1, 1]} intensity={8} distance={9} color="#087FFF" />

      <CoreParticles count={particleCount} mouseRef={mouseRef} />

      <group ref={rootRef} position={[xOffset, yOffset, 0]}>
        {/* Connection lines */}
        {links.map((l) => (
          <primitive key={l.id} object={l.lineObject} />
        ))}

        {/* Travelling cyan data pulses */}
        <instancedMesh
          ref={pulseRef}
          args={[undefined, undefined, links.length]}
          frustumCulled={false}
        >
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshBasicMaterial color="#00D9FF" />
        </instancedMesh>

        {/* Central Intelligent Core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.68, 1]} />
          <meshPhysicalMaterial
            color="#0B2242"
            emissive="#087FFF"
            emissiveIntensity={0.62}
            metalness={0.72}
            roughness={0.2}
            clearcoat={1}
          />
        </mesh>
        <mesh ref={cageRef} scale={1.14}>
          <icosahedronGeometry args={[0.68, 1]} />
          <meshBasicMaterial color="#00D9FF" wireframe transparent opacity={0.42} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.26, 22, 22]} />
          <meshBasicMaterial color="#00D9FF" />
        </mesh>

        {/* Precision orbital rings */}
        <mesh ref={ringARef} rotation={[Math.PI * 0.42, 0.25, 0]}>
          <torusGeometry args={[1.38, 0.011, 10, 96]} />
          <meshBasicMaterial color="#00D9FF" transparent opacity={0.55} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-Math.PI * 0.36, 0.52, 0]}>
          <torusGeometry args={[1.68, 0.008, 10, 96]} />
          <meshBasicMaterial color="#087FFF" transparent opacity={0.34} />
        </mesh>

        {/* Floating architectural glass panels */}
        {glassPanels.map((p, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              glassRefs.current[idx] = el;
            }}
            position={p.pos}
            rotation={p.rot}
            scale={p.scale}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshPhysicalMaterial
              color="#0D2548"
              emissive="#087FFF"
              emissiveIntensity={0.18}
              transparent
              opacity={0.32}
              metalness={0.3}
              roughness={0.15}
            />
          </mesh>
        ))}

        {/* Interconnected floating capability modules */}
        {CORE_NODES.map((node, idx) => {
          const active = activeNodeId === node.id;
          return (
            <group
              key={node.id}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              position={node.position}
              onClick={(e: ThreeEvent<MouseEvent>) => {
                e.stopPropagation();
                onSelectNode(active ? null : node);
              }}
              onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
              }}
            >
              <mesh scale={active ? 1.28 : 1}>
                <octahedronGeometry args={[0.26, 0]} />
                <meshStandardMaterial
                  color={active ? "#00D9FF" : "#112543"}
                  emissive={active ? "#00D9FF" : "#087FFF"}
                  emissiveIntensity={active ? 0.85 : 0.32}
                  metalness={0.7}
                  roughness={0.25}
                />
              </mesh>
              <mesh scale={active ? 1.55 : 1.28}>
                <octahedronGeometry args={[0.26, 0]} />
                <meshBasicMaterial
                  color={active ? "#00D9FF" : "#087FFF"}
                  wireframe
                  transparent
                  opacity={active ? 0.85 : 0.35}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}

interface DigitalCoreSceneProps {
  activeNodeId: string | null;
  onSelectNode: (node: CoreNodeInfo | null) => void;
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

export default function DigitalCoreScene({
  activeNodeId,
  onSelectNode,
  scrollProgressRef,
  mouseRef,
}: DigitalCoreSceneProps) {
  return (
    <SceneViewport eager className="h-full w-full" fallback={<EarthFallback />}>
      {({ active, dpr, particleScale, reducedMotion }) => (
        <Canvas
          dpr={dpr}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 5.5], fov: 44, near: 0.1, far: 100 }}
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
          <DigitalCoreRig
            activeNodeId={activeNodeId}
            onSelectNode={onSelectNode}
            scrollProgressRef={scrollProgressRef}
            mouseRef={mouseRef}
            particleScale={particleScale}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      )}
    </SceneViewport>
  );
}
