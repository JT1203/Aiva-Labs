"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SceneViewport } from "./SceneViewport";
import { PortalFallback } from "./SceneFallbacks";

const PORTAL_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PORTAL_FRAG = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = length(centered) * 2.0;
    float angle = atan(centered.y, centered.x);

    float ring = smoothstep(0.72, 0.86, dist) * smoothstep(1.0, 0.86, dist);
    float innerWave = sin(dist * 16.0 - uTime * 1.4) * 0.5 + 0.5;
    float arc = smoothstep(0.3, 0.9, sin(angle * 3.0 - uTime * 0.7) * 0.5 + 0.5);

    vec3 charcoal = vec3(0.055, 0.055, 0.067);
    vec3 lime = vec3(0.776, 0.945, 0.208);
    vec3 offWhite = vec3(0.953, 0.953, 0.933);

    vec3 col = mix(charcoal, offWhite, innerWave * 0.06 * smoothstep(0.85, 0.1, dist));
    col += lime * ring * (0.28 + 0.32 * arc);

    float alpha = smoothstep(1.02, 0.6, dist) * 0.55;
    gl_FragColor = vec4(col, alpha);
  }
`;

function PortalParticles({ count }: { count: number }) {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    let seed = 9182;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const r = 1.85 + rand() * 2.4;
      const a = rand() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r;
      pos[i * 3 + 2] = (rand() - 0.5) * 4.0;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, rawDelta) => {
    if (ref.current) {
      ref.current.rotation.z += Math.min(rawDelta, 0.05) * 0.06;
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.032}
        color="#F3F3EE"
        transparent
        opacity={0.28}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function PortalRig({
  particleScale,
  reducedMotion,
}: {
  particleScale: number;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);
  const portalMeshRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const portalMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: PORTAL_VERT,
        fragmentShader: PORTAL_FRAG,
        uniforms: { uTime: { value: 0 } },
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => () => portalMat.dispose(), [portalMat]);

  useFrame((state, rawDelta) => {
    const d = Math.min(rawDelta, 0.05);
    const vel = typeof window !== "undefined" ? (window.__lenisVelocity ?? 0) : 0;
    const boost = 1 + Math.min(3.5, Math.abs(vel) * 0.35);

    if (!reducedMotion) {
      const mat = portalMeshRef.current?.material as THREE.ShaderMaterial | undefined;
      if (mat?.uniforms?.uTime) {
        mat.uniforms.uTime.value = state.clock.getElapsedTime();
      }
      if (ringARef.current) ringARef.current.rotation.z += d * 0.18 * boost;
      if (ringBRef.current) ringBRef.current.rotation.z -= d * 0.28 * boost;
      if (ringCRef.current) {
        ringCRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.35) * 0.16;
        ringCRef.current.rotation.z += d * 0.14 * boost;
      }
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.28 + Math.max(-0.25, Math.min(0.25, vel * 0.025)),
        0.045
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.18,
        0.045
      );
    }

    const targetZ = 6.4 - Math.min(1.1, Math.abs(vel) * 0.12);
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      targetZ,
      0.04
    );
  });

  const particleCount = Math.max(60, Math.round(160 * particleScale));

  return (
    <>
      <color attach="background" args={["#0E0E11"]} />
      <ambientLight intensity={0.45} color="#F3F3EE" />
      <directionalLight position={[4, 4, 5]} intensity={1.2} color="#F3F3EE" />

      <PortalParticles count={particleCount} />

      <group ref={groupRef}>
        <mesh ref={portalMeshRef} position={[0, 0, -0.18]}>
          <planeGeometry args={[4.4, 4.4]} />
          <primitive object={portalMat} attach="material" />
        </mesh>

        <mesh ref={ringARef}>
          <torusGeometry args={[2.08, 0.04, 16, 120]} />
          <meshStandardMaterial color="#25252C" metalness={0.85} roughness={0.28} />
        </mesh>

        <mesh position={[0, 0, 0.08]}>
          <torusGeometry args={[1.9, 0.014, 12, 120]} />
          <meshBasicMaterial color="#C6F135" transparent opacity={0.65} />
        </mesh>

        <mesh ref={ringBRef} position={[0, 0, 0.18]}>
          <torusGeometry args={[2.38, 0.01, 10, 96, Math.PI * 1.35]} />
          <meshBasicMaterial color="#F3F3EE" transparent opacity={0.35} />
        </mesh>

        <mesh ref={ringCRef} position={[0, 0, -0.28]}>
          <torusGeometry args={[2.68, 0.012, 12, 96]} />
          <meshBasicMaterial color="#F3F3EE" transparent opacity={0.14} />
        </mesh>
      </group>
    </>
  );
}

export default function PortalScene() {
  return (
    <SceneViewport className="h-full w-full" fallback={<PortalFallback />}>
      {({ active, dpr, particleScale, reducedMotion }) => (
        <Canvas
          dpr={dpr}
          frameloop={active ? "always" : "never"}
          camera={{ position: [0, 0, 6.4], fov: 44 }}
          gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
          className="h-full w-full"
        >
          <PortalRig particleScale={particleScale} reducedMotion={reducedMotion} />
        </Canvas>
      )}
    </SceneViewport>
  );
}
