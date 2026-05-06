"use client";

export function HomeLights({ dimmed = false }: { dimmed?: boolean }) {
  return (
    <group>
      {/* Warm ambient base */}
      <ambientLight intensity={dimmed ? 1.0 : 1.35} color="#fff4e6" />
      
      {/* Main directional sun from top-left */}
      <directionalLight
        castShadow
        position={[35, 55, 15]}
        intensity={dimmed ? 1.1 : 1.55}
        color="#ffe8d0"
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={200}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
        shadow-bias={-0.0003}
      />
      
      {/* Fill light from bottom-right to soften shadows */}
      <directionalLight position={[-20, 20, -20]} intensity={dimmed ? 0.25 : 0.42} color="#f8f0e8" />
      
      {/* Hemisphere for overall warmth */}
      <hemisphereLight args={["#fff6ec", "#e0d4c4", dimmed ? 0.4 : 0.55]} />
    </group>
  );
}
