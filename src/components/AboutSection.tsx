import chefImg from "@/assets/chef-1.jpg";
import interiorImg from "@/assets/interior-1.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useParallax } from "@/hooks/use-parallax";

const AboutSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal(0.1);
  const { ref: textRef, isVisible: textVisible } = useScrollReveal(0.1);
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal(0.2);
  const { ref: parallax1Ref, offset: offset1 } = useParallax(0.12);
  const { ref: parallax2Ref, offset: offset2 } = useParallax(0.18);

  return (
    <section className="relative py-32 px-6 md:px-12 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div
          ref={headerRef}
          className={`transition-all duration-1000 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4 block">
            Our Story
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text leading-[0.95] mb-16">
            Where passion<br />meets precision.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left: images with parallax */}
          <div className="relative">
            <div
              ref={parallax1Ref}
              className="relative z-10 overflow-hidden rounded-sm"
              style={{ transform: `translateY(${offset1}px)`, transition: "transform 0.1s linear" }}
            >
              <img
                src={interiorImg}
                alt="Noctua restaurant interior with candlelit tables"
                className="w-full aspect-[4/5] object-cover scale-110"
              />
            </div>
            <div
              ref={parallax2Ref}
              className="absolute -bottom-8 -right-8 w-2/3 z-20 overflow-hidden rounded-sm"
              style={{ transform: `translateY(${offset2}px)`, transition: "transform 0.1s linear" }}
            >
              <img
                src={chefImg}
                alt="Chef carefully plating a dish"
                className="w-full aspect-square object-cover scale-110 border-4 border-bg"
              />
            </div>
          </div>

          {/* Right: text */}
          <div
            ref={textRef}
            className={`md:pl-8 pt-16 md:pt-0 transition-all duration-1000 delay-300 ease-out ${
              textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <p className="text-muted leading-relaxed mb-6 text-sm md:text-base">
              Nestled in the heart of Milano, Noctua represents the pinnacle of contemporary fine dining. Founded by Chef Lorenzo Marchetti in 2019, our restaurant has become a destination for those who seek an extraordinary culinary journey.
            </p>
            <p className="text-muted leading-relaxed mb-10 text-sm md:text-base">
              Every dish is a conversation between tradition and innovation — seasonal ingredients sourced from local artisan producers, transformed through techniques honed over decades. We don't just serve meals; we create memories that linger long after the last bite.
            </p>

            <div
              ref={statsRef}
              className={`grid grid-cols-3 gap-8 border-t border-stroke pt-10 transition-all duration-1000 delay-500 ease-out ${
                statsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div>
                <span className="text-3xl md:text-4xl font-display italic text-text">7</span>
                <p className="text-xs text-muted uppercase tracking-wider mt-1">Years</p>
              </div>
              <div>
                <span className="text-3xl md:text-4xl font-display italic text-text">2</span>
                <p className="text-xs text-muted uppercase tracking-wider mt-1">Michelin ★</p>
              </div>
              <div>
                <span className="text-3xl md:text-4xl font-display italic text-text">36</span>
                <p className="text-xs text-muted uppercase tracking-wider mt-1">Seats</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
