import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const Footer = () => {
  const { ref, isVisible } = useScrollReveal(0.1);

  return (
    <footer className="bg-surface border-t border-stroke">
      <div
        ref={ref}
        className={`max-w-7xl mx-auto px-6 md:px-12 py-20 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-display italic text-text mb-4">Noctua</h3>
            <p className="text-xs text-muted leading-relaxed">
              A two Michelin star restaurant offering contemporary Italian cuisine in an intimate, candlelit setting in the heart of Milano.
            </p>
          </div>

          <div>
            <span className="text-xs text-muted uppercase tracking-[0.2em] mb-4 block">Navigate</span>
            <ul className="space-y-3">
              {["Home", "Menu", "Reservations", "Gallery", "Private Dining", "Chef's Table"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted hover:text-text transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-xs text-muted uppercase tracking-[0.2em] mb-4 block">Contact</span>
            <ul className="space-y-3 text-sm text-muted">
              <li>17 Via della Spiga</li>
              <li>Milano, Italy 20121</li>
              <li className="hover:text-text transition-colors cursor-pointer">hello@noctua.it</li>
              <li className="hover:text-text transition-colors cursor-pointer">+39 02 8765 4321</li>
            </ul>
          </div>

          <div>
            <span className="text-xs text-muted uppercase tracking-[0.2em] mb-4 block">Hours</span>
            <ul className="space-y-3 text-sm text-muted">
              <li>Tue — Sat</li>
              <li>Lunch: 12:00 — 14:30</li>
              <li>Dinner: 19:00 — 23:00</li>
              <li className="text-muted/50">Sun & Mon — Closed</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stroke pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted/50">
            © 2026 Noctua. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Facebook", "TripAdvisor"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs text-muted/50 hover:text-text transition-colors duration-200 uppercase tracking-wider"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
