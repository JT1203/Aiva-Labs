import * as THREE from "three";

export type QualityTier = "high" | "balanced" | "low" | "fallback";

export interface QualityConfig {
  tier: QualityTier;
  dpr: [number, number];
  particleScale: number;
  sphereSegments: number;
  allowHighResTextures: boolean;
  reducedMotion: boolean;
  isTouch: boolean;
}

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function computeQualityConfig(): QualityConfig {
  if (typeof window === "undefined") {
    return {
      tier: "balanced",
      dpr: [1, 1.5],
      particleScale: 0.75,
      sphereSegments: 48,
      allowHighResTextures: false,
      reducedMotion: false,
      isTouch: false,
    };
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const hasWebGL = detectWebGLSupport();

  if (!hasWebGL) {
    return {
      tier: "fallback",
      dpr: [1, 1],
      particleScale: 0,
      sphereSegments: 0,
      allowHighResTextures: false,
      reducedMotion,
      isTouch,
    };
  }

  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const deviceMemory =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 4;

  if (width < 768 || cores <= 2 || deviceMemory <= 2) {
    return {
      tier: "low",
      dpr: [1, 1],
      particleScale: 0.4,
      sphereSegments: 32,
      allowHighResTextures: false,
      reducedMotion,
      isTouch,
    };
  }

  if (width < 1280 || cores <= 4 || deviceMemory <= 4 || isTouch) {
    return {
      tier: "balanced",
      dpr: [1, 1.25],
      particleScale: 0.65,
      sphereSegments: 42,
      allowHighResTextures: false,
      reducedMotion,
      isTouch,
    };
  }

  return {
    tier: "high",
    dpr: [1, 1.5],
    particleScale: 0.9,
    sphereSegments: 52,
    allowHighResTextures: false,
    reducedMotion,
    isTouch,
  };
}

/**
 * Matches Three.js SphereGeometry equirectangular UV projection exactly
 * so lat/lon points align with continent textures painted with
 * x = (lon + 180) / 360 * W, y = (90 - lat) / 180 * H.
 */
export function latLonToVector3(
  lat: number,
  lon: number,
  radius: number
): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return new THREE.Vector3(x, y, z);
}

/**
 * Builds a smooth elevated great-circle arc between two surface points.
 */
export function createGlobeArcPoints(
  startLat: number,
  startLon: number,
  endLat: number,
  endLon: number,
  radius: number,
  segments = 48
): THREE.Vector3[] {
  const start = latLonToVector3(startLat, startLon, radius);
  const end = latLonToVector3(endLat, endLon, radius);

  const distance = start.distanceTo(end);
  const midHeight = radius + Math.min(0.62, Math.max(0.18, distance * 0.24));

  const p1 = start.clone().lerp(end, 0.33).normalize().multiplyScalar(midHeight);
  const p2 = start.clone().lerp(end, 0.66).normalize().multiplyScalar(midHeight);

  const curve = new THREE.CubicBezierCurve3(start, p1, p2, end);
  return curve.getPoints(segments);
}
