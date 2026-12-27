"use client";

import { useEffect, useMemo } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import { NETWORK_HUBS, NETWORK_ROUTES, type NetworkHub } from "@/data/site";
import { createGlobeArcPoints, latLonToVector3 } from "@/lib/webgl";

interface NetworkConnectionsProps {
  radius?: number;
  selectedHubId: string | null;
  hoveredHubId: string | null;
  onSelectHub: (hub: NetworkHub) => void;
  onHoverHub: (hubId: string | null) => void;
  reducedMotion?: boolean;
}

interface ArcData {
  id: string;
  from: string;
  to: string;
  geometry: THREE.BufferGeometry;
  material: THREE.LineBasicMaterial;
  lineObject: THREE.Line;
}

export function NetworkConnections({
  radius = 2.05,
  selectedHubId,
  hoveredHubId,
  onSelectHub,
  onHoverHub,
}: NetworkConnectionsProps) {
  const hubPositions = useMemo(() => {
    const map = new Map<
      string,
      { hub: NetworkHub; pos: THREE.Vector3; normal: THREE.Vector3 }
    >();
    for (const hub of NETWORK_HUBS) {
      const pos = latLonToVector3(hub.lat, hub.lon, radius + 0.015);
      map.set(hub.id, { hub, pos, normal: pos.clone().normalize() });
    }
    return map;
  }, [radius]);

  const arcs = useMemo<ArcData[]>(() => {
    const list: ArcData[] = [];
    NETWORK_ROUTES.forEach(([fromId, toId]) => {
      const from = hubPositions.get(fromId)?.hub;
      const to = hubPositions.get(toId)?.hub;
      if (!from || !to) return;
      const pts = createGlobeArcPoints(
        from.lat,
        from.lon,
        to.lat,
        to.lon,
        radius + 0.01,
        40
      );
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      const material = new THREE.LineBasicMaterial({
        color: "#087FFF",
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      });
      const lineObject = new THREE.Line(geometry, material);
      list.push({
        id: `${fromId}-${toId}`,
        from: fromId,
        to: toId,
        geometry,
        material,
        lineObject,
      });
    });
    return list;
  }, [hubPositions, radius]);

  useEffect(() => {
    return () => {
      arcs.forEach((a) => {
        a.geometry.dispose();
        a.material.dispose();
      });
    };
  }, [arcs]);

  const focusId = hoveredHubId ?? selectedHubId;

  useEffect(() => {
    arcs.forEach((arc) => {
      const mat = arc.material;
      const connected = focusId && (arc.from === focusId || arc.to === focusId);
      if (connected) {
        mat.color.set("#00D9FF");
        mat.opacity = 0.92;
      } else if (focusId) {
        mat.color.set("#087FFF");
        mat.opacity = 0.1;
      } else {
        mat.color.set("#087FFF");
        mat.opacity = 0.28;
      }
    });
  }, [arcs, focusId]);

  const upVec = useMemo(() => new THREE.Vector3(0, 0, 1), []);

  return (
    <group>
      {/* Monochrome hairline route arcs */}
      {arcs.map((arc) => (
        <primitive key={arc.id} object={arc.lineObject} />
      ))}

      {/* Quiet interactive city hub nodes */}
      {NETWORK_HUBS.map((hub) => {
        const entry = hubPositions.get(hub.id);
        if (!entry) return null;
        const { pos, normal } = entry;
        const quat = new THREE.Quaternion().setFromUnitVectors(upVec, normal);
        const active = selectedHubId === hub.id || hoveredHubId === hub.id;
        const isLime = active || hub.isPrimary;

        return (
          <group key={hub.id} position={pos} quaternion={quat}>
            <mesh
              onClick={(e: ThreeEvent<MouseEvent>) => {
                e.stopPropagation();
                onSelectHub(hub);
              }}
              onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
                onHoverHub(hub.id);
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
                onHoverHub(null);
              }}
              scale={active ? 1.4 : hub.isPrimary ? 1.25 : 0.85}
            >
              <sphereGeometry args={[0.032, 12, 12]} />
              <meshBasicMaterial color={isLime ? "#00D9FF" : "#F5F8FF"} />
            </mesh>

            {/* Hit target */}
            <mesh
              onClick={(e: ThreeEvent<MouseEvent>) => {
                e.stopPropagation();
                onSelectHub(hub);
              }}
              onPointerOver={(e: ThreeEvent<PointerEvent>) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
                onHoverHub(hub.id);
              }}
              onPointerOut={() => {
                document.body.style.cursor = "auto";
                onHoverHub(null);
              }}
            >
              <sphereGeometry args={[0.14, 8, 8]} />
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>

            {/* Flat hairline ring for primary or active node */}
            {hub.isPrimary || active ? (
              <mesh position={[0, 0, 0.004]}>
                <ringGeometry args={[0.056, 0.072, 24]} />
                <meshBasicMaterial
                  color="#00D9FF"
                  transparent
                  opacity={active ? 0.9 : 0.55}
                  side={THREE.DoubleSide}
                  depthWrite={false}
                />
              </mesh>
            ) : null}
          </group>
        );
      })}
    </group>
  );
}
