"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Compass, Moon, Sun, Sunset } from "lucide-react";
import type { FloorInfo, LightingMode } from "@/types";
import { OlentraTowers } from "./OlentraTowers";
import { CameraRig } from "./CameraRig";
import { FloorPicker } from "../floors/FloorPicker";

interface HeroSceneProps {
  floors: FloorInfo[];
  selectedFloor: number;
  onSelectFloor: (level: number) => void;
  onViewFloorPlan: () => void;
  onBookViewing: () => void;
  onExploreResidences: () => void;
}

const LIGHTING_PRESETS: Record<
  LightingMode,
  {
    label: string;
    bg: string;
    fog: string;
    ambientIntensity: number;
    sunColor: string;
    sunIntensity: number;
    sunPos: [number, number, number];
  }
> = {
  day: {
    label: "Day",
    bg: "#1D2423",
    fog: "#1D2423",
    ambientIntensity: 0.72,
    sunColor: "#FFF5E4",
    sunIntensity: 1.9,
    sunPos: [18, 26, 16],
  },
  sunset: {
    label: "Sunset",
    bg: "#1E191B",
    fog: "#1E191B",
    ambientIntensity: 0.55,
    sunColor: "#FFB677",
    sunIntensity: 2.1,
    sunPos: [-22, 11, 14],
  },
  night: {
    label: "Night",
    bg: "#101314",
    fog: "#101314",
    ambientIntensity: 0.34,
    sunColor: "#9AB4D6",
    sunIntensity: 0.85,
    sunPos: [14, 22, -16],
  },
};

export function HeroScene({
  floors,
  selectedFloor,
  onSelectFloor,
  onViewFloorPlan,
  onBookViewing,
  onExploreResidences,
}: HeroSceneProps) {
  const [lightingMode, setLightingMode] = useState<LightingMode>("sunset");
  const [mounted, setMounted] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    setMounted(true);
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
        setSceneReady(true);
      }
    } catch {
      setWebglSupported(false);
      setSceneReady(true);
    }
  }, []);

  const preset = LIGHTING_PRESETS[lightingMode];

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-charcoal pt-16"
    >
      {/* 3D Canvas Background Layer */}
      <div className="absolute inset-0 z-0">
        {mounted && webglSupported ? (
          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [17, 10, 21], fov: 42, near: 0.5, far: 120 }}
            onCreated={() => setSceneReady(true)}
          >
            <color attach="background" args={[preset.bg]} />
            <fog attach="fog" args={[preset.fog, 28, 70]} />
            <ambientLight intensity={preset.ambientIntensity} />
            <directionalLight
              castShadow
              position={preset.sunPos}
              intensity={preset.sunIntensity}
              color={preset.sunColor}
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
              shadow-camera-far={60}
              shadow-camera-left={-18}
              shadow-camera-right={18}
              shadow-camera-top={20}
              shadow-camera-bottom={-10}
            />
            <pointLight position={[0, 2.5, 6]} intensity={1.2} color="#E6C386" distance={18} />
            <Suspense fallback={null}>
              <OlentraTowers
                selectedFloor={selectedFloor}
                onSelectFloor={onSelectFloor}
                lightingMode={lightingMode}
              />
            </Suspense>
            <CameraRig selectedFloor={selectedFloor} />
          </Canvas>
        ) : (
          /* Graceful Architectural Fallback when WebGL is unavailable */
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-charcoal via-forest/20 to-charcoal px-6 text-center">
            <div className="max-w-md border border-champagne/30 bg-charcoal/90 p-8">
              <p className="text-xs tracking-[0.26em] text-champagne uppercase">
                Architectural Preview Mode
              </p>
              <p className="mt-3 text-sm text-stone">
                Interactive 3D WebGL rendering is unavailable on this browser. You can still
                select floors, inspect apartment plans, and schedule a private viewing below.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Subtle Edge Vignette for Text Legibility */}
      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-charcoal to-transparent"
        aria-hidden="true"
      />

      {/* Loading Overlay */}
      {!sceneReady && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal transition-opacity duration-500">
          <div className="flex h-12 w-12 items-center justify-center border border-champagne font-serif text-2xl text-champagne">
            O
          </div>
          <p className="mt-4 font-serif text-xl tracking-[0.28em] text-ivory uppercase">
            Olentra 3D Real Estate
          </p>
          <p className="mt-2 text-xs tracking-[0.22em] text-stone uppercase">
            Preparing Interactive Property Experience...
          </p>
        </div>
      )}

      {/* Foreground Hero UI (pointer-events-none wrapper preserves 3D orbit everywhere else) */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-8 sm:px-6 lg:flex-row lg:items-end lg:px-8 lg:py-12">
        {/* Left Editorial Column */}
        <div className="max-w-xl">
          <div className="pointer-events-auto inline-flex items-center gap-2 border border-champagne/35 bg-charcoal/75 px-3 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
            <span className="text-[10px] font-medium tracking-[0.28em] text-champagne uppercase">
              Interactive Property Experience
            </span>
          </div>

          <h1 className="mt-5 font-serif text-4xl leading-[1.04] font-normal tracking-[0.06em] text-ivory sm:text-6xl lg:text-[64px]">
            OLENTRA
            <span className="block text-champagne">3D REAL ESTATE</span>
          </h1>

          <p className="mt-3 font-serif text-xl tracking-wide text-ivory/90 italic sm:text-2xl">
            Explore Every Floor. Experience Every Detail.
          </p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-stone sm:text-base">
            Twin sculpted limestone and glass towers rising above private botanical gardens.
            Orbit the 3D estate, highlight any level, and step inside curated sky residences.
          </p>

          <div className="pointer-events-auto mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onBookViewing}
              className="border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold tracking-[0.22em] text-charcoal uppercase transition-all hover:bg-champagne-light"
            >
              Book a Viewing
            </button>
            <button
              type="button"
              onClick={onExploreResidences}
              className="border border-ivory/40 bg-charcoal/70 px-6 py-3.5 text-xs font-semibold tracking-[0.22em] text-ivory uppercase backdrop-blur-sm transition-all hover:border-champagne hover:text-champagne"
            >
              Explore Residences
            </button>
          </div>

          {/* Interactive Controls Hint & Day/Sunset/Night Lighting Switch */}
          <div className="pointer-events-auto mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] text-stone uppercase">
              <Compass className="h-3.5 w-3.5 text-champagne" />
              <span>Drag to orbit · Scroll to zoom · Click floor</span>
            </div>

            <div
              className="inline-flex border border-champagne/25 bg-charcoal/80 p-0.5"
              role="group"
              aria-label="Scene Lighting Mode"
            >
              {(
                [
                  { id: "day", Icon: Sun, label: "Day" },
                  { id: "sunset", Icon: Sunset, label: "Sunset" },
                  { id: "night", Icon: Moon, label: "Night" },
                ] as const
              ).map(({ id, Icon, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLightingMode(id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase transition-colors ${
                    lightingMode === id
                      ? "bg-champagne text-charcoal"
                      : "text-ivory/75 hover:text-champagne"
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Vertical Floor Picker */}
        <div className="mt-8 lg:mt-0">
          <FloorPicker
            floors={floors}
            selectedFloor={selectedFloor}
            onSelectFloor={onSelectFloor}
            onViewFloorPlan={onViewFloorPlan}
          />
        </div>
      </div>
    </section>
  );
}
