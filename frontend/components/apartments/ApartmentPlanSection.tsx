"use client";

import { ArrowLeft, Calendar, Eye } from "lucide-react";
import type { Apartment, RoomZone } from "@/types";

interface ApartmentPlanSectionProps {
  apartment: Apartment;
  onBackToFloor: () => void;
  onExploreTour: () => void;
  onBookViewing: (apartment: Apartment) => void;
}

const ROOM_FILL: Record<RoomZone["kind"], string> = {
  living: "#F8F4EC",
  dining: "#F4EFE4",
  kitchen: "#EFE8DA",
  master: "#F7F2E8",
  bedroom: "#F6F1E7",
  bath: "#E6E3DB",
  balcony: "#E1E8E2",
  foyer: "#ECE7DC",
};

export function ApartmentPlanSection({
  apartment,
  onBackToFloor,
  onExploreTour,
  onBookViewing,
}: ApartmentPlanSectionProps) {
  return (
    <section
      id="apartment-plan"
      className="border-t border-champagne/20 bg-ivory py-20 text-charcoal sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Back Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/15 pb-6">
          <button
            type="button"
            onClick={onBackToFloor}
            className="inline-flex items-center gap-2 border border-charcoal/25 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors hover:border-champagne hover:bg-champagne/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Floor {String(apartment.floorLevel).padStart(2, "0")}
          </button>

          <div className="text-right">
            <span className="text-[11px] font-semibold tracking-[0.26em] text-forest uppercase">
              Detailed Architectural Floor Plan
            </span>
            <p className="text-xs text-charcoal/70">
              {apartment.tower} · Level {String(apartment.floorLevel).padStart(2, "0")} ·{" "}
              {apartment.exposure}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Architectural Blueprint SVG */}
          <div className="border border-charcoal/20 bg-white p-4 shadow-sm sm:p-6 lg:col-span-8">
            <div className="mb-3 flex items-center justify-between border-b border-charcoal/10 pb-2 text-[10px] font-semibold tracking-[0.22em] text-charcoal/65 uppercase">
              <span>Scale Drawing · {apartment.code}</span>
              <span>North ↑</span>
            </div>

            <svg
              viewBox="0 0 860 560"
              className="h-auto w-full select-none"
              role="img"
              aria-label={`Architectural floor plan for Apartment ${apartment.code}`}
            >
              {/* Drawing Sheet Border */}
              <rect
                x="12"
                y="12"
                width="836"
                height="536"
                fill="#FCFBF8"
                stroke="#C5A46D"
                strokeWidth="1"
              />

              {/* Render All Architectural Room Zones */}
              {apartment.rooms.map((room) => (
                <g key={room.id}>
                  <rect
                    x={room.x}
                    y={room.y}
                    width={room.width}
                    height={room.height}
                    fill={ROOM_FILL[room.kind]}
                    stroke="#171A19"
                    strokeWidth={room.kind === "balcony" ? "1.2" : "2.4"}
                    strokeDasharray={room.kind === "balcony" ? "6 4" : undefined}
                  />

                  {/* Window Glazing Accent on Exterior Edges */}
                  {room.kind === "living" || room.kind === "master" ? (
                    <line
                      x1={room.x + 12}
                      y1={room.y + 3}
                      x2={room.x + room.width - 12}
                      y2={room.y + 3}
                      stroke="#34483C"
                      strokeWidth="3"
                    />
                  ) : null}

                  {/* Architectural Kitchen Counter Indication */}
                  {room.kind === "kitchen" && (
                    <rect
                      x={room.x + 10}
                      y={room.y + room.height - 26}
                      width={room.width - 20}
                      height={16}
                      fill="none"
                      stroke="#8D877D"
                      strokeWidth="1"
                    />
                  )}

                  {/* Room Title */}
                  <text
                    x={room.x + room.width / 2}
                    y={room.y + room.height / 2 - 4}
                    textAnchor="middle"
                    fill="#171A19"
                    fontSize={room.width < 110 ? "11" : "14"}
                    fontWeight="600"
                    fontFamily="Georgia, serif"
                  >
                    {room.label}
                  </text>

                  {/* Room Dimensions */}
                  <text
                    x={room.x + room.width / 2}
                    y={room.y + room.height / 2 + 14}
                    textAnchor="middle"
                    fill="#5F625E"
                    fontSize={room.width < 110 ? "9" : "11"}
                    fontFamily="Arial, sans-serif"
                  >
                    {room.dimensions}
                  </text>
                </g>
              ))}

              {/* Architectural Scale Footer */}
              <g transform="translate(560, 526)">
                <line x1="0" y1="0" x2="120" y2="0" stroke="#171A19" strokeWidth="1.5" />
                <line x1="0" y1="-5" x2="0" y2="5" stroke="#171A19" strokeWidth="1.5" />
                <line x1="60" y1="-4" x2="60" y2="4" stroke="#171A19" strokeWidth="1" />
                <line x1="120" y1="-5" x2="120" y2="5" stroke="#171A19" strokeWidth="1.5" />
                <text x="132" y="4" fill="#5F625E" fontSize="10">
                  0 — 10 FT SCALE
                </text>
              </g>
            </svg>
          </div>

          {/* Right Specifications & Connected Navigation */}
          <div className="flex flex-col justify-between border border-charcoal/15 bg-ivory-muted/50 p-6 sm:p-8 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold tracking-[0.24em] text-champagne uppercase">
                  Residence {apartment.code}
                </span>
                <span className="border border-charcoal/20 bg-white px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-charcoal uppercase">
                  {apartment.status}
                </span>
              </div>

              <h3 className="mt-2 font-serif text-3xl font-normal text-charcoal">
                {apartment.type}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                {apartment.summary}
              </p>

              <dl className="mt-6 space-y-3 border-y border-charcoal/15 py-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-charcoal/65">Total Area</dt>
                  <dd className="font-semibold text-charcoal">
                    {apartment.areaSqFt.toLocaleString()} sq. ft.
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-charcoal/65">Bedrooms</dt>
                  <dd className="font-semibold text-charcoal">{apartment.bedrooms}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-charcoal/65">Bathrooms</dt>
                  <dd className="font-semibold text-charcoal">{apartment.bathrooms}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-charcoal/65">Balconies</dt>
                  <dd className="font-semibold text-charcoal">{apartment.balconies}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-charcoal/65">Residence Valuation</dt>
                  <dd className="font-serif text-lg font-semibold text-forest">
                    {apartment.priceLabel}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={onExploreTour}
                className="flex w-full items-center justify-center gap-2 border border-charcoal bg-charcoal px-5 py-3.5 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-forest"
              >
                <Eye className="h-4 w-4 text-champagne" />
                Explore 360° Tour
              </button>

              <button
                type="button"
                onClick={() => onBookViewing(apartment)}
                className="flex w-full items-center justify-center gap-2 border border-champagne bg-champagne px-5 py-3.5 text-xs font-semibold tracking-[0.2em] text-charcoal uppercase transition-colors hover:bg-champagne-light"
              >
                <Calendar className="h-4 w-4" />
                Book a Viewing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
