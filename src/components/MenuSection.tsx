import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";

const MENU_ITEMS = [
  {
    category: "Starters",
    items: [
      { name: "Truffle Spaghettini", desc: "Black truffle, gold leaf, aged parmesan foam", price: "€38", img: dish1 },
      { name: "Tuna Tartare", desc: "Avocado crème, yuzu, crispy shallots", price: "€32" },
      { name: "Foie Gras Torchon", desc: "Brioche, fig compote, Sauternes gel", price: "€36" },
    ],
  },
  {
    category: "Mains",
    items: [
      { name: "Wagyu Ribeye A5", desc: "Bone marrow jus, smoked potato, microgreens", price: "€85", img: dish2 },
      { name: "Dover Sole Meunière", desc: "Brown butter, capers, lemon, haricots verts", price: "€62" },
      { name: "Risotto al Tartufo", desc: "Carnaroli rice, white truffle, mascarpone", price: "€54" },
    ],
  },
  {
    category: "Desserts",
    items: [
      { name: "Chocolate Sphere", desc: "Dark chocolate, gold dust, passion fruit coulis", price: "€24", img: dish3 },
      { name: "Tarte Tatin", desc: "Caramelized apple, vanilla bean ice cream", price: "€22" },
      { name: "Cheese Selection", desc: "Artisan cheeses, honeycomb, walnut bread", price: "€28" },
    ],
  },
];

const MenuSection = () => {
  return (
    <section className="py-32 px-6 md:px-12 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20">
          <div>
            <span className="text-xs text-muted uppercase tracking-[0.3em] mb-4 block">
              The Menu
            </span>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text leading-[0.95]">
              Seasonal<br />selections.
            </h2>
          </div>
          <p className="text-muted text-sm md:text-base max-w-sm mt-6 md:mt-0 leading-relaxed">
            Our menu evolves with the seasons, reflecting the finest ingredients available from our trusted network of producers.
          </p>
        </div>

        {MENU_ITEMS.map((cat) => (
          <div key={cat.category} className="mb-16 last:mb-0">
            <h3 className="text-xs text-muted uppercase tracking-[0.3em] mb-8 pb-4 border-b border-stroke">
              {cat.category}
            </h3>
            <div className="space-y-0">
              {cat.items.map((item) => (
                <div
                  key={item.name}
                  className="group flex items-center gap-6 py-6 border-b border-stroke/50 hover:bg-stroke/20 transition-colors duration-300 px-4 -mx-4 rounded-sm cursor-pointer"
                >
                  {item.img && (
                    <img
                      src={item.img}
                      alt={item.name}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-sm object-cover flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  )}
                  {!item.img && <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <h4 className="text-lg md:text-xl text-text font-display italic group-hover:text-text transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-sm text-muted flex-shrink-0">{item.price}</span>
                    </div>
                    <p className="text-xs md:text-sm text-muted/70 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
