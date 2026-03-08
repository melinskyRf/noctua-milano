import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", target: "hero" },
  { label: "Menu", target: "menu" },
  { label: "Reservations", target: "reservations" },
  { label: "Gallery", target: "gallery" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (target: string, label: string) => {
    setActive(label);
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-4 left-0 right-0 flex justify-center z-50">
      <div
        className={`inline-flex items-center gap-1 rounded-full backdrop-blur-md border border-text/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          scrolled ? "shadow-md shadow-bg/10" : ""
        }`}
      >
        {/* Logo */}
        <div
          className="p-[2px] rounded-full gradient-accent mr-1 group cursor-pointer"
          onClick={() => scrollTo("hero", "Home")}
        >
          <div className="w-9 h-9 rounded-full bg-surface flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <span className="font-display italic text-[13px] tracking-tighter text-text">
              NC
            </span>
          </div>
        </div>

        {/* Links */}
        {NAV_LINKS.map((link) => (
          <button
            key={link.label}
            onClick={() => scrollTo(link.target, link.label)}
            className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
              active === link.label
                ? "text-text bg-stroke/50"
                : "text-muted hover:text-text hover:bg-stroke/50"
            }`}
          >
            {link.label}
          </button>
        ))}

        {/* CTA */}
        <div className="relative group ml-1" onClick={() => scrollTo("reservations", "Reservations")}>
          <span className="absolute inset-0 -m-[2px] rounded-full gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <span className="relative block rounded-full bg-surface backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-text cursor-pointer">
            Book a Table ↗
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
