"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { label: "About", target: "about" },
  { label: "Residences", target: "residences" },
  { label: "Experience", target: "experience" },
  { label: "Contact", target: "contact" },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-champagne/15 bg-charcoal/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Monogram & Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick("hero")}
          className="group flex items-center gap-3 text-left focus:outline-none"
          aria-label="Olentra 3D Real Estate Home"
        >
          <span className="flex h-9 w-9 items-center justify-center border border-champagne/60 bg-charcoal-light font-serif text-lg tracking-widest text-champagne transition-colors group-hover:border-champagne group-hover:bg-champagne group-hover:text-charcoal">
            O
          </span>
          <div>
            <span className="block font-serif text-base font-medium tracking-[0.22em] text-ivory sm:text-lg">
              OLENTRA
            </span>
            <span className="block text-[10px] tracking-[0.34em] text-champagne uppercase">
              3D Real Estate
            </span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.target}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className="text-xs font-medium tracking-[0.2em] text-ivory/80 uppercase transition-colors hover:text-champagne"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleLinkClick("contact")}
            className="border border-champagne bg-champagne px-5 py-2.5 text-xs font-semibold tracking-[0.2em] text-charcoal uppercase transition-all hover:bg-champagne-light"
          >
            Book a Viewing
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center border border-champagne/30 text-ivory md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-champagne/15 bg-charcoal px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="py-1.5 text-left text-xs font-medium tracking-[0.22em] text-ivory/85 uppercase hover:text-champagne"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick("contact")}
              className="mt-2 w-full border border-champagne bg-champagne px-5 py-3 text-center text-xs font-semibold tracking-[0.2em] text-charcoal uppercase"
            >
              Book a Viewing
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
