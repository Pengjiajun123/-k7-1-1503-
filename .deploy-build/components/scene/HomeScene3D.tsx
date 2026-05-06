"use client";

import { Canvas } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { HomeCamera } from "@/components/scene/HomeCamera";
import { HomeFurniture } from "@/components/scene/HomeFurniture";
import { HomeLabels } from "@/components/scene/HomeLabels";
import { HomeLights } from "@/components/scene/HomeLights";
import { HomeShell } from "@/components/scene/HomeShell";
import { HomeWalls } from "@/components/scene/HomeWalls";
import { RoomMeshes } from "@/components/scene/RoomMeshes";

export function HomeScene3D({ dimmed = false }: { dimmed?: boolean }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <color attach="background" args={[dimmed ? "#f3ece3" : "#faf8f5"]} />
      <fog attach="fog" args={[dimmed ? "#f4eee7" : "#faf8f5", 80, 180]} />
      <HomeCamera />
      <HomeLights dimmed={dimmed} />
      <Float speed={1} rotationIntensity={0.015} floatIntensity={0.12}>
        <group>
          <HomeShell />
          <RoomMeshes />
          <HomeWalls />
          <HomeFurniture />
          <HomeLabels />
        </group>
      </Float>
    </Canvas>
  );
}
