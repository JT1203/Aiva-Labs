"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SceneViewport } from "./SceneViewport";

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

    float wave = sin(dist * 14.0 - uTime * 2.2) * 0.5 + 0.5;
    float swirl = sin(angle * 4.0 + dist * 6.0 - uTime * 1.1) * 0.5 + 0.5;
    float core = smoothstep(0.96, 0.08, dist);
    float ring = smoothstep(0.68, 0.84, dist) * smoothstep(1.0, 0.84, dist);

    vec3 deep = vec3(0.02, 0.06, 0.14);
    vec3 electric = vec3(0.03, 0.50, 1.0);
    vec3 cyan = vec3(0.0, 0.85, 1.0);

    vec3 col = mix(deep, electric, core * 0.55 + swirl * 0.18 * core);
    col += cyan * (ring * 0.95 + wave * 0.12 * core);

    float alpha = smoothstep(1.02, 0.52, dist) * 0.72;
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
      const r = 1.65 + rand() * 2.6;
      const a = rand() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.sin(a) * r;
      pos[i * 3 + 2] = (rand() - 0.5) * 4.5;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, rawDelta) => {
    if (ref.current) {
      ref.current.rotation.z += Math.min(rawDelta, 0.05) * 0.08;
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.042}
        color="#66E6FF"
        transparent
        opacity={0.62}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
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
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => () => portalMat.dispose(), [portalMat]);

  useFrame(({ clock }, rawDelta) => {
    const d = Math.min(rawDelta, 0.05);
    if (!reducedMotion) {
      const mat = portalMeshRef.current?.material as THREE.ShaderMaterial | undefined;
      if (mat?.uniforms?.uTime) {
        mat.uniforms.uTime.value = clock.getElapsedTime();
      }
      if (ringARef.current) ringARef.current.rotation.z += d * 0.22;
      if (ringBRef.current) ringBRef.current.rotation.z -= d * 0.34;
      if (ringCRef.current) {
        ringCRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.4) * 0.14;
        ringCRef.current.rotation.z += d * 0.15;
      }
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.24,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.18,
        0.04
      );
    }
  });

  const particleCount = Math.max(90, Math.round(240 * particleScale));

  return (
    <>
      <color attach="background" args={["#05070B"]} />
      <ambientLight intensity={0.4} color="#63AEFF" />
      <pointLight position={[0, 0, 2.5]} intensity={24} distance={14} color="#00D9FF" />
      <directionalLight position={[4, 4, 5]} intensity={1.5} color="#CBE9FF" />

      <PortalParticles count={particleCount} />

      <group ref={groupRef}>
        {/* Volumetric inner portal energy disc */}
        <mesh ref={portalMeshRef} position={[0, 0, -0.18]}>
          <planeGeometry args={[4.4, 4.4]} />
          <primitive object={portalMat} attach="material" />
        </mesh>

        {/* Primary metallic outer ring */}
        <mesh ref={ringARef}>
          <torusGeometry args={[2.08, 0.085, 24, 128]} />
          <meshPhysicalMaterial
            color="#0B2242"
            emissive="#087FFF"
            emissiveIntensity={0.45}
            metalness={0.92}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>

        {/* Glowing neon cyan inner ring */}
        <mesh position={[0, 0, 0.08]}>
          <torusGeometry args={[1.9, 0.024, 16, 128]} />
          <meshBasicMaterial
            color="#00D9FF"
            transparent
            opacity={0.92}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Segmented precision arc ring */}
        <mesh ref={ringBRef} position={[0, 0, 0.18]}>
          <torusGeometry args={[2.38, 0.016, 12, 96, Math.PI * 1.35]} />
          <meshBasicMaterial
            color="#68E8FF"
            transparent
            opacity={0.62}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Glass halo ring */}
        <mesh ref={ringCRef} position={[0, 0, -0.28]}>
          <torusGeometry args={[2.68, 0.04, 16, 96]} />
          <meshPhysicalMaterial
            color="#08244B"
            transparent
            opacity={0.42}
            metalness={0.6}
            roughness={0.12}
          />
        </mesh>
      </group>
    </>
  );
}

export function PortalFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-full items-center justify-center bg-[#05070B]"
    >
      <div className="relative h-[300px] w-[300px] sm:h-[380px] sm:w-[380px] rounded-full border-2 border-[#00D9FF]/50 bg-[radial-gradient(circle,rgba(8,127,255,0.22)_0%,rgba(5,7,11,0.92)_68%)] shadow-[0_0_100px_rgba(8,127,255,0.28),inset_0_0_60px_rgba(0,217,255,0.18)]">
        <div className="absolute -inset-6 rounded-full border border-[#087FFF]/25 animate-slow-spin" />
      </div>
    </div>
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
