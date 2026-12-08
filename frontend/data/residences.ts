import type {
  Apartment,
  AvailabilityStatus,
  FloorInfo,
  LayoutArchetype,
  RoomZone,
  TourRoom,
} from "@/types";

export const ROOM_LAYOUTS: Record<LayoutArchetype, RoomZone[]> = {
  "3bed-corner": [
    {
      id: "balcony-west",
      label: "Balcony",
      dimensions: "26'0\" × 7'6\"",
      x: 40,
      y: 30,
      width: 470,
      height: 68,
      kind: "balcony",
    },
    {
      id: "living",
      label: "Living Room",
      dimensions: "22'4\" × 16'0\"",
      x: 40,
      y: 98,
      width: 290,
      height: 210,
      kind: "living",
    },
    {
      id: "dining",
      label: "Dining Area",
      dimensions: "14'0\" × 12'6\"",
      x: 330,
      y: 98,
      width: 180,
      height: 130,
      kind: "dining",
    },
    {
      id: "kitchen",
      label: "Kitchen",
      dimensions: "14'0\" × 10'0\"",
      x: 330,
      y: 228,
      width: 180,
      height: 112,
      kind: "kitchen",
    },
    {
      id: "foyer",
      label: "Private Foyer",
      dimensions: "10'0\" × 8'0\"",
      x: 190,
      y: 308,
      width: 140,
      height: 82,
      kind: "foyer",
    },
    {
      id: "bath-guest",
      label: "Bathroom",
      dimensions: "8'6\" × 7'0\"",
      x: 40,
      y: 308,
      width: 150,
      height: 82,
      kind: "bath",
    },
    {
      id: "master",
      label: "Master Bedroom",
      dimensions: "18'0\" × 15'6\"",
      x: 510,
      y: 98,
      width: 250,
      height: 210,
      kind: "master",
    },
    {
      id: "balcony-east",
      label: "Balcony",
      dimensions: "16'0\" × 6'6\"",
      x: 760,
      y: 98,
      width: 60,
      height: 210,
      kind: "balcony",
    },
    {
      id: "bath-master",
      label: "Bathroom",
      dimensions: "11'0\" × 8'6\"",
      x: 510,
      y: 308,
      width: 145,
      height: 110,
      kind: "bath",
    },
    {
      id: "bath-shared",
      label: "Bathroom",
      dimensions: "8'6\" × 8'6\"",
      x: 655,
      y: 308,
      width: 105,
      height: 110,
      kind: "bath",
    },
    {
      id: "bedroom-2",
      label: "Bedroom 2",
      dimensions: "14'0\" × 13'0\"",
      x: 40,
      y: 390,
      width: 245,
      height: 140,
      kind: "bedroom",
    },
    {
      id: "bedroom-3",
      label: "Bedroom 3",
      dimensions: "14'0\" × 13'0\"",
      x: 285,
      y: 390,
      width: 225,
      height: 140,
      kind: "bedroom",
    },
  ],
  "3bed-garden": [
    {
      id: "balcony-main",
      label: "Balcony",
      dimensions: "32'0\" × 8'0\"",
      x: 40,
      y: 30,
      width: 560,
      height: 70,
      kind: "balcony",
    },
    {
      id: "living",
      label: "Living Room",
      dimensions: "23'0\" × 16'6\"",
      x: 40,
      y: 100,
      width: 310,
      height: 210,
      kind: "living",
    },
    {
      id: "dining",
      label: "Dining Area",
      dimensions: "15'6\" × 12'0\"",
      x: 350,
      y: 100,
      width: 250,
      height: 110,
      kind: "dining",
    },
    {
      id: "kitchen",
      label: "Kitchen",
      dimensions: "15'6\" × 10'6\"",
      x: 350,
      y: 210,
      width: 250,
      height: 100,
      kind: "kitchen",
    },
    {
      id: "master",
      label: "Master Bedroom",
      dimensions: "18'6\" × 16'0\"",
      x: 600,
      y: 100,
      width: 220,
      height: 210,
      kind: "master",
    },
    {
      id: "balcony-master",
      label: "Balcony",
      dimensions: "13'0\" × 6'6\"",
      x: 600,
      y: 30,
      width: 220,
      height: 70,
      kind: "balcony",
    },
    {
      id: "bath-master",
      label: "Bathroom",
      dimensions: "11'0\" × 8'0\"",
      x: 600,
      y: 310,
      width: 220,
      height: 95,
      kind: "bath",
    },
    {
      id: "bedroom-2",
      label: "Bedroom 2",
      dimensions: "14'6\" × 13'0\"",
      x: 40,
      y: 380,
      width: 245,
      height: 145,
      kind: "bedroom",
    },
    {
      id: "bedroom-3",
      label: "Bedroom 3",
      dimensions: "14'6\" × 13'0\"",
      x: 285,
      y: 380,
      width: 245,
      height: 145,
      kind: "bedroom",
    },
    {
      id: "bath-2",
      label: "Bathroom",
      dimensions: "9'0\" × 7'6\"",
      x: 40,
      y: 310,
      width: 150,
      height: 70,
      kind: "bath",
    },
    {
      id: "bath-3",
      label: "Bathroom",
      dimensions: "9'0\" × 7'6\"",
      x: 380,
      y: 310,
      width: 150,
      height: 70,
      kind: "bath",
    },
    {
      id: "foyer",
      label: "Gallery Entry",
      dimensions: "11'0\" × 7'0\"",
      x: 190,
      y: 310,
      width: 190,
      height: 70,
      kind: "foyer",
    },
  ],
  "2bed-premium": [
    {
      id: "balcony-main",
      label: "Balcony",
      dimensions: "24'0\" × 7'6\"",
      x: 60,
      y: 34,
      width: 470,
      height: 72,
      kind: "balcony",
    },
    {
      id: "living",
      label: "Living Room",
      dimensions: "20'6\" × 15'0\"",
      x: 60,
      y: 106,
      width: 285,
      height: 214,
      kind: "living",
    },
    {
      id: "dining",
      label: "Dining Area",
      dimensions: "13'6\" × 11'6\"",
      x: 345,
      y: 106,
      width: 185,
      height: 112,
      kind: "dining",
    },
    {
      id: "kitchen",
      label: "Kitchen",
      dimensions: "13'6\" × 10'0\"",
      x: 345,
      y: 218,
      width: 185,
      height: 102,
      kind: "kitchen",
    },
    {
      id: "master",
      label: "Master Bedroom",
      dimensions: "17'6\" × 15'0\"",
      x: 530,
      y: 106,
      width: 270,
      height: 214,
      kind: "master",
    },
    {
      id: "bath-master",
      label: "Bathroom",
      dimensions: "10'6\" × 8'0\"",
      x: 530,
      y: 320,
      width: 270,
      height: 95,
      kind: "bath",
    },
    {
      id: "bedroom-2",
      label: "Bedroom 2",
      dimensions: "14'6\" × 13'0\"",
      x: 60,
      y: 385,
      width: 285,
      height: 140,
      kind: "bedroom",
    },
    {
      id: "bath-guest",
      label: "Bathroom",
      dimensions: "9'0\" × 8'0\"",
      x: 60,
      y: 320,
      width: 140,
      height: 65,
      kind: "bath",
    },
    {
      id: "foyer",
      label: "Entry Foyer",
      dimensions: "11'0\" × 6'6\"",
      x: 200,
      y: 320,
      width: 330,
      height: 65,
      kind: "foyer",
    },
  ],
  "2bed-sky": [
    {
      id: "balcony-north",
      label: "Balcony",
      dimensions: "22'0\" × 7'0\"",
      x: 60,
      y: 34,
      width: 450,
      height: 68,
      kind: "balcony",
    },
    {
      id: "living",
      label: "Living Room",
      dimensions: "21'0\" × 15'6\"",
      x: 60,
      y: 102,
      width: 270,
      height: 218,
      kind: "living",
    },
    {
      id: "dining",
      label: "Dining Area",
      dimensions: "13'0\" × 11'6\"",
      x: 330,
      y: 102,
      width: 180,
      height: 112,
      kind: "dining",
    },
    {
      id: "kitchen",
      label: "Kitchen",
      dimensions: "13'0\" × 10'6\"",
      x: 330,
      y: 214,
      width: 180,
      height: 106,
      kind: "kitchen",
    },
    {
      id: "master",
      label: "Master Bedroom",
      dimensions: "17'0\" × 15'0\"",
      x: 510,
      y: 102,
      width: 240,
      height: 218,
      kind: "master",
    },
    {
      id: "balcony-east",
      label: "Balcony",
      dimensions: "15'0\" × 6'0\"",
      x: 750,
      y: 102,
      width: 60,
      height: 218,
      kind: "balcony",
    },
    {
      id: "bath-master",
      label: "Bathroom",
      dimensions: "10'0\" × 8'6\"",
      x: 510,
      y: 320,
      width: 240,
      height: 98,
      kind: "bath",
    },
    {
      id: "bedroom-2",
      label: "Bedroom 2",
      dimensions: "14'6\" × 13'0\"",
      x: 60,
      y: 386,
      width: 270,
      height: 138,
      kind: "bedroom",
    },
    {
      id: "bath-2",
      label: "Bathroom",
      dimensions: "8'6\" × 7'6\"",
      x: 60,
      y: 320,
      width: 140,
      height: 66,
      kind: "bath",
    },
    {
      id: "foyer",
      label: "Gallery Entry",
      dimensions: "11'0\" × 6'6\"",
      x: 200,
      y: 320,
      width: 310,
      height: 66,
      kind: "foyer",
    },
  ],
  penthouse: [
    {
      id: "balcony-sky",
      label: "Balcony",
      dimensions: "38'0\" × 9'0\"",
      x: 40,
      y: 26,
      width: 780,
      height: 74,
      kind: "balcony",
    },
    {
      id: "living",
      label: "Living Room",
      dimensions: "26'0\" × 18'0\"",
      x: 40,
      y: 100,
      width: 320,
      height: 210,
      kind: "living",
    },
    {
      id: "dining",
      label: "Dining Area",
      dimensions: "16'0\" × 13'0\"",
      x: 360,
      y: 100,
      width: 210,
      height: 110,
      kind: "dining",
    },
    {
      id: "kitchen",
      label: "Kitchen",
      dimensions: "16'0\" × 11'0\"",
      x: 360,
      y: 210,
      width: 210,
      height: 100,
      kind: "kitchen",
    },
    {
      id: "master",
      label: "Master Bedroom",
      dimensions: "20'0\" × 17'0\"",
      x: 570,
      y: 100,
      width: 250,
      height: 210,
      kind: "master",
    },
    {
      id: "bath-master",
      label: "Bathroom",
      dimensions: "12'0\" × 8'6\"",
      x: 570,
      y: 310,
      width: 250,
      height: 100,
      kind: "bath",
    },
    {
      id: "bedroom-2",
      label: "Bedroom 2",
      dimensions: "15'0\" × 13'6\"",
      x: 40,
      y: 382,
      width: 260,
      height: 148,
      kind: "bedroom",
    },
    {
      id: "bedroom-3",
      label: "Bedroom 3",
      dimensions: "15'0\" × 13'6\"",
      x: 300,
      y: 382,
      width: 270,
      height: 148,
      kind: "bedroom",
    },
    {
      id: "bath-2",
      label: "Bathroom",
      dimensions: "9'0\" × 7'6\"",
      x: 40,
      y: 310,
      width: 155,
      height: 72,
      kind: "bath",
    },
    {
      id: "bath-3",
      label: "Bathroom",
      dimensions: "9'0\" × 7'6\"",
      x: 415,
      y: 310,
      width: 155,
      height: 72,
      kind: "bath",
    },
    {
      id: "foyer",
      label: "Private Lift Lobby",
      dimensions: "13'0\" × 7'6\"",
      x: 195,
      y: 310,
      width: 220,
      height: 72,
      kind: "foyer",
    },
  ],
};

function statusPattern(level: number, unitIndex: number): AvailabilityStatus {
  if (level === 10) {
    const map: AvailabilityStatus[] = ["Available", "Reserved", "Sold", "Available"];
    return map[unitIndex] ?? "Available";
  }
  if (level >= 14) {
    return unitIndex % 2 === 0 ? "Available" : "Reserved";
  }
  const cycle = (level + unitIndex * 2) % 5;
  if (cycle === 0 || cycle === 3) return "Available";
  if (cycle === 1 || cycle === 4) return "Reserved";
  return "Sold";
}

function buildFloorDescription(level: number): { tier: string; description: string } {
  if (level <= 4) {
    return {
      tier: "Garden Podium Collection",
      description:
        "Elevated above the landscaped courtyard and private reflection gardens, offering serene canopy views and expansive outdoor terraces.",
    };
  }
  if (level <= 9) {
    return {
      tier: "Parkview Residences",
      description:
        "Mid-rise residences framed by floor-to-ceiling low-iron glazing, balancing warm natural daylight with unobstructed parkland vistas.",
    };
  }
  if (level <= 13) {
    return {
      tier: "Sky Crest Collection",
      description:
        "High-altitude corner residences featuring dual-aspect panoramas, private recessed loggias, and bespoke architectural finishes.",
    };
  }
  return {
    tier: "Crown Penthouse Collection",
    description:
      "Limited-edition summit residences with private elevator arrival, wrap-around sky terraces, and commanding 270-degree horizon views.",
  };
}

function createApartmentsForFloor(level: number): Apartment[] {
  const padded = String(level).padStart(2, "0");
  const isPenthouse = level >= 14;
  const priceBoost = (level - 1) * 45000;

  const definitions: Array<{
    suffix: string;
    tower: "West Tower" | "East Tower";
    type: string;
    archetype: LayoutArchetype;
    areaSqFt: number;
    bedrooms: number;
    bathrooms: number;
    balconies: number;
    exposure: string;
    basePrice: number;
    summary: string;
    plateRect: Apartment["plateRect"];
  }> = [
    {
      suffix: "01",
      tower: "West Tower",
      type: isPenthouse ? "3 Bed Crown Corner Penthouse" : "3 Bed Corner Residence",
      archetype: isPenthouse ? "penthouse" : "3bed-corner",
      areaSqFt: isPenthouse ? 2480 : 1850,
      bedrooms: 3,
      bathrooms: 3,
      balconies: 2,
      exposure: "North-West Skyline",
      basePrice: isPenthouse ? 3450000 : 1980000,
      summary:
        "Dual-aspect corner residence with wrap-around terraces, chef's island kitchen, and private master sanctuary.",
      plateRect: { x: 38, y: 42, width: 324, height: 172, wing: "West Tower · North Corner" },
    },
    {
      suffix: "02",
      tower: "West Tower",
      type: "2 Bed Premium Residence",
      archetype: "2bed-premium",
      areaSqFt: isPenthouse ? 1760 : 1450,
      bedrooms: 2,
      bathrooms: 2,
      balconies: 1,
      exposure: "South Courtyard",
      basePrice: isPenthouse ? 2280000 : 1480000,
      summary:
        "Refined open-plan living and dining pavilion overlooking the sculpted landscape gardens and reflecting pool.",
      plateRect: { x: 38, y: 244, width: 324, height: 172, wing: "West Tower · South Terrace" },
    },
    {
      suffix: "03",
      tower: "East Tower",
      type: isPenthouse ? "3 Bed Sky Garden Penthouse" : "3 Bed Garden Residence",
      archetype: isPenthouse ? "penthouse" : "3bed-garden",
      areaSqFt: isPenthouse ? 2620 : 1920,
      bedrooms: 3,
      bathrooms: 3,
      balconies: 2,
      exposure: "East Botanical Horizon",
      basePrice: isPenthouse ? 3680000 : 2120000,
      summary:
        "Expansive entertaining gallery, bespoke stone kitchen, and dual outdoor loggias bathed in morning light.",
      plateRect: { x: 438, y: 42, width: 324, height: 172, wing: "East Tower · Botanical Wing" },
    },
    {
      suffix: "04",
      tower: "East Tower",
      type: "2 Bed Sky Terrace Residence",
      archetype: "2bed-sky",
      areaSqFt: isPenthouse ? 1820 : 1520,
      bedrooms: 2,
      bathrooms: 2,
      balconies: 2,
      exposure: "South-East Panorama",
      basePrice: isPenthouse ? 2420000 : 1590000,
      summary:
        "Light-filled split-bedroom layout featuring a private master balcony and seamless indoor-outdoor flow.",
      plateRect: { x: 438, y: 244, width: 324, height: 172, wing: "East Tower · Park Exposure" },
    },
  ];

  return definitions.map((def, idx) => {
    const code = `A-${padded}${def.suffix}`;
    const totalPrice = def.basePrice + priceBoost;
    return {
      id: code,
      code,
      floorLevel: level,
      tower: def.tower,
      type: def.type,
      archetype: def.archetype,
      areaSqFt: def.areaSqFt,
      bedrooms: def.bedrooms,
      bathrooms: def.bathrooms,
      balconies: def.balconies,
      exposure: def.exposure,
      priceLabel: `$${(totalPrice / 1_000_000).toFixed(2)}M`,
      status: statusPattern(level, idx),
      summary: def.summary,
      plateRect: def.plateRect,
      rooms: ROOM_LAYOUTS[def.archetype],
    };
  });
}

export const FLOORS: FloorInfo[] = Array.from({ length: 15 }, (_, idx) => {
  const level = idx + 1;
  const { tier, description } = buildFloorDescription(level);
  return {
    level,
    label: `Level ${String(level).padStart(2, "0")}`,
    tier,
    elevationFt: level * 12,
    description,
    apartments: createApartmentsForFloor(level),
  };
});

export const TOUR_ROOMS: TourRoom[] = [
  {
    id: "living-kitchen",
    title: "Living Room + Kitchen",
    subtitle: "Open-Concept Pavilion & Culinary Island",
    panoramaUrl: "/panoramas/living-kitchen.jpg",
    description:
      "Floor-to-ceiling low-iron glass frames panoramic light across European white oak flooring, honed travertine counters, and seamless living-dining flow.",
    highlights: ["11 ft Clear Ceiling Height", "Honed Stone Island", "Full-Height Acoustic Glazing"],
    attribution: "Poly Haven — Glasshouse Interior (CC0 1.0 Public Domain)",
  },
  {
    id: "master-bedroom",
    title: "Master Bedroom",
    subtitle: "Private Suite & Terrace Access",
    panoramaUrl: "/panoramas/master-bedroom.jpg",
    description:
      "A tranquil sanctuary designed with acoustic wall paneling, warm recessed cove lighting, and direct sliding-glass access to a private balcony.",
    highlights: ["Private Terrace Access", "Automated Blackout Drapery", "Custom Dressing Gallery"],
    attribution: "Poly Haven — Relax Inn Seaview Suite (CC0 1.0 Public Domain)",
  },
];
