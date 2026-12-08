"use client";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-champagne/20 bg-charcoal py-14 text-ivory">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <p className="font-serif text-xl tracking-[0.22em] text-ivory uppercase">
            Aurelia Residences
          </p>
          <p className="mt-1 text-xs tracking-[0.18em] text-champagne uppercase">
            Elevated Living. Beautifully Imagined.
          </p>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-stone">
            Pre-construction architectural showcase. All floor dimensions, layouts, and visual
            renders are illustrative for private residential inquiry.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs tracking-[0.18em] text-stone uppercase">
          <button
            type="button"
            onClick={() => onNavigate("about")}
            className="hover:text-champagne"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate("residences")}
            className="hover:text-champagne"
          >
            Residences
          </button>
          <button
            type="button"
            onClick={() => onNavigate("experience")}
            className="hover:text-champagne"
          >
            360° Experience
          </button>
          <button
            type="button"
            onClick={() => onNavigate("contact")}
            className="hover:text-champagne"
          >
            Contact
          </button>
        </div>
      </div>
    </footer>
  );
}
