"use client";

import { RoundedBox } from "@react-three/drei";
import { homeSceneBounds } from "@/data/homeLayout";

export function HomeShell() {
  const w = homeSceneBounds.width + 14;
  const h = homeSceneBounds.height + 14;

  return (
    <group>
      {/* main foundation slab */}
      <mesh receiveShadow position={[0, -0.15, 0]}>
        <boxGeometry args={[w, 0.3, h]} />
        <meshStandardMaterial color="#f7f2eb" roughness={1} />
      </mesh>

      {/* lower base */}
      <RoundedBox
        args={[w + 8, 0.35, h + 8]}
        radius={0.15}
        smoothness={2}
        position={[0, -0.38, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#efe3d5" roughness={1} />
      </RoundedBox>
    </group>
  );
}
