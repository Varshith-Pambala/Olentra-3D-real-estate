export type AvailabilityStatus = "Available" | "Reserved" | "Sold";

export type LightingMode = "day" | "sunset" | "night";

export type LayoutArchetype =
  | "3bed-corner"
  | "2bed-premium"
  | "3bed-garden"
  | "2bed-sky"
  | "penthouse";

export interface RoomZone {
  id: string;
  label: string;
  dimensions: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind: "living" | "dining" | "kitchen" | "master" | "bedroom" | "bath" | "balcony" | "foyer";
}

export interface Apartment {
  id: string;
  code: string;
  floorLevel: number;
  tower: "West Tower" | "East Tower";
  type: string;
  archetype: LayoutArchetype;
  areaSqFt: number;
  bedrooms: number;
  bathrooms: number;
  balconies: number;
  exposure: string;
  priceLabel: string;
  status: AvailabilityStatus;
  summary: string;
  /** Normalized floor-plate footprint for interactive floor explorer (viewBox 0 0 800 460) */
  plateRect: {
    x: number;
    y: number;
    width: number;
    height: number;
    wing: string;
  };
  /** Architectural room zones for detailed SVG plan (viewBox 0 0 860 560) */
  rooms: RoomZone[];
}

export interface FloorInfo {
  level: number;
  label: string;
  tier: string;
  elevationFt: number;
  description: string;
  apartments: Apartment[];
}

export interface TourRoom {
  id: "living-kitchen" | "master-bedroom";
  title: string;
  subtitle: string;
  panoramaUrl: string;
  description: string;
  highlights: string[];
  attribution: string;
}

export interface BookingPayload {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
  apartmentCode?: string;
  floorLabel?: string;
  website?: string;
}

export interface BookingApiResponse {
  success: boolean;
  message: string;
  referenceId?: string;
  visitorConfirmationSent?: boolean;
  errors?: Record<string, string>;
}
