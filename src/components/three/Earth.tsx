"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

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

interface LoadedEarthMaps {
  map: THREE.Texture;
  emissiveMap: THREE.Texture;
  roughnessMap: THREE.Texture;
}

let cachedEarthMaps: LoadedEarthMaps | null = null;

function configureMap(tex: THREE.Texture, srgb: boolean) {
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 2;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}

interface EarthProps {
  radius?: number;
  segments?: number;
  highRes?: boolean;
}

export function Earth({ radius = 2.05, segments = 48 }: EarthProps) {
  const orbitRingRef = useRef<THREE.Group>(null);
  const [maps, setMaps] = useState<LoadedEarthMaps | null>(() => cachedEarthMaps);

  useEffect(() => {
    if (cachedEarthMaps) return;
    let cancelled = false;
    const loader = new THREE.TextureLoader();

    Promise.all([
      loader.loadAsync("/images/earth/albedo.webp"),
      loader.loadAsync("/images/earth/emissive.webp"),
      loader.loadAsync("/images/earth/roughness.webp"),
    ])
      .then(([albedo, emissive, roughness]) => {
        if (cancelled) return;
        const loaded: LoadedEarthMaps = {
          map: configureMap(albedo, true),
          emissiveMap: configureMap(emissive, true),
          roughnessMap: configureMap(roughness, false),
        };
        cachedEarthMaps = loaded;
        setMaps(loaded);
      })
      .catch(() => {
        // Keep base globe shader color cleanly on transient load failure
      });

    return () => {
      cancelled = true;
    };
  }, []);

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
      atmosphereMat.dispose();
      outerHaloMat.dispose();
    };
  }, [atmosphereMat, outerHaloMat]);

  useFrame((_, delta) => {
    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z += delta * 0.035;
    }
  });

  return (
    <group>
      {/* Main textured planetary sphere (renders base navy instantly, upgrades on texture load) */}
      <mesh>
        <sphereGeometry args={[radius, segments, segments]} />
        <meshStandardMaterial
          key={maps ? "textured" : "base"}
          color={maps ? "#ffffff" : "#07152c"}
          map={maps?.map ?? null}
          emissive="#1494FF"
          emissiveMap={maps?.emissiveMap ?? null}
          emissiveIntensity={maps ? 1.45 : 0.25}
          roughnessMap={maps?.roughnessMap ?? null}
          roughness={0.85}
          metalness={0.18}
        />
      </mesh>

      {/* Subtle inner Fresnel atmospheric rim */}
      <mesh scale={1.015}>
        <sphereGeometry args={[radius, segments, segments]} />
        <primitive object={atmosphereMat} attach="material" />
      </mesh>

      {/* Outer volumetric halo */}
      <mesh scale={1.14}>
        <sphereGeometry
          args={[
            radius,
            Math.max(28, segments - 12),
            Math.max(28, segments - 12),
          ]}
        />
        <primitive object={outerHaloMat} attach="material" />
      </mesh>

      {/* Subtle precision orbital hairline rings */}
      <group ref={orbitRingRef} rotation={[Math.PI * 0.42, 0.24, 0]}>
        <mesh>
          <torusGeometry args={[radius * 1.24, 0.004, 8, 96]} />
          <meshBasicMaterial
            color="#00D9FF"
            transparent
            opacity={0.22}
            depthWrite={false}
          />
        </mesh>
        <mesh rotation={[0.38, -0.3, 0]}>
          <torusGeometry args={[radius * 1.34, 0.003, 8, 96]} />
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
