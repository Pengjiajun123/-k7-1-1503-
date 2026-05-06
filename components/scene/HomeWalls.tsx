"use client";

import { homeRooms, homeSceneBounds } from "@/data/homeLayout";
import type { RoomKey } from "@/types/scene";

type Edge = {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  roomIds: RoomKey[];
};

function normalizeEdge(e: Edge): string {
  const eps = 0.001;
  const ax = Math.round(e.x1 / eps) * eps;
  const az = Math.round(e.z1 / eps) * eps;
  const bx = Math.round(e.x2 / eps) * eps;
  const bz = Math.round(e.z2 / eps) * eps;
  if (ax < bx || (Math.abs(ax - bx) < eps && az < bz)) {
    return `${ax},${az},${bx},${bz}`;
  }
  return `${bx},${bz},${ax},${az}`;
}

function toSceneX(x: number) {
  return x - homeSceneBounds.width / 2;
}

function toSceneZ(z: number) {
  return z - homeSceneBounds.height / 2;
}

const BALCONY_IDS: RoomKey[] = ["balconyA", "balconyB", "balconyC"];

export function HomeWalls() {
  const edgeMap = new Map<string, Edge>();

  homeRooms.forEach((room) => {
    if (room.polygon && room.polygon.length >= 3) {
      const pts = room.polygon;
      for (let i = 0; i < pts.length; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % pts.length];
        const edge: Omit<Edge, "roomIds"> = {
          x1: p1[0],
          z1: p1[1],
          x2: p2[0],
          z2: p2[1],
        };
        const key = normalizeEdge({ ...edge, roomIds: [] });
        const existing = edgeMap.get(key);
        if (existing) {
          existing.roomIds.push(room.id);
        } else {
          edgeMap.set(key, { ...edge, roomIds: [room.id] });
        }
      }
    } else {
      const x = room.position.x;
      const z = room.position.y;
      const w = room.size.width;
      const h = room.size.height;

      const edges: Omit<Edge, "roomIds">[] = [
        { x1: x, z1: z, x2: x + w, z2: z },
        { x1: x + w, z1: z, x2: x + w, z2: z + h },
        { x1: x + w, z1: z + h, x2: x, z2: z + h },
        { x1: x, z1: z + h, x2: x, z2: z },
      ];

      edges.forEach((e) => {
        const key = normalizeEdge({ ...e, roomIds: [] });
        const existing = edgeMap.get(key);
        if (existing) {
          existing.roomIds.push(room.id);
        } else {
          edgeMap.set(key, { ...e, roomIds: [room.id] });
        }
      });
    }
  });

  const walls = Array.from(edgeMap.values()).map((edge) => {
    const cx = toSceneX((edge.x1 + edge.x2) / 2);
    const cz = toSceneZ((edge.z1 + edge.z2) / 2);
    const dx = edge.x2 - edge.x1;
    const dz = edge.z2 - edge.z1;
    const isHorizontal = Math.abs(dz) < 0.01;
    const length = isHorizontal ? dx : dz;

    const isBalconyOnly = edge.roomIds.length === 1 && edge.roomIds.every((id) => BALCONY_IDS.includes(id));
    const wallHeight = isBalconyOnly ? 1.2 : 3.0;
    const wallThickness = 0.32;

    return {
      key: normalizeEdge(edge),
      position: [cx, wallHeight / 2, cz] as [number, number, number],
      args: isHorizontal
        ? ([length, wallHeight, wallThickness] as [number, number, number])
        : ([wallThickness, wallHeight, length] as [number, number, number]),
      isBalconyOnly,
    };
  });

  return (
    <group>
      {walls.map((w) => (
        <mesh
          key={w.key}
          position={w.position}
          castShadow
          receiveShadow
        >
          <boxGeometry args={w.args} />
          <meshStandardMaterial
            color={w.isBalconyOnly ? "#d4c8b8" : "#f5f0e8"}
            roughness={0.95}
            metalness={0.02}
          />
        </mesh>
      ))}
    </group>
  );
}
