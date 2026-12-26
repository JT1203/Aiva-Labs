"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { generateEarthTextures } from "./earthTextures";

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  uniform vec3 uColorInner;
  uniform vec3 uColorOuter;
  uniform float uPower;
  uniform float uIntensity;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float rim = 1.0 - max(0.0, dot(vNormal, viewDir));
    float glow = pow(rim, uPower) * uIntensity;
    vec3 col = mix(uColorInner, uColorOuter, rim);
    gl_FragColor = vec4(col, glow);
  }
`;

const BACK_HALO_FRAGMENT = /* glsl */ `
  uniform vec3 uColor;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float intensity = pow(0.68 - dot(vNormal, -viewDir), 3.6);
    intensity = clamp(intensity, 0.0, 1.0);
    gl_FragColor = vec4(uColor, intensity * 0.58);
  }
`;

interface EarthProps {
  radius?: number;
  segments?: number;
  highRes?: boolean;
}

export function Earth({ radius = 2.05, segments = 64, highRes = true }: EarthProps) {
  const orbitRingRef = useRef<THREE.Group>(null);

  const textures = useMemo(() => generateEarthTextures(highRes), [highRes]);

  const atmosphereMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ATMOSPHERE_VERTEX,
        fragmentShader: ATMOSPHERE_FRAGMENT,
        uniforms: {
          uColorInner: { value: new THREE.Color("#087FFF") },
          uColorOuter: { value: new THREE.Color("#00D9FF") },
          uPower: { value: 3.1 },
          uIntensity: { value: 0.95 },
        },
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  const outerHaloMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ATMOSPHERE_VERTEX,
        fragmentShader: BACK_HALO_FRAGMENT,
        uniforms: {
          uColor: { value: new THREE.Color("#0B7FFF") },
        },
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  useEffect(() => {
    return () => {
      textures.dispose();
      atmosphereMat.dispose();
      outerHaloMat.dispose();
    };
  }, [textures, atmosphereMat, outerHaloMat]);

  useFrame((_, delta) => {
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z += delta * 0.035;
    }
  });

  return (
    <group>
      {/* Main textured planetary sphere */}
      <mesh>
        <sphereGeometry args={[radius, segments, segments]} />
        <meshStandardMaterial
          map={textures.map}
          emissive="#1494FF"
          emissiveMap={textures.emissiveMap}
          emissiveIntensity={1.4}
          roughnessMap={textures.roughnessMap}
          roughness={0.85}
          metalness={0.18}
          bumpMap={textures.bumpMap}
          bumpScale={0.035}
        />
      </mesh>

      {/* Subtle inner Fresnel atmospheric rim */}
      <mesh scale={1.015}>
        <sphereGeometry args={[radius, segments, segments]} />
        <primitive object={atmosphereMat} attach="material" />
      </mesh>

      {/* Outer volumetric halo */}
      <mesh scale={1.14}>
        <sphereGeometry args={[radius, Math.max(32, segments - 16), Math.max(32, segments - 16)]} />
        <primitive object={outerHaloMat} attach="material" />
      </mesh>

      {/* Subtle precision orbital hairline rings */}
      <group ref={orbitRingRef} rotation={[Math.PI * 0.42, 0.24, 0]}>
        <mesh>
          <torusGeometry args={[radius * 1.24, 0.004, 8, 128]} />
          <meshBasicMaterial
            color="#00D9FF"
            transparent
            opacity={0.22}
            depthWrite={false}
          />
        </mesh>
        <mesh rotation={[0.38, -0.3, 0]}>
          <torusGeometry args={[radius * 1.34, 0.003, 8, 128]} />
          <meshBasicMaterial
            color="#087FFF"
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}
