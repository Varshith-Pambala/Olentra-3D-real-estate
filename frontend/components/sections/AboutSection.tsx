"use client";

import { Compass, ShieldCheck, Trees, Waves } from "lucide-react";

const PILLARS = [
  {
    Icon: Compass,
    title: "Sculpted Twin-Tower Architecture",
    detail:
      "Dual 15-story limestone and low-iron glass towers oriented to capture golden-hour light and cross-breeze ventilation.",
  },
  {
    Icon: Trees,
    title: "Private Botanical Sanctuary",
    detail:
      "Two acres of landscaped courtyard gardens, limestone walking paths, reflecting water courts, and shaded specimen trees.",
  },
  {
    Icon: Waves,
    title: "Sky Wellness & Resident Club",
    detail:
      "Heated infinity lap pool, private thermal spa suites, sommelier wine lounge, and dedicated 24-hour concierge arrival.",
  },
  {
    Icon: ShieldCheck,
    title: "Pre-Construction Bespoke Finishes",
    detail:
      "Early acquisition unlocks custom stone palettes, European white oak millwork, and smart acoustic climate automation.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-champagne/15 bg-ivory py-20 text-charcoal sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.3em] text-forest uppercase">
              Architectural Vision
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight font-normal tracking-tight text-charcoal sm:text-5xl">
              Crafted for quiet permanence above the city canopy.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-charcoal/80 sm:text-base">
              Olentra 3D Real Estate pairs timeless travertine proportions with contemporary
              structural glazing. With just four corner-oriented residences per level, privacy,
              natural daylight, and indoor-outdoor living define every floor plate.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ Icon, title, detail }) => (
            <article
              key={title}
              className="border border-charcoal/15 bg-ivory-muted/55 p-7 transition-colors hover:border-champagne"
            >
              <Icon className="h-6 w-6 text-champagne" strokeWidth={1.5} />
              <h3 className="mt-5 font-serif text-xl font-medium text-charcoal">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-charcoal/75">{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
