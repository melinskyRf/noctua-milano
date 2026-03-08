import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";
import interiorImg from "@/assets/interior-1.jpg";
import chefImg from "@/assets/chef-1.jpg";
import wineImg from "@/assets/wine.jpg";
import dishTuna from "@/assets/dish-tuna.jpg";
import dishRisotto from "@/assets/dish-risotto.jpg";
import dishTatin from "@/assets/dish-tatin.jpg";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { useParallax } from "@/hooks/use-parallax";

const images = [
  { src: dish1, alt: "Truffle spaghettini with gold leaf", span: "col-span-1 row-span-1" },
  { src: interiorImg, alt: "Restaurant interior", span: "col-span-1 row-span-2" },
  { src: dish2, alt: "Wagyu ribeye steak", span: "col-span-1 row-span-1" },
  { src: wineImg, alt: "Sommelier pouring wine", span: "col-span-2 row-span-1" },
  { src: dish3, alt: "Chocolate sphere dessert", span: "col-span-1 row-span-1" },
  { src: chefImg, alt: "Chef plating a dish", span: "col-span-1 row-span-1" },
  { src: dishTuna, alt: "Tuna tartare with avocado", span: "col-span-1 row-span-1" },
  { src: dishRisotto, alt: "White truffle risotto", span: "col-span-1 row-span-1" },
  { src: dishTatin, alt: "Tarte tatin with ice cream", span: "col-span-1 row-span-1" },
];

const ParallaxImage = ({ src, alt, span, index, gridVisible }: { src: string; alt: string; span: string; index: number; gridVisible: boolean }) => {
  const { ref, offset } = useParallax(0.08 + (index % 3) * 0.04);

  return (
    <div
      ref={ref}
      className={`${span} overflow-hidden rounded-sm group cursor-pointer relative transition-all duration-700 ease-out ${
        gridVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: gridVisible ? `${index * 80}ms` : "0ms" }}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 scale-110"
        style={{ transform: `translateY(${offset * 0.5}px) scale(1.1)` }}
      />
      <div className="absolute inset-0 bg-bg/0 group-hover:bg-bg/20 transition-colors duration-500" />
    </div>
  );
};

const GallerySection = () => {
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal(0.1);
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal(0.05);

  return (
    <section className="py-32 px-6 md:px-12 bg-bg">
      <div className="max-w-7xl mx-auto">
        <div
          ref={headerRef}
          className={`text-center mb-20 transition-all duration-1000 ease-out ${
            headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4 block">
            Gallery
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text leading-[0.95]">
            A visual feast.
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[250px] md:auto-rows-[300px]"
        >
          {images.map((img, i) => (
            <ParallaxImage
              key={i}
              src={img.src}
              alt={img.alt}
              span={img.span}
              index={i}
              gridVisible={gridVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
