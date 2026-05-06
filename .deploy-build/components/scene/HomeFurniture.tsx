"use client";

import { homeFurniture, homeSceneBounds } from "@/data/homeLayout";
import type { FurnitureLayout } from "@/types/scene";

function toSceneX(x: number) {
  return x - homeSceneBounds.width / 2;
}

function toSceneZ(y: number) {
  return y - homeSceneBounds.height / 2;
}

const tonePalette = {
  light: "#f1e7db",
  wood: "#c89b72",
  accent: "#d97757",
  dark: "#5c524b",
  white: "#faf8f5"
} as const;

function FurnitureMesh({ item }: { item: FurnitureLayout }) {
  const centerX = toSceneX(item.position.x + item.size.width / 2);
  const centerZ = toSceneZ(item.position.y + item.size.height / 2);
  const rotationY = ((item.rotation ?? 0) * Math.PI) / 180;
  const color = tonePalette[item.tone ?? "light"];

  const heightByType: Partial<Record<FurnitureLayout["type"], number>> = {
    sofa: 2.0,
    bed: 1.35,
    diningTable: 1.25,
    teaTable: 0.9,
    coffeeTable: 0.65,
    tvConsole: 1.0,
    desk: 1.15,
    cabinet: 1.9,
    wardrobe: 2.6,
    chair: 1.1,
    plant: 1.2,
    washer: 1.6,
    sink: 1.2,
    rug: 0.04,
    bathtub: 1.0,
    toilet: 1.1,
    fridge: 2.8,
    kitchenCounter: 1.5
  };

  const height = heightByType[item.type] ?? 1.0;

  return (
    <group key={item.id} position={[centerX, height / 2 + 0.08, centerZ]} rotation={[0, rotationY, 0]}>
      {/* Base body fallback */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[item.size.width, height, item.size.height]} />
        <meshStandardMaterial color={color} roughness={item.tone === "wood" ? 0.75 : 0.92} metalness={0.04} />
      </mesh>

      {/* ========== SOFA ========== */}
      {item.type === "sofa" ? (
        item.size.width > item.size.height ? (
          // Chaise section (shorter back)
          <>
            <mesh castShadow position={[0, height / 2 - 0.12, 0]}>
              <boxGeometry args={[item.size.width * 0.94, 0.3, item.size.height * 0.94]} />
              <meshStandardMaterial color="#e8ddd0" roughness={1} />
            </mesh>
            <mesh castShadow position={[0, height / 2 + 0.08, -item.size.height * 0.22]}>
              <boxGeometry args={[item.size.width * 0.94, 0.35, 0.1]} />
              <meshStandardMaterial color="#e8ddd0" roughness={1} />
            </mesh>
          </>
        ) : (
          // Main sofa with armrests
          <>
            <mesh castShadow position={[0, height / 2 - 0.12, 0]}>
              <boxGeometry args={[item.size.width * 0.92, 0.32, item.size.height * 0.92]} />
              <meshStandardMaterial color="#e8ddd0" roughness={1} />
            </mesh>
            <mesh castShadow position={[0, height / 2 + 0.12, -item.size.height * 0.28]}>
              <boxGeometry args={[item.size.width * 0.92, 0.45, item.size.height * 0.32]} />
              <meshStandardMaterial color="#e8ddd0" roughness={1} />
            </mesh>
            <mesh castShadow position={[-item.size.width * 0.36, height / 2 - 0.02, 0]}>
              <boxGeometry args={[item.size.width * 0.16, 0.55, item.size.height * 0.82]} />
              <meshStandardMaterial color="#e8ddd0" roughness={1} />
            </mesh>
            <mesh castShadow position={[item.size.width * 0.36, height / 2 - 0.02, 0]}>
              <boxGeometry args={[item.size.width * 0.16, 0.55, item.size.height * 0.82]} />
              <meshStandardMaterial color="#e8ddd0" roughness={1} />
            </mesh>
          </>
        )
      ) : null}

      {/* ========== BED ========== */}
      {item.type === "bed" ? (
        <>
          {/* Mattress */}
          <mesh castShadow position={[0, height / 2 + 0.04, 0]}>
            <boxGeometry args={[item.size.width * 0.86, 0.15, item.size.height * 0.76]} />
            <meshStandardMaterial color="#faf8f5" roughness={0.94} />
          </mesh>
          {/* Duvet / bed runner */}
          <mesh castShadow position={[0, height / 2 + 0.14, item.size.height * 0.1]}>
            <boxGeometry args={[item.size.width * 0.88, 0.08, item.size.height * 0.45]} />
            <meshStandardMaterial color="#d4c4b0" roughness={1} />
          </mesh>
          {/* Pillows */}
          <mesh castShadow position={[-item.size.width * 0.22, height / 2 + 0.18, -item.size.height * 0.22]}>
            <boxGeometry args={[item.size.width * 0.32, 0.1, item.size.height * 0.14]} />
            <meshStandardMaterial color="#e6d7c7" roughness={0.95} />
          </mesh>
          <mesh castShadow position={[item.size.width * 0.22, height / 2 + 0.18, -item.size.height * 0.22]}>
            <boxGeometry args={[item.size.width * 0.32, 0.1, item.size.height * 0.14]} />
            <meshStandardMaterial color="#e6d7c7" roughness={0.95} />
          </mesh>
          {/* Upholstered headboard */}
          <mesh castShadow position={[0, height / 2 + 0.35, -item.size.height * 0.42]}>
            <boxGeometry args={[item.size.width * 0.92, 0.55, 0.1]} />
            <meshStandardMaterial color="#d8c8b8" roughness={0.95} />
          </mesh>
          {/* Nightstand side tables (attached visual) */}
          <mesh castShadow position={[-item.size.width * 0.55, height / 2 - 0.25, -item.size.height * 0.25]}>
            <boxGeometry args={[item.size.width * 0.18, 0.5, 0.4]} />
            <meshStandardMaterial color="#5c524b" roughness={0.9} />
          </mesh>
          <mesh castShadow position={[item.size.width * 0.55, height / 2 - 0.25, -item.size.height * 0.25]}>
            <boxGeometry args={[item.size.width * 0.18, 0.5, 0.4]} />
            <meshStandardMaterial color="#5c524b" roughness={0.9} />
          </mesh>
        </>
      ) : null}

      {/* ========== TABLES ========== */}
      {item.type === "diningTable" || item.type === "teaTable" || item.type === "desk" ? (
        <>
          <mesh castShadow position={[0, height / 2 + 0.1, 0]}>
            <boxGeometry args={[item.size.width, 0.15, item.size.height]} />
            <meshStandardMaterial color={color} roughness={0.78} />
          </mesh>
          {[-1, 1].flatMap((x) =>
            [-1, 1].map((z) => (
              <mesh
                key={`${item.id}-${x}-${z}`}
                castShadow
                position={[x * (item.size.width * 0.36), -0.05, z * (item.size.height * 0.36)]}
              >
                <boxGeometry args={[0.18, height, 0.18]} />
                <meshStandardMaterial color="#7a5c40" roughness={0.9} />
              </mesh>
            ))
          )}
        </>
      ) : null}

      {/* ========== CHAIR ========== */}
      {item.type === "chair" ? (
        <>
          <mesh castShadow position={[0, height / 2 + 0.04, -item.size.height * 0.1]}>
            <boxGeometry args={[item.size.width, 0.08, item.size.height * 0.4]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
          <mesh castShadow position={[0, height / 2 + 0.2, -item.size.height * 0.32]}>
            <boxGeometry args={[item.size.width, 0.35, 0.06]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
        </>
      ) : null}

      {/* ========== PLANT ========== */}
      {item.type === "plant" ? (
        <mesh castShadow position={[0, height / 2 + 0.65, 0]}>
          <sphereGeometry args={[0.7, 16, 16]} />
          <meshStandardMaterial color="#6b8a5a" roughness={1} />
        </mesh>
      ) : null}

      {/* ========== WARDROBE ========== */}
      {item.type === "wardrobe" ? (
        <>
          <mesh castShadow position={[0, height / 2 + 0.08, 0]}>
            <boxGeometry args={[item.size.width * 0.92, 0.12, item.size.height * 0.9]} />
            <meshStandardMaterial color="#ffffff" roughness={0.5} metalness={0.05} />
          </mesh>
          {/* Sliding door lines */}
          <mesh castShadow position={[0, 0, item.size.height * 0.05]}>
            <boxGeometry args={[item.size.width * 0.88, height * 0.85, 0.04]} />
            <meshStandardMaterial color="#f0f0f0" roughness={0.4} metalness={0.05} />
          </mesh>
          <mesh castShadow position={[0, 0, item.size.height * 0.05]}>
            <boxGeometry args={[0.02, height * 0.85, 0.045]} />
            <meshStandardMaterial color="#d0d0d0" roughness={0.5} />
          </mesh>
        </>
      ) : null}

      {/* ========== CABINET (nightstand/drawer) ========== */}
      {item.type === "cabinet" ? (
        <>
          <mesh castShadow position={[0, height / 2 + 0.08, 0]}>
            <boxGeometry args={[item.size.width * 0.9, 0.12, item.size.height * 0.9]} />
            <meshStandardMaterial color="#e8e0d8" roughness={0.88} />
          </mesh>
          <mesh castShadow position={[0, 0, item.size.height * 0.05]}>
            <boxGeometry args={[item.size.width * 0.82, height * 0.8, 0.04]} />
            <meshStandardMaterial color="#d8d0c8" roughness={0.9} />
          </mesh>
        </>
      ) : null}

      {/* ========== TV CONSOLE ========== */}
      {item.type === "tvConsole" ? (
        <>
          <mesh castShadow position={[0, height / 2 + 0.28, item.size.height * 0.05]}>
            <boxGeometry args={[item.size.width * 0.75, 0.55, 0.06]} />
            <meshStandardMaterial color="#1a1a1a" roughness={0.5} metalness={0.2} />
          </mesh>
          {/* Console base shelf */}
          <mesh castShadow position={[0, height / 2 - 0.15, item.size.height * 0.12]}>
            <boxGeometry args={[item.size.width * 0.85, 0.15, item.size.height * 0.35]} />
            <meshStandardMaterial color="#e8e0d8" roughness={0.85} />
          </mesh>
        </>
      ) : null}

      {/* ========== RUG ========== */}
      {item.type === "rug" ? (
        <mesh castShadow position={[0, -height / 2 + 0.02, 0]}>
          <boxGeometry args={[item.size.width, 0.03, item.size.height]} />
          <meshStandardMaterial color="#d8c8b8" roughness={1} />
        </mesh>
      ) : null}

      {/* ========== BATHTUB / SHOWER ========== */}
      {item.type === "bathtub" ? (
        <>
          <mesh castShadow position={[0, height / 2 + 0.12, 0]}>
            <boxGeometry args={[item.size.width * 0.9, 0.2, item.size.height * 0.9]} />
            <meshStandardMaterial color="#ffffff" roughness={0.3} metalness={0.1} />
          </mesh>
          {/* Glass shower partition */}
          {item.size.width < item.size.height ? (
            <mesh castShadow position={[item.size.width * 0.35, height / 2 + 0.4, 0]}>
              <boxGeometry args={[0.04, 0.8, item.size.height * 0.85]} />
              <meshStandardMaterial color="#a8d8f0" roughness={0.15} metalness={0.1} transparent opacity={0.35} />
            </mesh>
          ) : null}
        </>
      ) : null}

      {/* ========== TOILET ========== */}
      {item.type === "toilet" ? (
        <>
          <mesh castShadow position={[0, height / 2 - 0.15, 0]}>
            <boxGeometry args={[item.size.width * 0.65, height * 0.55, item.size.height * 0.65]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
          <mesh castShadow position={[0, height / 2 + 0.2, -item.size.height * 0.12]}>
            <boxGeometry args={[item.size.width * 0.65, 0.35, 0.08]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
        </>
      ) : null}

      {/* ========== FRIDGE ========== */}
      {item.type === "fridge" ? (
        <mesh castShadow position={[0, 0, 0]}>
          <boxGeometry args={[item.size.width, height, item.size.height]} />
          <meshStandardMaterial color="#f5f5f5" roughness={0.3} metalness={0.15} />
        </mesh>
      ) : null}

      {/* ========== KITCHEN COUNTER ========== */}
      {item.type === "kitchenCounter" ? (
        <>
          <mesh castShadow position={[0, height / 2 + 0.04, 0]}>
            <boxGeometry args={[item.size.width, 0.08, item.size.height]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
          {/* Upper cabinets for some counters */}
          {item.size.width > item.size.height && item.size.width > 10 ? (
            <mesh castShadow position={[0, height + 0.8, 0]}>
              <boxGeometry args={[item.size.width * 0.9, 0.7, item.size.height * 0.8]} />
              <meshStandardMaterial color="#ffffff" roughness={0.4} />
            </mesh>
          ) : null}
        </>
      ) : null}
    </group>
  );
}

export function HomeFurniture() {
  return (
    <group>
      {homeFurniture.map((item) => (
        <FurnitureMesh key={item.id} item={item} />
      ))}
    </group>
  );
}
