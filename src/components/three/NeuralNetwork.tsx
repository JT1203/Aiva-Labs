"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { NEURAL_CAPABILITIES, type NeuralCapability } from "@/data/site";
import { SceneViewport } from "./SceneViewport";

interface NeuralRigProps {
  activeId: string;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  particleScale: number;
  reducedMotion: boolean;
}

interface FilamentData {
  id: string;
  capId: string;
  secondary?: boolean;
  curve: THREE.QuadraticBezierCurve3;
  geometry: THREE.BufferGeometry;
  material: THREE.LineBasicMaterial;
  lineObject: THREE.Line;
}

function NeuralDust({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    let seed = 7331;
    const rand = () => {
      seed = (seed * 48271) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const r = 2.6 + rand() * 3.8;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      pos[i * 3 + 2] = r * Math.cos(phi) * 0.7;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.032}
        color="#38CFFF"
        transparent
        opacity={0.45}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function NeuralRig({
  activeId,
  hoveredId,
  onSelect,
  onHover,
  particleScale,
  reducedMotion,
}: NeuralRigProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const coreRingARef = useRef<THREE.Mesh>(null);
  const coreRingBRef = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<(THREE.Group | null)[]>([]);
  const pulseInstRef = useRef<THREE.InstancedMesh>(null);
  const { pointer } = useThree();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tmpPos = useMemo(() => new THREE.Vector3(), []);

  const focusId = hoveredId ?? activeId;
  const focusedCap =
    NEURAL_CAPABILITIES.find((c) => c.id === focusId) ?? NEURAL_CAPABILITIES[0];

  const filaments = useMemo<FilamentData[]>(() => {
    const list: FilamentData[] = [];
    const origin = new THREE.Vector3(0, 0, 0);

    // Primary spokes from central AIVA core to each capability node
    NEURAL_CAPABILITIES.forEach((cap, idx) => {
      const target = new THREE.Vector3(...cap.position);
      const mid = origin.clone().lerp(target, 0.5);
      mid.y += idx % 2 === 0 ? 0.35 : -0.35;
      mid.z += idx % 2 === 0 ? 0.4 : -0.3;

      const curve = new THREE.QuadraticBezierCurve3(origin, mid, target);
      const pts = curve.getPoints(42);
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      const material = new THREE.LineBasicMaterial({
        color: "#00D9FF",
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      list.push({
        id: `core-${cap.id}`,
        capId: cap.id,
        curve,
        geometry,
        material,
        lineObject: new THREE.Line(geometry, material),
      });
    });

    // Subtle lateral links connecting adjacent capabilities
    const pairs: [number, number][] = [
      [0, 1],
      [1, 3],
      [3, 2],
      [2, 0],
    ];
    pairs.forEach(([aIdx, bIdx]) => {
      const a = NEURAL_CAPABILITIES[aIdx];
      const b = NEURAL_CAPABILITIES[bIdx];
      const pA = new THREE.Vector3(...a.position);
      const pB = new THREE.Vector3(...b.position);
      const mid = pA.clone().lerp(pB, 0.5).multiplyScalar(1.08);
      const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
      const pts = curve.getPoints(32);
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      const material = new THREE.LineBasicMaterial({
        color: "#087FFF",
        transparent: true,
        opacity: 0.2,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      list.push({
        id: `link-${a.id}-${b.id}`,
        capId: `${a.id}:${b.id}`,
        secondary: true,
        curve,
        geometry,
        material,
        lineObject: new THREE.Line(geometry, material),
      });
    });

    return list;
  }, []);

  useEffect(() => {
    return () => {
      filaments.forEach((f) => {
        f.geometry.dispose();
        f.material.dispose();
      });
    };
  }, [filaments]);

  useEffect(() => {
    filaments.forEach((f) => {
      const isMatch = f.capId.split(":").includes(focusId);
      if (isMatch) {
        f.material.color.set(f.secondary ? "#38CBFF" : "#80F1FF");
        f.material.opacity = f.secondary ? 0.52 : 0.95;
      } else {
        f.material.color.set("#087FFF");
        f.material.opacity = f.secondary ? 0.1 : 0.2;
      }
    });
  }, [filaments, focusId]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const t = reducedMotion ? 0.4 : state.clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.28;
      coreRef.current.rotation.x += delta * 0.16;
      const pulse = 1 + Math.sin(t * 2.2) * 0.04;
      coreRef.current.scale.setScalar(pulse);
    }
    if (coreRingARef.current) {
      coreRingARef.current.rotation.z += delta * 0.35;
    }
    if (coreRingBRef.current) {
      coreRingBRef.current.rotation.x += delta * 0.25;
      coreRingBRef.current.rotation.y -= delta * 0.2;
    }

    // Gentle floating motion on the 4 capability nodes
    NEURAL_CAPABILITIES.forEach((cap, idx) => {
      const g = nodeRefs.current[idx];
      if (!g) return;
      g.position.y = cap.position[1] + Math.sin(t * 1.1 + idx * 1.4) * 0.08;
      g.rotation.y += delta * (cap.id === focusId ? 0.75 : 0.3);
    });

    // Subtle pointer tilt on entire neural system
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.22,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.14,
        0.04
      );
    }

    // Smooth camera drift toward focused capability
    const targetCamX = focusedCap.position[0] * 0.24;
    const targetCamY = focusedCap.position[1] * 0.16;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.035);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.035);
    state.camera.lookAt(focusedCap.position[0] * 0.09, focusedCap.position[1] * 0.06, 0);

    // Moving energy particles along filaments
    const inst = pulseInstRef.current;
    if (inst) {
      filaments.forEach((f, idx) => {
        const isMatch = f.capId.split(":").includes(focusId);
        const speed = isMatch ? 0.58 : 0.22;
        for (let p = 0; p < 2; p++) {
          const progress = (t * speed + idx * 0.19 + p * 0.5) % 1;
          f.curve.getPoint(progress, tmpPos);
          dummy.position.copy(tmpPos);
          dummy.scale.setScalar(isMatch ? 1.45 : 0.75);
          dummy.updateMatrix();
          inst.setMatrixAt(idx * 2 + p, dummy.matrix);
        }
      });
      inst.instanceMatrix.needsUpdate = true;
    }
  });

  const dustCount = Math.max(80, Math.round(220 * particleScale));

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <ambientLight intensity={0.4} color="#589BFF" />
      <directionalLight position={[4, 5, 5]} intensity={1.5} color="#CBE9FF" />
      <pointLight position={[0, 0, 1.5]} intensity={18} distance={9} color="#00D9FF" />
      <pointLight position={[-4, -2, 2]} intensity={8} distance={10} color="#087FFF" />

      <NeuralDust count={dustCount} />

      <group ref={groupRef}>
        {/* Neural connection filaments */}
        {filaments.map((f) => (
          <primitive key={f.id} object={f.lineObject} />
        ))}

        {/* Energy pulse particles */}
        <instancedMesh
          ref={pulseInstRef}
          args={[undefined, undefined, filaments.length * 2]}
          frustumCulled={false}
        >
          <sphereGeometry args={[0.036, 10, 10]} />
          <meshBasicMaterial
            color="#B5F6FF"
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </instancedMesh>

        {/* Central glowing AIVA Core Node */}
        <group>
          <mesh ref={coreRef}>
            <icosahedronGeometry args={[0.62, 1]} />
            <meshPhysicalMaterial
              color="#0B2344"
              emissive="#087FFF"
              emissiveIntensity={0.85}
              metalness={0.7}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.1}
              wireframe={false}
            />
          </mesh>
          <mesh scale={1.08}>
            <icosahedronGeometry args={[0.62, 1]} />
            <meshBasicMaterial
              color="#00D9FF"
              wireframe
              transparent
              opacity={0.5}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.3, 24, 24]} />
            <meshBasicMaterial color="#A8F2FF" />
          </mesh>
          <mesh ref={coreRingARef} rotation={[Math.PI * 0.36, 0.3, 0]}>
            <torusGeometry args={[0.98, 0.012, 12, 96]} />
            <meshBasicMaterial
              color="#00D9FF"
              transparent
              opacity={0.62}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          <mesh ref={coreRingBRef} rotation={[Math.PI * 0.58, -0.45, 0]}>
            <torusGeometry args={[1.18, 0.008, 12, 96]} />
            <meshBasicMaterial
              color="#087FFF"
              transparent
              opacity={0.45}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>

        {/* Four Surrounding Capability Nodes */}
        {NEURAL_CAPABILITIES.map((cap: NeuralCapability, idx: number) => {
          const isActive = activeId === cap.id;
          const isHovered = hoveredId === cap.id;
          const lit = isActive || isHovered;

          return (
            <group
              key={cap.id}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              position={cap.position}
              onClick={(e: ThreeEvent<MouseEvent>) => {
                e.stopPropagation();
                onSelect(cap.id);
              }}
              onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
                onHover(cap.id);
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
                onHover(null);
              }}
            >
              {/* Core geometric node */}
              <mesh scale={lit ? 1.28 : 1}>
                <octahedronGeometry args={[0.3, 0]} />
                <meshPhysicalMaterial
                  color={lit ? "#0F3D75" : "#0A1A33"}
                  emissive={lit ? "#00D9FF" : "#087FFF"}
                  emissiveIntensity={lit ? 1.25 : 0.48}
                  metalness={0.72}
                  roughness={0.2}
                />
              </mesh>

              {/* Outer wireframe cage */}
              <mesh scale={lit ? 1.55 : 1.24}>
                <octahedronGeometry args={[0.3, 0]} />
                <meshBasicMaterial
                  color={lit ? "#7EF2FF" : "#00AFFF"}
                  wireframe
                  transparent
                  opacity={lit ? 0.72 : 0.28}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>

              {/* Orbital ring */}
              <mesh rotation={[Math.PI * 0.42, 0.3, 0]}>
                <torusGeometry args={[0.48, lit ? 0.011 : 0.006, 8, 48]} />
                <meshBasicMaterial
                  color={lit ? "#00D9FF" : "#087FFF"}
                  transparent
                  opacity={lit ? 0.85 : 0.32}
                  blending={THREE.AdditiveBlending}
                />
              </mesh>

              {/* Larger click target */}
              <mesh>
                <sphereGeometry args={[0.62, 8, 8]} />
                <meshBasicMaterial transparent opacity={0} depthWrite={false} />
              </mesh>
            </group>
          );
        })}
      </group>
    </>
  );
}

export function NeuralFallback({ activeId }: { activeId: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-3xl border border-[#8998AE]/15 bg-[#070C17]">
      <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-[#00D9FF]/50 bg-[#087FFF]/15 shadow-[0_0_60px_rgba(0,217,255,0.28)]">
        <span className="font-display text-xs tracking-[0.2em] text-[#F5F8FF]">
          AIVA
        </span>
      </div>
      <span className="sr-only">Active capability: {activeId}</span>
    </div>
  );
}

interface NeuralNetworkProps {
  activeId: string;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
}

export default function NeuralNetwork({
  activeId,
  hoveredId,
  onSelect,
  onHover,
}: NeuralNetworkProps) {
  return (
    <SceneViewport
      className="h-full w-full"
      fallback={<NeuralFallback activeId={activeId} />}
    >
      {({ active, dpr, particleScale, reducedMotion }) => (
        <Canvas
          dpr={dpr}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <NeuralRig
            activeId={activeId}
            hoveredId={hoveredId}
            onSelect={onSelect}
            onHover={onHover}
            particleScale={particleScale}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      )}
    </SceneViewport>
  );
}
