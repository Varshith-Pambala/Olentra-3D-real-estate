"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";

interface CameraRigProps {
  selectedFloor: number;
}

export function CameraRig({ selectedFloor }: CameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const desiredTargetY = useRef(2.8);
  const { camera } = useThree();

  useEffect(() => {
    // Map floor 1..15 smoothly onto the vertical tower height (-1.5 .. 9.5)
    desiredTargetY.current = -1.2 + (selectedFloor - 1) * 0.72;
  }, [selectedFloor]);

  useEffect(() => {
    camera.position.set(17, 10, 21);
  }, [camera]);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;
    const currentY = controlsRef.current.target.y;
    const nextY = THREE.MathUtils.lerp(currentY, desiredTargetY.current, Math.min(1, delta * 3.2));
    controlsRef.current.target.set(0, nextY, 0);
    controlsRef.current.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.055}
      enablePan={false}
      minDistance={13}
      maxDistance={40}
      minPolarAngle={0.28}
      maxPolarAngle={Math.PI / 2 - 0.04}
      autoRotate
      autoRotateSpeed={0.35}
    />
  );
}
