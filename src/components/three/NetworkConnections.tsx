"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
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
  curve: THREE.CatmullRomCurve3;
  geometry: THREE.BufferGeometry;
  material: THREE.LineBasicMaterial;
  lineObject: THREE.Line;
  speed: number;
  phase: number;
}

export function NetworkConnections({
  radius = 2.05,
  selectedHubId,
  hoveredHubId,
  onSelectHub,
  onHoverHub,
  reducedMotion = false,
}: NetworkConnectionsProps) {
  const pulseInstRef = useRef<THREE.InstancedMesh>(null);
  const beaconRingsRef = useRef<(THREE.Mesh | null)[]>([]);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const hubPositions = useMemo(() => {
    const map = new Map<string, { hub: NetworkHub; pos: THREE.Vector3; normal: THREE.Vector3 }>();
    for (const hub of NETWORK_HUBS) {
      const pos = latLonToVector3(hub.lat, hub.lon, radius + 0.015);
      map.set(hub.id, { hub, pos, normal: pos.clone().normalize() });
    }
    return map;
  }, [radius]);

  const arcs = useMemo<ArcData[]>(() => {
    const list: ArcData[] = [];
    NETWORK_ROUTES.forEach(([fromId, toId], idx) => {
      const from = hubPositions.get(fromId)?.hub;
      const to = hubPositions.get(toId)?.hub;
      if (!from || !to) return;
      const pts = createGlobeArcPoints(from.lat, from.lon, to.lat, to.lon, radius + 0.012, 48);
      const geometry = new THREE.BufferGeometry().setFromPoints(pts);
      const material = new THREE.LineBasicMaterial({
        color: "#00C8FF",
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const lineObject = new THREE.Line(geometry, material);
      const curve = new THREE.CatmullRomCurve3(pts);
      list.push({
        id: `${fromId}-${toId}`,
        from: fromId,
        to: toId,
        curve,
        geometry,
        material,
        lineObject,
        speed: 0.16 + (idx % 4) * 0.035,
        phase: (idx * 0.27) % 1,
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
        mat.color.set("#67ECFF");
        mat.opacity = 0.92;
      } else if (focusId) {
        mat.color.set("#087FFF");
        mat.opacity = 0.16;
      } else {
        mat.color.set("#00C8FF");
        mat.opacity = 0.42;
      }
    });
  }, [arcs, focusId]);

  const tmpPos = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0.35 : clock.getElapsedTime();

    // Travelling particles along arcs (2 pulses per route)
    const mesh = pulseInstRef.current;
    if (mesh) {
      arcs.forEach((arc, i) => {
        const connected = focusId && (arc.from === focusId || arc.to === focusId);
        for (let p = 0; p < 2; p++) {
          const instanceIdx = i * 2 + p;
          const progress = (t * arc.speed + arc.phase + p * 0.5) % 1;
          arc.curve.getPoint(progress, tmpPos);
          dummy.position.copy(tmpPos);
          const s = connected ? 1.45 : 0.95;
          dummy.scale.setScalar(s * (0.75 + Math.sin(progress * Math.PI) * 0.55));
          dummy.updateMatrix();
          mesh.setMatrixAt(instanceIdx, dummy.matrix);
        }
      });
      mesh.instanceMatrix.needsUpdate = true;
    }

    // Subtle pulsing surface rings on each city node
    NETWORK_HUBS.forEach((hub, idx) => {
      const ring = beaconRingsRef.current[idx];
      if (!ring) return;
      const pulse = (t * (hub.isPrimary ? 1.05 : 0.72) + idx * 0.19) % 1;
      const scale = 0.85 + pulse * (hub.isPrimary ? 2.4 : 1.7);
      ring.scale.setScalar(scale);
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - pulse) * (hub.isPrimary ? 0.85 : 0.55);
    });
  });

  const upVec = useMemo(() => new THREE.Vector3(0, 0, 1), []);

  return (
    <group>
      {/* Curved network route lines */}
      {arcs.map((arc) => (
        <primitive key={arc.id} object={arc.lineObject} />
      ))}

      {/* Instanced glowing particles travelling along routes */}
      <instancedMesh
        ref={pulseInstRef}
        args={[undefined, undefined, arcs.length * 2]}
        frustumCulled={false}
      >
        <sphereGeometry args={[0.022, 8, 8]} />
        <meshBasicMaterial
          color="#BFF7FF"
          transparent
          opacity={0.95}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>

      {/* Interactive city hub nodes */}
      {NETWORK_HUBS.map((hub, idx) => {
        const entry = hubPositions.get(hub.id);
        if (!entry) return null;
        const { pos, normal } = entry;
        const quat = new THREE.Quaternion().setFromUnitVectors(upVec, normal);
        const active = selectedHubId === hub.id || hoveredHubId === hub.id;

        return (
          <group key={hub.id} position={pos} quaternion={quat}>
            {/* Core glowing node */}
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
              scale={active ? 1.55 : hub.isPrimary ? 1.25 : 1}
            >
              <sphereGeometry args={[0.036, 14, 14]} />
              <meshBasicMaterial
                color={active ? "#FFFFFF" : hub.isPrimary ? "#00F0FF" : "#38BDFF"}
              />
            </mesh>

            {/* Invisible wider hit target for effortless clicking/touch */}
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

            {/* Surface beacon halo ring */}
            <mesh
              ref={(el) => {
                beaconRingsRef.current[idx] = el;
              }}
              position={[0, 0, 0.004]}
            >
              <ringGeometry args={[0.04, 0.056, 24]} />
              <meshBasicMaterial
                color={hub.isPrimary ? "#00D9FF" : "#087FFF"}
                transparent
                opacity={0.6}
                side={THREE.DoubleSide}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>

            {/* Vertical light spike for primary/active hub */}
            {hub.isPrimary || active ? (
              <mesh position={[0, 0, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.002, 0.011, 0.28, 8]} />
                <meshBasicMaterial
                  color="#00D9FF"
                  transparent
                  opacity={active ? 0.8 : 0.45}
                  blending={THREE.AdditiveBlending}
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
