import restaurantBg from "@/assets/restaurant-bg.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const ReservationsSection = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal(0.1);
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal(0.1);
  const { ref: mapRef, isVisible: mapVisible } = useScrollReveal(0.05);

  return (
    <section className="relative py-32 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0">
        <img src={restaurantBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-bg/75 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top: reservation info */}
        <div className="text-center mb-20">
          <div
            ref={contentRef}
            className={`transition-all duration-1000 ease-out ${
              contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4 block">
              Reservations
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text leading-[0.95] mb-6">
              Reserve your table.
            </h2>
            <p className="text-muted text-sm md:text-base max-w-lg mx-auto leading-relaxed mb-12">
              Join us for an unforgettable evening at Noctua. We recommend booking at least two weeks in advance for weekend dining. Private dining rooms available for special occasions.
            </p>
          </div>

          <div
            ref={cardsRef}
            className={`grid sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-12 transition-all duration-1000 delay-200 ease-out ${
              cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-surface/80 backdrop-blur-md border border-stroke rounded-sm p-6 text-left">
              <span className="text-xs text-muted uppercase tracking-wider">Lunch</span>
              <p className="text-text text-sm mt-2">Tuesday — Saturday</p>
              <p className="text-muted text-sm">12:00 — 14:30</p>
            </div>
            <div className="bg-surface/80 backdrop-blur-md border border-stroke rounded-sm p-6 text-left">
              <span className="text-xs text-muted uppercase tracking-wider">Dinner</span>
              <p className="text-text text-sm mt-2">Tuesday — Saturday</p>
              <p className="text-muted text-sm">19:00 — 23:00</p>
            </div>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-400 ease-out ${
              cardsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="relative group">
              <span className="absolute inset-0 -m-[2px] rounded-full gradient-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative block px-8 py-4 bg-text text-bg text-sm rounded-full cursor-pointer transition-transform duration-200 hover:scale-105 font-medium">
                Book Online
              </span>
            </div>
            <a
              href="tel:+390287654321"
              className="text-sm text-muted hover:text-text transition-colors duration-200"
            >
              or call +39 02 8765 4321
            </a>
          </div>
        </div>

        {/* Map + Contact */}
        <div
          ref={mapRef}
          className={`grid md:grid-cols-5 gap-6 transition-all duration-1000 ease-out ${
            mapVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Map */}
          <div className="md:col-span-3 rounded-sm overflow-hidden border border-stroke h-[350px] md:h-[400px]">
            <iframe
              title="Noctua Restaurant Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2798.2!2d9.197!3d45.469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4786c6a1a7d3e1e7%3A0x1!2sVia+della+Spiga%2C+Milano!5e0!3m2!1sit!2sit!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9) contrast(1.1)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact info */}
          <div className="md:col-span-2 bg-surface/80 backdrop-blur-md border border-stroke rounded-sm p-8 flex flex-col justify-center">
            <h3 className="text-xl font-display italic text-text mb-6">Find us</h3>
            
            <div className="space-y-6">
              <div>
                <span className="text-xs text-muted uppercase tracking-wider block mb-2">Address</span>
                <p className="text-text text-sm">17 Via della Spiga</p>
                <p className="text-muted text-sm">Milano, Italy 20121</p>
              </div>

              <div>
                <span className="text-xs text-muted uppercase tracking-wider block mb-2">Phone</span>
                <a href="tel:+390287654321" className="text-text text-sm hover:text-muted transition-colors">
                  +39 02 8765 4321
                </a>
              </div>

              <div>
                <span className="text-xs text-muted uppercase tracking-wider block mb-2">Email</span>
                <a href="mailto:hello@noctua.it" className="text-text text-sm hover:text-muted transition-colors">
                  hello@noctua.it
                </a>
              </div>

              <div className="pt-4 border-t border-stroke">
                <span className="text-xs text-muted uppercase tracking-wider block mb-2">Getting here</span>
                <p className="text-muted text-xs leading-relaxed">
                  Located in Milan's fashion district, steps from Montenapoleone metro station (Line 3). Valet parking available upon request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationsSection;
