"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneViewport } from "./SceneViewport";
import { ProcessEnergyFallback } from "./SceneFallbacks";

interface EnergyRigProps {
  progressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

function EnergyRig({ progressRef, reducedMotion }: EnergyRigProps) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<(THREE.Mesh | null)[]>([]);
  const dotsRef = useRef<(THREE.Mesh | null)[]>([]);

  const { curve, baseLine, activeLine, baseGeo, activeGeo, baseMat, activeMat } =
    useMemo(() => {
      const pts = [
        new THREE.Vector3(-4.2, 0.35, -0.4),
        new THREE.Vector3(-2.1, -0.4, 0.3),
        new THREE.Vector3(0, 0.42, 0.0),
        new THREE.Vector3(2.1, -0.35, 0.35),
        new THREE.Vector3(4.2, 0.25, -0.2),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const sampled = curve.getPoints(120);
      const baseGeo = new THREE.BufferGeometry().setFromPoints(sampled);
      const activeGeo = new THREE.BufferGeometry().setFromPoints(sampled);
      const baseMat = new THREE.LineBasicMaterial({
        color: "#1B3F6E",
        transparent: true,
        opacity: 0.45,
      });
      const activeMat = new THREE.LineBasicMaterial({
        color: "#00D9FF",
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      });
      return {
        curve,
        baseLine: new THREE.Line(baseGeo, baseMat),
        activeLine: new THREE.Line(activeGeo, activeMat),
        baseGeo,
        activeGeo,
        baseMat,
        activeMat,
      };
    }, []);

  const nodePositions = useMemo(() => {
    return [0, 0.25, 0.5, 0.75, 1].map((u) => curve.getPoint(u));
  }, [curve]);

  useEffect(() => {
    return () => {
      baseGeo.dispose();
      activeGeo.dispose();
      baseMat.dispose();
      activeMat.dispose();
    };
  }, [baseGeo, activeGeo, baseMat, activeMat]);

  useFrame(({ clock }) => {
    const progress = progressRef.current;
    const t = reducedMotion ? progress : clock.getElapsedTime();
    const clamped = Math.max(0.05, Math.min(1, progress));
    const drawCount = Math.max(2, Math.floor(clamped * 121));
    activeGeo.setDrawRange(0, drawCount);

    if (pulseRef.current) {
      const pos = curve.getPoint(clamped);
      pulseRef.current.position.copy(pos);
      const s = 1 + Math.sin(t * 4) * 0.14;
      pulseRef.current.scale.setScalar(s);
    }

    ringsRef.current.forEach((ring, idx) => {
      if (!ring) return;
      const threshold = idx * 0.25;
      const lit = clamped >= threshold - 0.05;
      ring.rotation.z += reducedMotion ? 0 : lit ? 0.025 : 0.006;
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = lit ? 0.9 : 0.22;
      mat.color.set(lit ? "#00D9FF" : "#087FFF");
    });

    dotsRef.current.forEach((dot, idx) => {
      if (!dot) return;
      const lit = clamped >= idx * 0.25 - 0.05;
      dot.scale.setScalar(lit ? 1.55 : 1);
      const mat = dot.material as THREE.MeshBasicMaterial;
      mat.color.set(lit ? "#00D9FF" : "#1F4F88");
    });
  });

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <ambientLight intensity={0.4} color="#5DA4FF" />
      <pointLight position={[0, 1.5, 3]} intensity={14} distance={12} color="#00D9FF" />

      <primitive object={baseLine} />
      <primitive object={activeLine} />

      {/* Active glowing energy head */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.13, 18, 18]} />
        <meshBasicMaterial
          color="#C9F9FF"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Five stage anchor rings */}
      {nodePositions.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh
            ref={(el) => {
              dotsRef.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshBasicMaterial color="#1F4F88" />
          </mesh>
          <mesh
            ref={(el) => {
              ringsRef.current[idx] = el;
            }}
          >
            <torusGeometry args={[0.26, 0.012, 10, 48]} />
            <meshBasicMaterial
              color="#00D9FF"
              transparent
              opacity={0.5}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </>
  );
}

export default function ProcessEnergyScene({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  return (
    <SceneViewport
      className="h-full w-full"
      fallback={<ProcessEnergyFallback />}
    >
      {({ active, dpr, reducedMotion }) => (
        <Canvas
          dpr={dpr}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 5.4], fov: 38 }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <EnergyRig progressRef={progressRef} reducedMotion={reducedMotion} />
        </Canvas>
      )}
    </SceneViewport>
  );
}
