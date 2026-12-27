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
        color: "#F3F3EE",
        transparent: true,
        opacity: 0.16,
      });
      const activeMat = new THREE.LineBasicMaterial({
        color: "#C6F135",
        transparent: true,
        opacity: 0.95,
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

  useFrame((state) => {
    const progress = progressRef.current;
    const t = reducedMotion ? progress : state.clock.getElapsedTime();
    const clamped = Math.max(0.05, Math.min(1, progress));
    const drawCount = Math.max(2, Math.floor(clamped * 121));
    activeGeo.setDrawRange(0, drawCount);

    const headPos = curve.getPoint(clamped);
    if (pulseRef.current) {
      pulseRef.current.position.copy(headPos);
      const s = 1 + Math.sin(t * 3.5) * 0.14;
      pulseRef.current.scale.setScalar(s);
    }

    // Subtle 3D camera parallax tracking the energy pulse
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      headPos.x * 0.18,
      0.045
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      headPos.y * 0.35 + (clamped - 0.5) * 0.35,
      0.045
    );
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      5.55 - Math.sin(clamped * Math.PI) * 0.7,
      0.045
    );
    state.camera.lookAt(headPos.x * 0.12, headPos.y * 0.1, 0);

    ringsRef.current.forEach((ring, idx) => {
      if (!ring) return;
      const threshold = idx * 0.25;
      const lit = clamped >= threshold - 0.05;
      ring.rotation.z += reducedMotion ? 0 : lit ? 0.02 : 0.005;
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = lit ? 0.85 : 0.18;
      mat.color.set(lit ? "#C6F135" : "#F3F3EE");
    });

    dotsRef.current.forEach((dot, idx) => {
      if (!dot) return;
      const lit = clamped >= idx * 0.25 - 0.05;
      dot.scale.setScalar(lit ? 1.4 : 1);
      const mat = dot.material as THREE.MeshBasicMaterial;
      mat.color.set(lit ? "#C6F135" : "#7F7F87");
    });
  });

  return (
    <>
      <color attach="background" args={["#141418"]} />
      <primitive object={baseLine} />
      <primitive object={activeLine} />

      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshBasicMaterial color="#C6F135" />
      </mesh>

      {nodePositions.map((pos, idx) => (
        <group key={idx} position={pos}>
          <mesh
            ref={(el) => {
              dotsRef.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.055, 14, 14]} />
            <meshBasicMaterial color="#7F7F87" />
          </mesh>
          <mesh
            ref={(el) => {
              ringsRef.current[idx] = el;
            }}
          >
            <torusGeometry args={[0.24, 0.009, 10, 40]} />
            <meshBasicMaterial color="#F3F3EE" transparent opacity={0.3} />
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
    <SceneViewport className="h-full w-full" fallback={<ProcessEnergyFallback />}>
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
