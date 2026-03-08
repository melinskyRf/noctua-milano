import wineImg from "@/assets/wine.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const ReservationsSection = () => {
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal(0.1);
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollReveal(0.1);

  return (
    <section className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={wineImg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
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
            Join us for an unforgettable evening. We recommend booking at least two weeks in advance for weekend dining. Private dining rooms available for special occasions.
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
            <p className="text-muted text-sm">19:00 — 22:30</p>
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
            href="tel:+1234567890"
            className="text-sm text-muted hover:text-text transition-colors duration-200"
          >
            or call +1 (234) 567-890
          </a>
        </div>
      </div>
    </section>
  );
};

export default ReservationsSection;
