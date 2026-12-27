"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import landAtlas from "world-atlas/land-110m.json";
import { latLonToVector3 } from "@/lib/webgl";

interface EarthProps {
  radius?: number;
  segments?: number;
  highRes?: boolean;
}

function buildCoastlineGeometry(radius: number): THREE.BufferGeometry {
  const topology = landAtlas as unknown as Topology<{
    land: GeometryCollection;
  }>;
  const geo = feature(topology, topology.objects.land);
  const positions: number[] = [];

  const pushRing = (ring: number[][]) => {
    for (let i = 0; i < ring.length - 1; i++) {
      const [lonA, latA] = ring[i];
      const [lonB, latB] = ring[i + 1];
      const a = latLonToVector3(latA, lonA, radius + 0.004);
      const b = latLonToVector3(latB, lonB, radius + 0.004);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  };

  for (const feat of geo.features) {
    const geom = feat.geometry;
    if (!geom) continue;
    if (geom.type === "Polygon") {
      for (const ring of geom.coordinates) pushRing(ring);
    } else if (geom.type === "MultiPolygon") {
      for (const poly of geom.coordinates) {
        for (const ring of poly) pushRing(ring);
      }
    }
  }

  const buffer = new THREE.BufferGeometry();
  buffer.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  return buffer;
}

function buildGraticuleGeometry(radius: number): THREE.BufferGeometry {
  const positions: number[] = [];
  const step = 30;
  const seg = 64;

  // Parallels (latitude lines)
  for (let lat = -60; lat <= 60; lat += step) {
    for (let i = 0; i < seg; i++) {
      const lonA = -180 + (360 * i) / seg;
      const lonB = -180 + (360 * (i + 1)) / seg;
      const a = latLonToVector3(lat, lonA, radius + 0.001);
      const b = latLonToVector3(lat, lonB, radius + 0.001);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }

  // Meridians (longitude lines)
  for (let lon = -180; lon < 180; lon += step) {
    for (let i = 0; i < seg; i++) {
      const latA = -84 + (168 * i) / seg;
      const latB = -84 + (168 * (i + 1)) / seg;
      const a = latLonToVector3(latA, lon, radius + 0.001);
      const b = latLonToVector3(latB, lon, radius + 0.001);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }

  const buffer = new THREE.BufferGeometry();
  buffer.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  return buffer;
}

export function Earth({ radius = 2.05, segments = 48 }: EarthProps) {
  const coastGeometry = useMemo(() => buildCoastlineGeometry(radius), [radius]);
  const graticuleGeometry = useMemo(() => buildGraticuleGeometry(radius), [radius]);

  useEffect(() => {
    return () => {
      coastGeometry.dispose();
      graticuleGeometry.dispose();
    };
  }, [coastGeometry, graticuleGeometry]);

  return (
    <group>
      {/* Solid dark occluding core matching page charcoal */}
      <mesh>
        <sphereGeometry args={[radius - 0.006, segments, segments]} />
        <meshBasicMaterial color="#0E0E11" />
      </mesh>

      {/* Subtle architectural rim ring */}
      <mesh>
        <sphereGeometry args={[radius, segments, segments]} />
        <meshBasicMaterial
          color="#F3F3EE"
          transparent
          opacity={0.025}
          depthWrite={false}
        />
      </mesh>

      {/* Quiet latitude/longitude graticule wireframe */}
      <lineSegments geometry={graticuleGeometry}>
        <lineBasicMaterial
          color="#F3F3EE"
          transparent
          opacity={0.06}
          depthWrite={false}
        />
      </lineSegments>

      {/* Crisp vector continent outlines (TopoJSON land-110m) */}
      <lineSegments geometry={coastGeometry}>
        <lineBasicMaterial
          color="#F3F3EE"
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </lineSegments>
    </group>
  );
}
