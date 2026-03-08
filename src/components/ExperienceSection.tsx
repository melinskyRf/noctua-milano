import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import privateDiningImg from "@/assets/private-dining.jpg";
import wineCellarImg from "@/assets/wine-cellar.jpg";

const ExperienceSection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal(0.1);
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal(0.05);

  return (
    <section className="relative py-32 px-6 md:px-12 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div
          ref={headerRef}
          className={`mb-20 transition-all duration-1000 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4 block">
            The Experience
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text leading-[0.95]">
            Beyond the plate.
          </h2>
        </div>

        <div
          ref={contentRef}
          className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 delay-200 ease-out ${
            contentVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Images side */}
          <div className="space-y-4">
            <div className="relative aspect-[16/10] rounded-sm overflow-hidden">
              <img src={privateDiningImg} alt="Noctua private dining room" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-bg/10" />
            </div>
            <div className="relative aspect-[16/7] rounded-sm overflow-hidden">
              <img src={wineImg} alt="Sommelier curating the wine selection" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-bg/10" />
            </div>
          </div>

          {/* Features */}
          <div className="space-y-10">
            {[
              {
                title: "Tasting Menu",
                desc: "A 12-course journey through seasonal flavors, curated by Chef Lorenzo and paired with wines from our cellar of over 800 labels.",
              },
              {
                title: "Private Dining",
                desc: "Our intimate private room seats up to 12 guests, perfect for celebrations, business dinners, or an exclusive chef's table experience.",
              },
              {
                title: "Wine Cellar",
                desc: "Over 800 carefully selected labels from boutique vineyards across Italy, France, and beyond — guided by our head sommelier.",
              },
              {
                title: "Chef's Table",
                desc: "Sit front row in our kitchen and watch the culinary magic unfold. Limited to 4 guests per evening, by reservation only.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border-l-2 border-stroke pl-6 hover:border-text/30 transition-colors duration-500"
              >
                <h3 className="text-lg md:text-xl font-display italic text-text mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
