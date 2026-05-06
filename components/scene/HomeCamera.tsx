"use client";

import { OrthographicCamera } from "@react-three/drei";
import { useRef, useEffect } from "react";
import * as THREE from "three";

export function HomeCamera() {
  const ref = useRef<THREE.OrthographicCamera>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.lookAt(0, 0, 0);
    }
  }, []);

  return (
    <OrthographicCamera
      ref={ref}
      makeDefault
      zoom={11.5}
      position={[48, 52, 48]}
      near={0.1}
      far={400}
    />
  );
}
