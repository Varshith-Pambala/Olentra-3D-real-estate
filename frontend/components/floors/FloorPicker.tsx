"use client";

import { ArrowRight, Layers } from "lucide-react";
import type { FloorInfo } from "@/types";

interface FloorPickerProps {
  floors: FloorInfo[];
  selectedFloor: number;
  onSelectFloor: (level: number) => void;
  onViewFloorPlan: () => void;
}

export function FloorPicker({
  floors,
  selectedFloor,
  onSelectFloor,
  onViewFloorPlan,
}: FloorPickerProps) {
  const activeFloor = floors.find((f) => f.level === selectedFloor) ?? floors[9];
  const availableCount = activeFloor.apartments.filter((a) => a.status === "Available").length;
  const descendingFloors = [...floors].reverse();

  return (
    <aside
      aria-label="Interactive Floor Picker"
      className="pointer-events-auto flex w-full flex-col border border-champagne/25 bg-charcoal/88 backdrop-blur-md lg:w-80"
    >
      {/* Selected Floor Header */}
      <div className="border-b border-champagne/20 px-4 py-3.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.26em] text-champagne uppercase">
            <Layers className="h-3.5 w-3.5" />
            Floor Selector
          </span>
          <span className="border border-champagne/30 px-2 py-0.5 text-[10px] tracking-[0.14em] text-ivory/80 uppercase">
            {availableCount} Available
          </span>
        </div>
        <div className="mt-2 flex items-baseline justify-between">
          <h2 className="font-serif text-2xl font-medium text-ivory">{activeFloor.label}</h2>
          <span className="text-[11px] tracking-[0.15em] text-champagne uppercase">
            {activeFloor.tier}
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-stone">
          {activeFloor.description}
        </p>
      </div>

      {/* Vertical Floor List (Desktop) / Horizontal Scroll Strip (Mobile) */}
      <div className="flex gap-1.5 overflow-x-auto px-3 py-3 lg:grid lg:max-h-56 lg:grid-cols-3 lg:gap-1.5 lg:overflow-y-auto">
        {descendingFloors.map((floor) => {
          const isSelected = floor.level === selectedFloor;
          return (
            <button
              key={floor.level}
              type="button"
              onClick={() => onSelectFloor(floor.level)}
              aria-pressed={isSelected}
              className={`shrink-0 border px-2.5 py-2 text-center text-[11px] font-medium tracking-[0.14em] uppercase transition-all ${
                isSelected
                  ? "border-champagne bg-champagne text-charcoal shadow-[0_0_16px_rgba(197,164,109,0.35)]"
                  : "border-champagne/20 bg-charcoal-light/70 text-ivory/80 hover:border-champagne/60 hover:text-ivory"
              }`}
            >
              {floor.label}
            </button>
          );
        })}
      </div>

      {/* View Floor Plan Action */}
      <div className="border-t border-champagne/20 p-3.5">
        <button
          type="button"
          onClick={onViewFloorPlan}
          className="flex w-full items-center justify-center gap-2 border border-champagne bg-champagne px-4 py-3 text-xs font-semibold tracking-[0.22em] text-charcoal uppercase transition-colors hover:bg-champagne-light"
        >
          View Floor Plan
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}
