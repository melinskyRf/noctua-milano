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
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-display italic text-text mb-4">Aurelio</h3>
            <p className="text-xs text-muted leading-relaxed">
              A two Michelin star restaurant offering contemporary Italian cuisine in an intimate, candlelit setting.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <span className="text-xs text-muted uppercase tracking-[0.2em] mb-4 block">Navigate</span>
            <ul className="space-y-3">
              {["Home", "Menu", "Reservations", "Gallery", "Private Dining"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted hover:text-text transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <span className="text-xs text-muted uppercase tracking-[0.2em] mb-4 block">Contact</span>
            <ul className="space-y-3 text-sm text-muted">
              <li>42 Via Montenapoleone</li>
              <li>Milano, Italy 20121</li>
              <li className="hover:text-text transition-colors cursor-pointer">info@aurelio.com</li>
              <li className="hover:text-text transition-colors cursor-pointer">+39 02 1234 5678</li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <span className="text-xs text-muted uppercase tracking-[0.2em] mb-4 block">Hours</span>
            <ul className="space-y-3 text-sm text-muted">
              <li>Tue — Sat</li>
              <li>Lunch: 12:00 — 14:30</li>
              <li>Dinner: 19:00 — 22:30</li>
              <li className="text-muted/50">Sun & Mon — Closed</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stroke pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted/50">
            © 2026 Aurelio. All rights reserved.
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
