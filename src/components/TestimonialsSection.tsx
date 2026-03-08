import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import interiorImg from "@/assets/interior-1.jpg";

const testimonials = [
  {
    quote: "An extraordinary experience that transcends dining. Every detail, from the ambiance to the final course, was impeccable.",
    author: "The New York Times",
    role: "Restaurant Review",
  },
  {
    quote: "Chef Lorenzo has created something truly special — a place where every bite tells a story of passion and mastery.",
    author: "Michelin Guide",
    role: "Two Stars",
  },
  {
    quote: "We celebrated our anniversary here and it was nothing short of magical. The tasting menu is a journey you won't forget.",
    author: "Elena & Marco V.",
    role: "Guests",
  },
];

const TestimonialsSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal(0.1);
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal(0.05);

  return (
    <section className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Subtle bg image */}
      <div className="absolute inset-0">
        <img src={interiorImg} alt="" className="w-full h-full object-cover opacity-10" />
        <div className="absolute inset-0 bg-bg/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div
          ref={headerRef}
          className={`text-center mb-20 transition-all duration-1000 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text leading-[0.95]">
            What they say.
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`bg-surface/60 backdrop-blur-sm border border-stroke/50 rounded-sm p-8 md:p-10 transition-all duration-1000 ease-out ${
                gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: gridVisible ? `${i * 150}ms` : "0ms" }}
            >
              <div className="gradient-accent w-8 h-[2px] mb-6" />
              <p className="text-text/80 text-sm md:text-base leading-relaxed mb-8 font-light">
                "{t.quote}"
              </p>
              <div>
                <p className="text-text text-sm font-medium">{t.author}</p>
                <p className="text-muted text-xs mt-1">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
