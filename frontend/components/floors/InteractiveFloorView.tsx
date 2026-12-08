"use client";

import { useState } from "react";
import { ArrowRight, Bath, BedDouble, Building2, Maximize2, SunMedium } from "lucide-react";
import type { Apartment, AvailabilityStatus, FloorInfo } from "@/types";

interface InteractiveFloorViewProps {
  floors: FloorInfo[];
  selectedFloor: number;
  selectedApartmentId: string;
  onSelectFloor: (level: number) => void;
  onSelectApartment: (apartment: Apartment) => void;
  onViewApartment: (apartment: Apartment) => void;
}

const STATUS_BADGE: Record<AvailabilityStatus, string> = {
  Available: "border-emerald-400/50 bg-emerald-950/70 text-emerald-300",
  Reserved: "border-amber-400/50 bg-amber-950/70 text-amber-300",
  Sold: "border-rose-400/40 bg-rose-950/60 text-rose-300",
};

const STATUS_FILL: Record<
  AvailabilityStatus,
  { fill: string; hover: string; active: string; stroke: string }
> = {
  Available: {
    fill: "rgba(52, 72, 60, 0.55)",
    hover: "rgba(197, 164, 109, 0.35)",
    active: "rgba(197, 164, 109, 0.52)",
    stroke: "#C5A46D",
  },
  Reserved: {
    fill: "rgba(120, 88, 38, 0.38)",
    hover: "rgba(197, 164, 109, 0.32)",
    active: "rgba(197, 164, 109, 0.48)",
    stroke: "#D8A95B",
  },
  Sold: {
    fill: "rgba(65, 68, 66, 0.45)",
    hover: "rgba(95, 98, 95, 0.55)",
    active: "rgba(140, 138, 132, 0.55)",
    stroke: "#8B8983",
  },
};

export function InteractiveFloorView({
  floors,
  selectedFloor,
  selectedApartmentId,
  onSelectFloor,
  onSelectApartment,
  onViewApartment,
}: InteractiveFloorViewProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const floor = floors.find((f) => f.level === selectedFloor) ?? floors[9];
  const activeApartment =
    floor.apartments.find((a) => a.id === selectedApartmentId) ?? floor.apartments[0];

  return (
    <section
      id="residences"
      className="border-t border-champagne/15 bg-charcoal py-20 text-ivory sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Floor Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-champagne/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-champagne uppercase">
              Interactive Floor Exploration
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-wide text-ivory sm:text-5xl">
              {floor.label} — {floor.tier}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone">
              {floor.description} Hover or tap any residence on the architectural floor plate
              below to inspect its specifications.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:items-end">
            <label
              htmlFor="floor-select-dropdown"
              className="text-[10px] font-semibold tracking-[0.22em] text-champagne uppercase"
            >
              Switch Level
            </label>
            <select
              id="floor-select-dropdown"
              value={selectedFloor}
              onChange={(e) => onSelectFloor(Number(e.target.value))}
              className="border border-champagne/40 bg-charcoal-light px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-ivory uppercase focus:border-champagne focus:outline-none"
            >
              {floors.map((f) => (
                <option key={f.level} value={f.level}>
                  {f.label} — {f.tier}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Legend */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 text-xs text-stone">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-emerald-400" /> Available
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-amber-400" /> Reserved
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-stone" /> Sold
            </span>
          </div>
          <span className="text-xs tracking-[0.14em] text-champagne uppercase">
            Elevation: +{floor.elevationFt} ft · 4 Residences on Floor
          </span>
        </div>

        {/* Main Split: Interactive Architectural Floor Plate + Apartment Detail Card */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Architectural Floor Plate (SVG) */}
          <div className="border border-champagne/25 bg-charcoal-light/60 p-4 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between text-[11px] tracking-[0.18em] text-stone uppercase">
              <span>Interactive Twin-Wing Floor Plate</span>
              <span>Tap / Click Residence</span>
            </div>

            <div className="w-full overflow-hidden border border-champagne/15 bg-[#121514]">
              <svg
                viewBox="0 0 800 460"
                className="h-auto w-full select-none"
                role="img"
                aria-label={`${floor.label} architectural floor layout`}
              >
                {/* Subtle Architectural Grid */}
                <defs>
                  <pattern id="archGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(197,164,109,0.07)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="460" fill="url(#archGrid)" />

                {/* Central Skybridge & Elevator Core */}
                <rect
                  x="368"
                  y="145"
                  width="64"
                  height="170"
                  fill="rgba(245,241,233,0.06)"
                  stroke="rgba(197,164,109,0.35)"
                  strokeDasharray="4 4"
                />
                <text
                  x="400"
                  y="224"
                  textAnchor="middle"
                  fill="#B8B6B0"
                  fontSize="10"
                  letterSpacing="2"
                >
                  LIFT
                </text>
                <text
                  x="400"
                  y="240"
                  textAnchor="middle"
                  fill="#B8B6B0"
                  fontSize="10"
                  letterSpacing="2"
                >
                  CORE
                </text>

                {/* Tower Wing Labels */}
                <text x="200" y="24" textAnchor="middle" fill="#C5A46D" fontSize="11" letterSpacing="3">
                  WEST TOWER
                </text>
                <text x="600" y="24" textAnchor="middle" fill="#C5A46D" fontSize="11" letterSpacing="3">
                  EAST TOWER
                </text>

                {/* Interactive Apartment Zones */}
                {floor.apartments.map((apt) => {
                  const isSelected = apt.id === activeApartment.id;
                  const isHovered = apt.id === hoveredId;
                  const palette = STATUS_FILL[apt.status];
                  const fill = isSelected
                    ? palette.active
                    : isHovered
                      ? palette.hover
                      : palette.fill;

                  return (
                    <g
                      key={apt.id}
                      onClick={() => onSelectApartment(apt)}
                      onMouseEnter={() => setHoveredId(apt.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="cursor-pointer transition-opacity"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${apt.code} ${apt.type}, ${apt.status}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectApartment(apt);
                        }
                      }}
                    >
                      <rect
                        x={apt.plateRect.x}
                        y={apt.plateRect.y}
                        width={apt.plateRect.width}
                        height={apt.plateRect.height}
                        fill={fill}
                        stroke={isSelected ? "#F5F1E9" : palette.stroke}
                        strokeWidth={isSelected ? 2.5 : 1.25}
                      />

                      {/* Balcony Architectural Strip */}
                      <rect
                        x={apt.plateRect.x + 14}
                        y={
                          apt.plateRect.y < 200
                            ? apt.plateRect.y + 8
                            : apt.plateRect.y + apt.plateRect.height - 20
                        }
                        width={apt.plateRect.width - 28}
                        height={12}
                        fill="rgba(245,241,233,0.12)"
                        stroke="rgba(197,164,109,0.45)"
                        strokeWidth="0.75"
                      />

                      <text
                        x={apt.plateRect.x + 22}
                        y={apt.plateRect.y + 56}
                        fill="#F5F1E9"
                        fontSize="20"
                        fontFamily="Georgia, serif"
                      >
                        {apt.code}
                      </text>
                      <text
                        x={apt.plateRect.x + 22}
                        y={apt.plateRect.y + 80}
                        fill="#D8BE8F"
                        fontSize="12"
                      >
                        {apt.type}
                      </text>
                      <text
                        x={apt.plateRect.x + 22}
                        y={apt.plateRect.y + 104}
                        fill="#EBE5D8"
                        fontSize="11"
                      >
                        {apt.areaSqFt.toLocaleString()} sq. ft. · {apt.bedrooms} Bed · {apt.bathrooms} Bath
                      </text>
                      <text
                        x={apt.plateRect.x + 22}
                        y={apt.plateRect.y + 132}
                        fill={
                          apt.status === "Available"
                            ? "#86EFAC"
                            : apt.status === "Reserved"
                              ? "#FCD34D"
                              : "#FCA5A5"
                        }
                        fontSize="11"
                        letterSpacing="1.5"
                      >
                        {apt.status.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Residence Chips for effortless mobile tapping */}
            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {floor.apartments.map((apt) => {
                const isSelected = apt.id === activeApartment.id;
                return (
                  <button
                    key={apt.id}
                    type="button"
                    onClick={() => onSelectApartment(apt)}
                    className={`border px-3 py-2.5 text-left transition-all ${
                      isSelected
                        ? "border-champagne bg-champagne/15 text-ivory"
                        : "border-champagne/20 bg-charcoal text-stone hover:border-champagne/60 hover:text-ivory"
                    }`}
                  >
                    <div className="font-serif text-sm font-medium text-ivory">{apt.code}</div>
                    <div className="mt-0.5 text-[10px] tracking-[0.12em] uppercase">
                      {apt.status}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Apartment Information Panel */}
          <div className="flex flex-col justify-between border border-champagne/30 bg-charcoal-light p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold tracking-[0.24em] text-champagne uppercase">
                    {activeApartment.tower} · {floor.label}
                  </span>
                  <h3 className="mt-1 font-serif text-3xl font-normal text-ivory">
                    Apartment {activeApartment.code}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-champagne-light">
                    {activeApartment.type}
                  </p>
                </div>

                <span
                  className={`border px-3 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase ${STATUS_BADGE[activeApartment.status]}`}
                >
                  {activeApartment.status}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-stone">
                {activeApartment.summary}
              </p>

              {/* Key Specifications Grid */}
              <dl className="mt-6 grid grid-cols-2 gap-3 border-y border-champagne/15 py-5">
                <div className="border border-champagne/15 bg-charcoal/60 p-3.5">
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-stone uppercase">
                    <Maximize2 className="h-3.5 w-3.5 text-champagne" /> Total Area
                  </dt>
                  <dd className="mt-1.5 font-serif text-xl text-ivory">
                    {activeApartment.areaSqFt.toLocaleString()} sq. ft.
                  </dd>
                </div>

                <div className="border border-champagne/15 bg-charcoal/60 p-3.5">
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-stone uppercase">
                    <BedDouble className="h-3.5 w-3.5 text-champagne" /> Bedrooms
                  </dt>
                  <dd className="mt-1.5 font-serif text-xl text-ivory">
                    {activeApartment.bedrooms} Bedrooms
                  </dd>
                </div>

                <div className="border border-champagne/15 bg-charcoal/60 p-3.5">
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-stone uppercase">
                    <Bath className="h-3.5 w-3.5 text-champagne" /> Bathrooms
                  </dt>
                  <dd className="mt-1.5 font-serif text-xl text-ivory">
                    {activeApartment.bathrooms} Bathrooms
                  </dd>
                </div>

                <div className="border border-champagne/15 bg-charcoal/60 p-3.5">
                  <dt className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-stone uppercase">
                    <SunMedium className="h-3.5 w-3.5 text-champagne" /> Balconies
                  </dt>
                  <dd className="mt-1.5 font-serif text-xl text-ivory">
                    {activeApartment.balconies}{" "}
                    {activeApartment.balconies === 1 ? "Balcony" : "Balconies"}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 flex items-center justify-between text-xs text-stone">
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-champagne" />
                  Exposure: <strong className="font-medium text-ivory">{activeApartment.exposure}</strong>
                </span>
                <span className="font-serif text-lg text-champagne">
                  From {activeApartment.priceLabel}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onViewApartment(activeApartment)}
              className="mt-7 flex w-full items-center justify-center gap-2 border border-champagne bg-champagne px-5 py-3.5 text-xs font-semibold tracking-[0.22em] text-charcoal uppercase transition-colors hover:bg-champagne-light"
            >
              View Apartment
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
