"use client";

import { homeSceneBounds, homeRooms } from "@/data/homeLayout";
import type { RoomLayout } from "@/types/scene";

const roomPalette = {
  wood: {
    floor: "#C49A6A",
    base: "#b08a5a"
  },
  tile: {
    floor: "#d8d4d0",
    base: "#c8c4c0"
  },
  balcony: {
    floor: "#a89a88",
    base: "#988a78"
  }
} as const;

function toSceneX(x: number) {
  return x - homeSceneBounds.width / 2;
}

function toSceneZ(y: number) {
  return y - homeSceneBounds.height / 2;
}

function RoomFloor({ room }: { room: RoomLayout }) {
  const palette = roomPalette[room.floorMaterial ?? "wood"];

  if (room.polygon && room.polygon.length >= 3) {
    let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
    room.polygon.forEach((p) => {
      minX = Math.min(minX, p[0]);
      minZ = Math.min(minZ, p[1]);
      maxX = Math.max(maxX, p[0]);
      maxZ = Math.max(maxZ, p[1]);
    });
    const cx = toSceneX((minX + maxX) / 2);
    const cz = toSceneZ((minZ + maxZ) / 2);
    const w = maxX - minX;
    const h = maxZ - minZ;

    return (
      <group position={[cx, 0.06, cz]}>
        <mesh receiveShadow>
          <boxGeometry args={[w, 0.12, h]} />
          <meshStandardMaterial color={palette.floor} roughness={0.95} />
        </mesh>
      </group>
    );
  }

  const centerX = toSceneX(room.position.x + room.size.width / 2);
  const centerZ = toSceneZ(room.position.y + room.size.height / 2);

  return (
    <group position={[centerX, 0.06, centerZ]}>
      <mesh receiveShadow>
        <boxGeometry args={[room.size.width, 0.12, room.size.height]} />
        <meshStandardMaterial color={palette.floor} roughness={0.95} />
      </mesh>
    </group>
  );
}

export function RoomMeshes() {
  return (
    <group>
      {homeRooms.map((room) => (
        <RoomFloor key={room.id} room={room} />
      ))}
    </group>
  );
}
