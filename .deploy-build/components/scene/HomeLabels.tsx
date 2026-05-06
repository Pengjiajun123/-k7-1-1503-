"use client";

import { Html } from "@react-three/drei";
import { homeRooms, homeSceneBounds } from "@/data/homeLayout";
import type { RoomLayout } from "@/types/scene";

function toSceneX(x: number) {
  return x - homeSceneBounds.width / 2;
}

function toSceneZ(y: number) {
  return y - homeSceneBounds.height / 2;
}

function getLabelPosition(room: RoomLayout): [number, number, number] {
  if (room.polygon && room.polygon.length >= 3) {
    let cx = 0;
    let cy = 0;
    let area = 0;
    const pts = room.polygon;
    for (let i = 0; i < pts.length; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[(i + 1) % pts.length];
      const a = x0 * y1 - x1 * y0;
      area += a;
      cx += (x0 + x1) * a;
      cy += (y0 + y1) * a;
    }
    area = area / 2;
    cx = cx / (6 * area);
    cy = cy / (6 * area);
    return [toSceneX(cx), 2.0, toSceneZ(cy)];
  }

  return [
    toSceneX(room.position.x + room.size.width / 2),
    2.0,
    toSceneZ(room.position.y + room.size.height / 2)
  ];
}

export function HomeLabels() {
  return (
    <group>
      {homeRooms.map((room) => {
        const pos = getLabelPosition(room);
        return (
          <Html
            key={room.id}
            position={pos}
            center
            distanceFactor={10}
            occlude={false}
            style={{
              pointerEvents: "none",
              userSelect: "none",
              textAlign: "center",
              whiteSpace: "nowrap"
            }}
          >
            <div className="rounded-md bg-black/40 px-2 py-1 text-[11px] font-medium text-white shadow-sm backdrop-blur-sm">
              <div>{room.label}</div>
              {room.area ? <div className="text-[10px] opacity-90">{room.area}</div> : null}
            </div>
          </Html>
        );
      })}
    </group>
  );
}
