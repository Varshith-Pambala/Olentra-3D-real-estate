"use client";

import { useCallback, useMemo, useState } from "react";
import { FLOORS, TOUR_ROOMS } from "@/data/residences";
import type { Apartment } from "@/types";
import { Navbar } from "@/components/layout/Navbar";
import { HeroScene } from "@/components/3d/HeroScene";
import { AboutSection } from "@/components/sections/AboutSection";
import { InteractiveFloorView } from "@/components/floors/InteractiveFloorView";
import { ApartmentPlanSection } from "@/components/apartments/ApartmentPlanSection";
import { PanoramaTourSection } from "@/components/tours/PanoramaTourSection";
import { BookingSection } from "@/components/contact/BookingSection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  // Default to Level 10 so the visitor immediately experiences the signature floor highlight.
  const [selectedFloor, setSelectedFloor] = useState<number>(10);
  const [selectedApartmentId, setSelectedApartmentId] = useState<string>("A-1001");

  const activeFloor = useMemo(
    () => FLOORS.find((f) => f.level === selectedFloor) ?? FLOORS[9],
    [selectedFloor]
  );

  const selectedApartment = useMemo(
    () =>
      activeFloor.apartments.find((a) => a.id === selectedApartmentId) ??
      activeFloor.apartments[0],
    [activeFloor, selectedApartmentId]
  );

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleSelectFloor = useCallback((level: number) => {
    setSelectedFloor(level);
    const targetFloor = FLOORS.find((f) => f.level === level);
    if (targetFloor && targetFloor.apartments.length > 0) {
      setSelectedApartmentId(targetFloor.apartments[0].id);
    }
  }, []);

  const handleSelectApartment = useCallback((apartment: Apartment) => {
    setSelectedFloor(apartment.floorLevel);
    setSelectedApartmentId(apartment.id);
  }, []);

  const handleViewApartment = useCallback(
    (apartment: Apartment) => {
      setSelectedFloor(apartment.floorLevel);
      setSelectedApartmentId(apartment.id);
      scrollToSection("apartment-plan");
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-charcoal text-ivory">
      <Navbar onNavigate={scrollToSection} />

      <main>
        <HeroScene
          floors={FLOORS}
          selectedFloor={selectedFloor}
          onSelectFloor={handleSelectFloor}
          onViewFloorPlan={() => scrollToSection("residences")}
          onBookViewing={() => scrollToSection("contact")}
          onExploreResidences={() => scrollToSection("residences")}
        />

        <AboutSection />

        <InteractiveFloorView
          floors={FLOORS}
          selectedFloor={selectedFloor}
          selectedApartmentId={selectedApartment.id}
          onSelectFloor={handleSelectFloor}
          onSelectApartment={handleSelectApartment}
          onViewApartment={handleViewApartment}
        />

        <ApartmentPlanSection
          apartment={selectedApartment}
          onBackToFloor={() => scrollToSection("residences")}
          onExploreTour={() => scrollToSection("experience")}
          onBookViewing={(apt) => {
            handleSelectApartment(apt);
            scrollToSection("contact");
          }}
        />

        <PanoramaTourSection
          rooms={TOUR_ROOMS}
          selectedApartment={selectedApartment}
          onBookViewing={() => scrollToSection("contact")}
        />

        <BookingSection
          selectedApartment={selectedApartment}
          selectedFloor={selectedFloor}
        />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
