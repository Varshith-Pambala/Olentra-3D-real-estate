"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";

interface PanoramaSphereProps {
  panoramaUrl: string;
  resetSignal: number;
  onLoaded: () => void;
  onError: () => void;
}

function PanoramaSphere({
  panoramaUrl,
  resetSignal,
  onLoaded,
  onError,
}: PanoramaSphereProps) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    loader.load(
      panoramaUrl,
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.mapping = THREE.EquirectangularReflectionMapping;
        loaded.needsUpdate = true;
        setTexture((prev) => {
          prev?.dispose();
          return loaded;
        });
        onLoaded();
      },
      undefined,
      () => {
        if (active) onError();
      }
    );

    return () => {
      active = false;
    };
  }, [panoramaUrl, onLoaded, onError]);

  useEffect(() => {
    camera.position.set(0, 0, 0.1);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [resetSignal, panoramaUrl, camera]);

  return (
    <>
      {texture && (
        <mesh scale={[-1, 1, 1]}>
          <sphereGeometry args={[50, 64, 40]} />
          <meshBasicMaterial map={texture} side={THREE.BackSide} />
        </mesh>
      )}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={-0.45}
        minPolarAngle={Math.PI * 0.18}
        maxPolarAngle={Math.PI * 0.82}
      />
    </>
  );
}

interface PanoramaCanvasProps {
  panoramaUrl: string;
  roomTitle: string;
  resetSignal: number;
}

export function PanoramaCanvas({
  panoramaUrl,
  roomTitle,
  resetSignal,
}: PanoramaCanvasProps) {
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
  }, [panoramaUrl]);

  useEffect(() => {
    setMounted(true);
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (!mounted) {
    return <div className="h-[440px] w-full bg-charcoal sm:h-[560px]" />;
  }

  if (!webglReady || hasError) {
    return (
      <div className="relative flex h-[440px] w-full items-center justify-center overflow-hidden bg-charcoal sm:h-[540px]">
        <img
          src={panoramaUrl}
          alt={`${roomTitle} panoramic preview`}
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-charcoal/70 p-6 text-center">
          <div className="max-w-md border border-champagne/40 bg-charcoal/95 p-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-champagne uppercase">
              360° Panorama Fallback
            </p>
            <p className="mt-2 text-sm text-stone">
              Interactive WebGL panorama controls are unavailable on this device. Showing static
              panoramic preview for {roomTitle}.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[440px] w-full cursor-grab overflow-hidden bg-charcoal active:cursor-grabbing sm:h-[560px]">
      <Canvas camera={{ position: [0, 0, 0.1], fov: 72, near: 0.1, far: 120 }} dpr={[1, 2]}>
        <PanoramaSphere
          panoramaUrl={panoramaUrl}
          resetSignal={resetSignal}
          onLoaded={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
        />
      </Canvas>

      {isLoading && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-charcoal/85 backdrop-blur-sm">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-champagne border-t-transparent" />
          <p className="mt-3 text-xs tracking-[0.22em] text-ivory uppercase">
            Loading 360° {roomTitle}...
          </p>
        </div>
      )}
    </div>
  );
}
