"use client";

import { useState } from "react";
import { Calendar, Compass, RotateCcw } from "lucide-react";
import type { Apartment, TourRoom } from "@/types";
import { PanoramaCanvas } from "./PanoramaCanvas";

interface PanoramaTourSectionProps {
  rooms: TourRoom[];
  selectedApartment: Apartment;
  onBookViewing: () => void;
}

export function PanoramaTourSection({
  rooms,
  selectedApartment,
  onBookViewing,
}: PanoramaTourSectionProps) {
  const [activeRoomId, setActiveRoomId] = useState<TourRoom["id"]>(rooms[0].id);
  const [resetSignal, setResetSignal] = useState(0);

  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? rooms[0];

  return (
    <section
      id="experience"
      className="border-t border-champagne/20 bg-charcoal py-20 text-ivory sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Room Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-champagne/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-champagne uppercase">
              Immersive 360° Interior Experience
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-wide text-ivory sm:text-5xl">
              Step Inside {selectedApartment.code}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
              Drag horizontally or vertically to inspect full 360-degree panoramic views of our
              model residences. Switch rooms below at any time.
            </p>
          </div>

          {/* Room Switcher Tabs */}
          <div
            role="tablist"
            aria-label="360-degree interior rooms"
            className="flex flex-wrap gap-2"
          >
            {rooms.map((room) => {
              const isSelected = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveRoomId(room.id)}
                  className={`border px-5 py-3 text-xs font-semibold tracking-[0.2em] uppercase transition-all ${
                    isSelected
                      ? "border-champagne bg-champagne text-charcoal"
                      : "border-champagne/30 bg-charcoal-light text-ivory/85 hover:border-champagne hover:text-champagne"
                  }`}
                >
                  {room.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width 360° Panoramic Viewer Frame */}
        <div className="mt-8 border border-champagne/30 bg-charcoal-light">
          {/* HUD Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-champagne/20 px-4 py-3 sm:px-6">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.24em] text-champagne uppercase">
                Active 360° Room
              </span>
              <h3 className="font-serif text-xl text-ivory">{activeRoom.title}</h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 text-[11px] tracking-[0.14em] text-stone uppercase sm:inline-flex">
                <Compass className="h-3.5 w-3.5 text-champagne" />
                Drag or swipe 360° to look around
              </span>
              <button
                type="button"
                onClick={() => setResetSignal((n) => n + 1)}
                className="inline-flex items-center gap-1.5 border border-champagne/30 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors hover:border-champagne hover:text-champagne"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset View
              </button>
            </div>
          </div>

          <PanoramaCanvas
            panoramaUrl={activeRoom.panoramaUrl}
            roomTitle={activeRoom.title}
            resetSignal={resetSignal}
          />

          {/* Room Narrative & Booking Bridge */}
          <div className="grid gap-6 border-t border-champagne/20 p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-champagne uppercase">
                {activeRoom.subtitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                {activeRoom.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeRoom.highlights.map((item) => (
                  <span
                    key={item}
                    className="border border-champagne/25 bg-charcoal px-3 py-1 text-[11px] tracking-[0.12em] text-ivory/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-stone/70">
                Panorama Source: {activeRoom.attribution}
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <button
                type="button"
                onClick={onBookViewing}
                className="inline-flex w-full items-center justify-center gap-2 border border-champagne bg-champagne px-6 py-3.5 text-xs font-semibold tracking-[0.22em] text-charcoal uppercase transition-colors hover:bg-champagne-light lg:w-auto"
              >
                <Calendar className="h-4 w-4" />
                Book a Private Viewing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
