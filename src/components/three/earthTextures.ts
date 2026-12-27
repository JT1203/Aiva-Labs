import * as THREE from "three";
import { feature, mesh } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import countriesTopology from "world-atlas/countries-110m.json";
import { NETWORK_HUBS } from "@/data/site";

export interface EarthTextureSet {
  map: THREE.CanvasTexture;
  emissiveMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  dispose: () => void;
}

// Deterministic pseudo-random for crisp consistent city lights & terrain texture
function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Major real-world metropolitan clusters (lat, lon, spreadDeg, count, intensity)
const CITY_CLUSTERS: [number, number, number, number, number][] = [
  // India
  [22.3, 70.8, 3.2, 26, 1.0], // Gujarat / Rajkot / Ahmedabad
  [19.07, 72.87, 3.5, 34, 1.0], // Mumbai / Pune
  [28.61, 77.2, 4.2, 38, 1.0], // Delhi NCR
  [12.97, 77.59, 4.0, 28, 0.9], // Bengaluru / Hyderabad / Chennai
  [22.57, 88.36, 3.5, 22, 0.8], // Kolkata
  // Middle East
  [25.2, 55.27, 3.0, 28, 1.0], // Dubai / Abu Dhabi
  [24.71, 46.67, 4.0, 18, 0.75], // Riyadh
  [30.04, 31.23, 2.8, 22, 0.85], // Cairo
  // Europe
  [51.5, -0.13, 3.8, 36, 1.0], // London / UK
  [48.85, 2.35, 5.2, 42, 0.95], // France / Benelux / Germany
  [45.46, 9.19, 4.2, 28, 0.9], // Italy
  [40.41, -3.7, 3.8, 20, 0.8], // Spain
  [55.75, 37.61, 4.2, 22, 0.75], // Moscow
  // North America
  [40.71, -74.0, 4.8, 48, 1.0], // US Northeast
  [41.87, -87.62, 5.0, 30, 0.85], // Midwest
  [29.76, -95.36, 4.8, 28, 0.85], // Texas
  [34.05, -118.24, 3.8, 34, 1.0], // SoCal
  [37.77, -122.41, 3.2, 28, 1.0], // Bay Area
  [43.65, -79.38, 3.2, 18, 0.8], // Toronto
  [19.43, -99.13, 3.0, 18, 0.75], // Mexico City
  // East & Southeast Asia
  [35.67, 139.65, 3.2, 40, 1.0], // Tokyo / Osaka
  [37.56, 126.97, 2.2, 24, 0.95], // Seoul
  [31.23, 121.47, 5.5, 44, 0.95], // East China
  [22.32, 114.17, 3.5, 30, 0.95], // Hong Kong / Shenzhen
  [1.35, 103.82, 2.2, 24, 1.0], // Singapore
  [13.75, 100.5, 3.2, 18, 0.75], // Bangkok
  [-6.2, 106.8, 3.2, 16, 0.7], // Jakarta
  // Oceania & South America & Africa
  [-33.86, 151.2, 3.0, 22, 0.95], // Sydney / Melbourne
  [-23.55, -46.63, 4.0, 26, 0.85], // Sao Paulo / Rio
  [-34.6, -58.38, 2.8, 16, 0.7], // Buenos Aires
  [-26.2, 28.04, 3.2, 16, 0.7], // Johannesburg
  [6.52, 3.37, 2.6, 14, 0.65], // Lagos
];

function createCanvas(width: number, height: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  return c;
}

function projectLonLat(
  lon: number,
  lat: number,
  width: number,
  height: number
): [number, number] {
  const x = ((lon + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return [x, y];
}

function drawRing(
  ctx: CanvasRenderingContext2D,
  ring: number[][],
  width: number,
  height: number
) {
  if (ring.length < 2) return;
  let [prevLon, prevLat] = ring[0];
  let [x, y] = projectLonLat(prevLon, prevLat, width, height);
  ctx.moveTo(x, y);

  for (let i = 1; i < ring.length; i++) {
    const [lon, lat] = ring[i];
    [x, y] = projectLonLat(lon, lat, width, height);
    // Avoid anti-meridian horizontal streaks across the whole map
    if (Math.abs(lon - prevLon) > 180) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
    prevLon = lon;
    prevLat = lat;
  }
}

function drawGeometryPath(
  ctx: CanvasRenderingContext2D,
  geom: GeoJSON.Geometry,
  width: number,
  height: number
) {
  if (geom.type === "Polygon") {
    for (const ring of geom.coordinates) {
      drawRing(ctx, ring, width, height);
    }
  } else if (geom.type === "MultiPolygon") {
    for (const polygon of geom.coordinates) {
      for (const ring of polygon) {
        drawRing(ctx, ring, width, height);
      }
    }
  } else if (geom.type === "LineString") {
    drawRing(ctx, geom.coordinates, width, height);
  } else if (geom.type === "MultiLineString") {
    for (const line of geom.coordinates) {
      drawRing(ctx, line, width, height);
    }
  }
}

const textureCache = new Map<string, EarthTextureSet>();

export function generateEarthTextures(highRes = false): EarthTextureSet {
  const key = highRes ? "high" : "std";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const width = highRes ? 1536 : 1024;
  const height = highRes ? 768 : 512;

  const topo = countriesTopology as unknown as Topology<{
    countries: GeometryCollection;
    land: GeometryCollection;
  }>;

  const landCollection = feature(topo, topo.objects.land);
  const countriesMesh = mesh(topo, topo.objects.countries, (a, b) => a !== b);
  const coastMesh = mesh(topo, topo.objects.land);

  // 1. ALBEDO MAP
  const albedoCanvas = createCanvas(width, height);
  const aCtx = albedoCanvas.getContext("2d")!;

  // Deep ocean gradient (darker at poles, richer navy at equator)
  const oceanGrad = aCtx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, "#030710");
  oceanGrad.addColorStop(0.22, "#050d1d");
  oceanGrad.addColorStop(0.5, "#07152c");
  oceanGrad.addColorStop(0.78, "#050d1d");
  oceanGrad.addColorStop(1, "#030710");
  aCtx.fillStyle = oceanGrad;
  aCtx.fillRect(0, 0, width, height);

  // Subtle lat/lon digital graticule over ocean
  aCtx.strokeStyle = "rgba(8, 127, 255, 0.085)";
  aCtx.lineWidth = highRes ? 1 : 0.75;
  aCtx.beginPath();
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * width;
    aCtx.moveTo(x, 0);
    aCtx.lineTo(x, height);
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    aCtx.moveTo(0, y);
    aCtx.lineTo(width, y);
  }
  aCtx.stroke();

  // Subtle coastal bathymetry glow (single pass for crisp fast startup)
  aCtx.save();
  aCtx.beginPath();
  drawGeometryPath(aCtx, coastMesh, width, height);
  aCtx.strokeStyle = "rgba(8, 127, 255, 0.24)";
  aCtx.lineWidth = highRes ? 8 : 5;
  aCtx.stroke();
  aCtx.restore();

  // Continents base fill
  aCtx.save();
  aCtx.beginPath();
  for (const geom of landCollection.features.map((f) => f.geometry)) {
    if (geom) drawGeometryPath(aCtx, geom, width, height);
  }
  const landGrad = aCtx.createLinearGradient(0, 0, 0, height);
  landGrad.addColorStop(0, "#102138");
  landGrad.addColorStop(0.5, "#0d1f3a");
  landGrad.addColorStop(1, "#0f2035");
  aCtx.fillStyle = landGrad;
  aCtx.fill("evenodd");

  // Clip inside land to paint subtle micro elevation / digital dot matrix
  aCtx.clip("evenodd");
  const rng = mulberry32(4207);
  for (let i = 0; i < (highRes ? 700 : 400); i++) {
    const x = rng() * width;
    const y = rng() * height;
    const r = (rng() * 14 + 4) * (highRes ? 1.4 : 1);
    const alpha = rng() * 0.055;
    aCtx.fillStyle =
      rng() > 0.35
        ? `rgba(28, 86, 155, ${alpha})`
        : `rgba(0, 180, 230, ${alpha * 0.7})`;
    aCtx.beginPath();
    aCtx.arc(x, y, r, 0, Math.PI * 2);
    aCtx.fill();
  }
  aCtx.restore();

  // Crisp subtle country borders
  aCtx.beginPath();
  drawGeometryPath(aCtx, countriesMesh, width, height);
  aCtx.strokeStyle = "rgba(64, 152, 255, 0.24)";
  aCtx.lineWidth = highRes ? 0.9 : 0.65;
  aCtx.stroke();

  // Luminous coastline contour
  aCtx.beginPath();
  drawGeometryPath(aCtx, coastMesh, width, height);
  aCtx.strokeStyle = "rgba(0, 217, 255, 0.62)";
  aCtx.lineWidth = highRes ? 1.4 : 1.0;
  aCtx.stroke();

  // 2. EMISSIVE MAP (city lights + glowing coastlines + hub halos)
  const emissiveCanvas = createCanvas(width, height);
  const eCtx = emissiveCanvas.getContext("2d")!;
  eCtx.fillStyle = "#000000";
  eCtx.fillRect(0, 0, width, height);

  // Faint luminous coastline on emissive channel
  eCtx.beginPath();
  drawGeometryPath(eCtx, coastMesh, width, height);
  eCtx.strokeStyle = "rgba(0, 165, 255, 0.32)";
  eCtx.lineWidth = highRes ? 1.3 : 0.9;
  eCtx.stroke();

  // Faint inner border trace
  eCtx.beginPath();
  drawGeometryPath(eCtx, countriesMesh, width, height);
  eCtx.strokeStyle = "rgba(8, 127, 255, 0.14)";
  eCtx.lineWidth = highRes ? 0.7 : 0.5;
  eCtx.stroke();

  // City light clusters
  const cityRng = mulberry32(9901);
  for (const [lat, lon, spread, count, intensity] of CITY_CLUSTERS) {
    const [cx, cy] = projectLonLat(lon, lat, width, height);
    const haloRadius = spread * (width / 360) * 1.65;

    const halo = eCtx.createRadialGradient(cx, cy, 0, cx, cy, haloRadius);
    halo.addColorStop(0, `rgba(0, 217, 255, ${0.32 * intensity})`);
    halo.addColorStop(0.45, `rgba(8, 127, 255, ${0.12 * intensity})`);
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    eCtx.fillStyle = halo;
    eCtx.beginPath();
    eCtx.arc(cx, cy, haloRadius, 0, Math.PI * 2);
    eCtx.fill();

    for (let i = 0; i < count; i++) {
      const a = cityRng() * Math.PI * 2;
      const dist = Math.pow(cityRng(), 1.6) * spread;
      const px = ((lon + Math.cos(a) * dist + 180) / 360) * width;
      const py = ((90 - (lat + Math.sin(a) * dist * 0.7)) / 180) * height;
      const size = (cityRng() * 1.45 + 0.5) * (highRes ? 1.1 : 0.75);
      const bright = (cityRng() * 0.55 + 0.45) * intensity;

      eCtx.fillStyle =
        cityRng() > 0.35
          ? `rgba(170, 240, 255, ${bright})`
          : `rgba(80, 175, 255, ${bright})`;
      eCtx.beginPath();
      eCtx.arc(px, py, size, 0, Math.PI * 2);
      eCtx.fill();
    }
  }

  // Extra highlight bloom under AIVA Network Hubs
  for (const hub of NETWORK_HUBS) {
    const [hx, hy] = projectLonLat(hub.lon, hub.lat, width, height);
    const r = (hub.isPrimary ? 24 : 15) * (highRes ? 1 : 0.6);
    const g = eCtx.createRadialGradient(hx, hy, 0, hx, hy, r);
    g.addColorStop(0, hub.isPrimary ? "rgba(255,255,255,0.95)" : "rgba(0,217,255,0.85)");
    g.addColorStop(0.35, "rgba(0,217,255,0.45)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    eCtx.fillStyle = g;
    eCtx.beginPath();
    eCtx.arc(hx, hy, r, 0, Math.PI * 2);
    eCtx.fill();
  }

  // 3. ROUGHNESS MAP (oceans smooth & glossy, continents matte)
  const roughCanvas = createCanvas(width, height);
  const rCtx = roughCanvas.getContext("2d")!;
  rCtx.fillStyle = "#525252"; // oceans (~0.32 roughness -> crisp specular reflection)
  rCtx.fillRect(0, 0, width, height);
  rCtx.beginPath();
  for (const geom of landCollection.features.map((f) => f.geometry)) {
    if (geom) drawGeometryPath(rCtx, geom, width, height);
  }
  rCtx.fillStyle = "#d4d4d4"; // continents (~0.83 roughness -> matte)
  rCtx.fill("evenodd");

  // 4. BUMP MAP (elevated continents + crisp coastal bevel)
  const bumpCanvas = createCanvas(width, height);
  const bCtx = bumpCanvas.getContext("2d")!;
  bCtx.fillStyle = "#181818";
  bCtx.fillRect(0, 0, width, height);
  bCtx.beginPath();
  for (const geom of landCollection.features.map((f) => f.geometry)) {
    if (geom) drawGeometryPath(bCtx, geom, width, height);
  }
  bCtx.fillStyle = "#8a8a8a";
  bCtx.fill("evenodd");
  bCtx.strokeStyle = "#cfcfcf";
  bCtx.lineWidth = highRes ? 2 : 1.2;
  bCtx.stroke();

  const configure = (canvas: HTMLCanvasElement, srgb: boolean) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.anisotropy = 2;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  };

  const map = configure(albedoCanvas, true);
  const emissiveMap = configure(emissiveCanvas, true);
  const roughnessMap = configure(roughCanvas, false);
  const bumpMap = configure(bumpCanvas, false);

  const result: EarthTextureSet = {
    map,
    emissiveMap,
    roughnessMap,
    bumpMap,
    dispose: () => {
      // Cached globally for instant re-mounting on scroll back to hero
    },
  };
  textureCache.set(key, result);
  return result;
}
