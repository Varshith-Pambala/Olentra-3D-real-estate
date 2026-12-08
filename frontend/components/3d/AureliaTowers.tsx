"use client";

import { useMemo, useState } from "react";
import type { ThreeEvent } from "@react-three/fiber";
import type { LightingMode } from "@/types";

interface AureliaTowersProps {
  selectedFloor: number;
  onSelectFloor: (level: number) => void;
  lightingMode: LightingMode;
}

const FLOOR_COUNT = 15;
const FLOOR_HEIGHT = 0.86;
const PODIUM_TOP_Y = 1.25;

interface TowerFloorProps {
  level: number;
  width: number;
  depth: number;
  y: number;
  isSelected: boolean;
  isHovered: boolean;
  lightingMode: LightingMode;
  onSelect: (level: number) => void;
  onHover: (level: number | null) => void;
}

function TowerFloor({
  level,
  width,
  depth,
  y,
  isSelected,
  isHovered,
  lightingMode,
  onSelect,
  onHover,
}: TowerFloorProps) {
  const isPenthouse = level >= 14;
  const effectiveWidth = isPenthouse ? width * 0.88 : width;
  const effectiveDepth = isPenthouse ? depth * 0.88 : depth;

  const glassColor = isSelected
    ? "#E5C687"
    : isHovered
      ? "#A38A5B"
      : lightingMode === "night"
        ? "#263238"
        : lightingMode === "sunset"
          ? "#4B5962"
          : "#3B525C";

  const emissiveColor = isSelected
    ? "#C5A46D"
    : isHovered
      ? "#7D663E"
      : lightingMode === "night"
        ? "#4C3B22"
        : "#000000";

  const emissiveIntensity = isSelected
    ? 0.85
    : isHovered
      ? 0.35
      : lightingMode === "night"
        ? 0.32 + (level % 3) * 0.1
        : 0.04;

  const slabColor = isSelected ? "#D7B983" : "#CFC7B8";

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect(level);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    onHover(level);
  };

  const handlePointerOut = () => {
    document.body.style.cursor = "auto";
    onHover(null);
  };

  return (
    <group position={[0, y, 0]}>
      {/* Main Architectural Glass Envelope */}
      <mesh
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <boxGeometry args={[effectiveWidth, FLOOR_HEIGHT * 0.78, effectiveDepth]} />
        <meshStandardMaterial
          color={glassColor}
          emissive={emissiveColor}
          emissiveIntensity={emissiveIntensity}
          metalness={0.55}
          roughness={isSelected ? 0.2 : 0.28}
        />
      </mesh>

      {/* Limestone Floor Slab & Champagne Spandrel Edge */}
      <mesh
        position={[0, -FLOOR_HEIGHT * 0.42, 0]}
        castShadow
        receiveShadow
        onClick={handleClick}
      >
        <boxGeometry args={[effectiveWidth + 0.34, 0.12, effectiveDepth + 0.34]} />
        <meshStandardMaterial
          color={slabColor}
          emissive={isSelected ? "#C5A46D" : "#000000"}
          emissiveIntensity={isSelected ? 0.55 : 0}
          metalness={0.2}
          roughness={0.5}
        />
      </mesh>

      {/* Front Cantilevered Balcony & Glass Parapet */}
      <mesh
        position={[0, -FLOOR_HEIGHT * 0.25, effectiveDepth * 0.5 + 0.36]}
        castShadow
        receiveShadow
        onClick={handleClick}
      >
        <boxGeometry args={[effectiveWidth * 0.82, 0.08, 0.56]} />
        <meshStandardMaterial
          color={isSelected ? "#DFC38D" : "#C5BEB0"}
          emissive={isSelected ? "#C5A46D" : "#000000"}
          emissiveIntensity={isSelected ? 0.4 : 0}
          roughness={0.45}
        />
      </mesh>
      <mesh
        position={[0, -FLOOR_HEIGHT * 0.06, effectiveDepth * 0.5 + 0.61]}
        onClick={handleClick}
      >
        <boxGeometry args={[effectiveWidth * 0.82, 0.24, 0.04]} />
        <meshStandardMaterial
          color={isSelected ? "#EBD29E" : "#8FA3AA"}
          emissive={isSelected ? "#C5A46D" : "#000000"}
          emissiveIntensity={isSelected ? 0.5 : 0}
          transparent
          opacity={0.78}
          metalness={0.6}
          roughness={0.15}
        />
      </mesh>

      {/* Rear Balcony */}
      <mesh
        position={[0, -FLOOR_HEIGHT * 0.25, -(effectiveDepth * 0.5 + 0.32)]}
        castShadow
        onClick={handleClick}
      >
        <boxGeometry args={[effectiveWidth * 0.7, 0.08, 0.46]} />
        <meshStandardMaterial color={isSelected ? "#DFC38D" : "#BEB7A8"} roughness={0.5} />
      </mesh>

      {/* Selected Floor Halo Rim */}
      {isSelected && (
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[effectiveWidth + 0.48, FLOOR_HEIGHT * 0.92, effectiveDepth + 0.48]} />
          <meshBasicMaterial color="#C5A46D" wireframe transparent opacity={0.42} />
        </mesh>
      )}
    </group>
  );
}

function LandscapeTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 1.1, 7]} />
        <meshStandardMaterial color="#4A3B30" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial color="#2D4536" roughness={0.85} />
      </mesh>
      <mesh position={[0.25, 1.8, 0.18]} castShadow>
        <dodecahedronGeometry args={[0.48, 1]} />
        <meshStandardMaterial color="#3A5844" roughness={0.82} />
      </mesh>
    </group>
  );
}

export function AureliaTowers({
  selectedFloor,
  onSelectFloor,
  lightingMode,
}: AureliaTowersProps) {
  const [hoveredFloor, setHoveredFloor] = useState<number | null>(null);

  const levels = useMemo(
    () => Array.from({ length: FLOOR_COUNT }, (_, i) => i + 1),
    []
  );

  const treePositions = useMemo<Array<{ pos: [number, number, number]; scale: number }>>(
    () => [
      { pos: [-11.5, 0, -5.5], scale: 1.15 },
      { pos: [-10.8, 0, 2.2], scale: 0.95 },
      { pos: [-12.2, 0, 7.6], scale: 1.25 },
      { pos: [-8.2, 0, 9.8], scale: 0.9 },
      { pos: [11.6, 0, -5.2], scale: 1.2 },
      { pos: [10.9, 0, 2.5], scale: 1.0 },
      { pos: [12.3, 0, 7.4], scale: 1.1 },
      { pos: [8.4, 0, 9.7], scale: 0.92 },
      { pos: [-5.8, 0, -9.8], scale: 1.1 },
      { pos: [0.2, 0, -10.6], scale: 1.3 },
      { pos: [6.0, 0, -9.6], scale: 1.05 },
    ],
    []
  );

  const topY = PODIUM_TOP_Y + FLOOR_COUNT * FLOOR_HEIGHT;

  return (
    <group position={[0, -2.5, 0]}>
      {/* Landscaped Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[32, 64]} />
        <meshStandardMaterial color="#1E2822" roughness={0.95} />
      </mesh>

      {/* Lawn Terraces */}
      <mesh position={[0, 0.04, 0]} receiveShadow>
        <boxGeometry args={[28, 0.08, 22]} />
        <meshStandardMaterial color="#2A3C31" roughness={0.92} />
      </mesh>

      {/* Architectural Stone Plaza */}
      <mesh position={[0, 0.1, 0.5]} receiveShadow>
        <boxGeometry args={[18.5, 0.1, 12.5]} />
        <meshStandardMaterial color="#9A9488" roughness={0.78} />
      </mesh>

      {/* Curved Arrival Driveway */}
      <mesh position={[0, 0.09, 8.6]} receiveShadow>
        <boxGeometry args={[22, 0.06, 3.2]} />
        <meshStandardMaterial color="#272A29" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.13, 6.95]} receiveShadow>
        <boxGeometry args={[15, 0.06, 0.35]} />
        <meshStandardMaterial color="#C5A46D" metalness={0.4} roughness={0.4} />
      </mesh>

      {/* Garden Pathways */}
      <mesh position={[-8.8, 0.1, 3.5]} receiveShadow>
        <boxGeometry args={[1.6, 0.06, 10]} />
        <meshStandardMaterial color="#B3AA99" roughness={0.8} />
      </mesh>
      <mesh position={[8.8, 0.1, 3.5]} receiveShadow>
        <boxGeometry args={[1.6, 0.06, 10]} />
        <meshStandardMaterial color="#B3AA99" roughness={0.8} />
      </mesh>

      {/* Central Reflecting Pool */}
      <mesh position={[0, 0.16, 4.4]} receiveShadow>
        <boxGeometry args={[4.4, 0.08, 2.2]} />
        <meshStandardMaterial
          color="#2A4A4F"
          metalness={0.85}
          roughness={0.12}
        />
      </mesh>

      {/* Grand Lobby & Connecting Arrival Podium */}
      <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
        <boxGeometry args={[14.2, 1.15, 6.2]} />
        <meshStandardMaterial color="#232725" roughness={0.55} metalness={0.2} />
      </mesh>
      {/* Illuminated Podium Glazing & Entrance Porte-Cochère */}
      <mesh position={[0, 0.68, 3.12]}>
        <boxGeometry args={[6.4, 0.9, 0.08]} />
        <meshStandardMaterial
          color="#F5DFB0"
          emissive="#C5A46D"
          emissiveIntensity={lightingMode === "day" ? 0.35 : 0.95}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 1.15, 4.0]} castShadow>
        <boxGeometry args={[5.4, 0.14, 1.9]} />
        <meshStandardMaterial color="#C5A46D" metalness={0.55} roughness={0.3} />
      </mesh>
      {/* Entrance Columns */}
      {[-2.2, 2.2].map((x) => (
        <mesh key={x} position={[x, 0.62, 4.65]} castShadow>
          <cylinderGeometry args={[0.12, 0.14, 1.05, 12]} />
          <meshStandardMaterial color="#D8D0C1" roughness={0.4} />
        </mesh>
      ))}

      {/* WEST TOWER (A-XX01 / A-XX02) */}
      <group position={[-4.2, 0, -0.2]}>
        {levels.map((level) => (
          <TowerFloor
            key={`west-${level}`}
            level={level}
            width={4.6}
            depth={4.2}
            y={PODIUM_TOP_Y + (level - 0.5) * FLOOR_HEIGHT}
            isSelected={selectedFloor === level}
            isHovered={hoveredFloor === level}
            lightingMode={lightingMode}
            onSelect={onSelectFloor}
            onHover={setHoveredFloor}
          />
        ))}
        {/* Architectural Vertical Fins */}
        {[-2.35, 2.35].map((x) => (
          <mesh
            key={`west-fin-${x}`}
            position={[x, PODIUM_TOP_Y + (FLOOR_COUNT * FLOOR_HEIGHT) / 2, 0]}
            castShadow
          >
            <boxGeometry args={[0.14, FLOOR_COUNT * FLOOR_HEIGHT, 3.6]} />
            <meshStandardMaterial color="#252927" metalness={0.4} roughness={0.45} />
          </mesh>
        ))}
        {/* Rooftop Crown Pergola */}
        <mesh position={[0, topY + 0.18, 0]} castShadow>
          <boxGeometry args={[4.4, 0.32, 4.0]} />
          <meshStandardMaterial color="#1E2220" metalness={0.45} roughness={0.4} />
        </mesh>
        <mesh position={[0, topY + 0.42, 0]}>
          <boxGeometry args={[3.6, 0.08, 3.2]} />
          <meshStandardMaterial
            color="#C5A46D"
            emissive="#C5A46D"
            emissiveIntensity={lightingMode === "night" ? 0.65 : 0.18}
          />
        </mesh>
      </group>

      {/* EAST TOWER (A-XX03 / A-XX04) */}
      <group position={[4.2, 0, 0.2]}>
        {levels.map((level) => (
          <TowerFloor
            key={`east-${level}`}
            level={level}
            width={4.6}
            depth={4.2}
            y={PODIUM_TOP_Y + (level - 0.5) * FLOOR_HEIGHT}
            isSelected={selectedFloor === level}
            isHovered={hoveredFloor === level}
            lightingMode={lightingMode}
            onSelect={onSelectFloor}
            onHover={setHoveredFloor}
          />
        ))}
        {/* Architectural Vertical Fins */}
        {[-2.35, 2.35].map((x) => (
          <mesh
            key={`east-fin-${x}`}
            position={[x, PODIUM_TOP_Y + (FLOOR_COUNT * FLOOR_HEIGHT) / 2, 0]}
            castShadow
          >
            <boxGeometry args={[0.14, FLOOR_COUNT * FLOOR_HEIGHT, 3.6]} />
            <meshStandardMaterial color="#252927" metalness={0.4} roughness={0.45} />
          </mesh>
        ))}
        {/* Rooftop Crown Pergola */}
        <mesh position={[0, topY + 0.18, 0]} castShadow>
          <boxGeometry args={[4.4, 0.32, 4.0]} />
          <meshStandardMaterial color="#1E2220" metalness={0.45} roughness={0.4} />
        </mesh>
        <mesh position={[0, topY + 0.42, 0]}>
          <boxGeometry args={[3.6, 0.08, 3.2]} />
          <meshStandardMaterial
            color="#C5A46D"
            emissive="#C5A46D"
            emissiveIntensity={lightingMode === "night" ? 0.65 : 0.18}
          />
        </mesh>
      </group>

      {/* Landscaped Perimeter Trees */}
      {treePositions.map((t, index) => (
        <LandscapeTree key={index} position={t.pos} scale={t.scale} />
      ))}
    </group>
  );
}
