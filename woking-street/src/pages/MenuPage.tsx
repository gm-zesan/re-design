import { useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { wokingStreet } from "../data/wokingstreet";
import { type MenuCategory, getDishFallback, menuItems } from "../data/menu";
import { useMotion } from "../motion/useMotion";

const CATEGORIES: ("All" | MenuCategory)[] = [
  "All",
  "Appetizers & Shareables",
  "Soups & Salads",
  "Rice & Noodles",
  "Curries & Stir-Fry",
  "Vegetable & Fish",
  "Set Meals & Bowls",
  "Desserts",
  "Drinks",
];

export default function MenuPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeCat, setActiveCat] = useState<"All" | MenuCategory>("All");
  const [query, setQuery] = useState("");
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [previewDish, setPreviewDish] = useState(menuItems[0]);

  useMotion(rootRef, [activeCat]);

  const filtered = useMemo(() => {
    return menuItems.filter((item) => {
      if (activeCat !== "All" && item.category !== activeCat) return false;
      if (onlyPopular && !item.popular) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeCat, onlyPopular, query]);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#1a1816] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#0f2118] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#e7b848]">
                Official Menu · Halal Thai Cuisine
              </p>
              <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.025em] font-semibold">
                From Sukhumvit Street Carts to Satmasjid
              </h1>
            </div>
            <a
              href={wokingStreet.links.menuPdf}
              target="_blank"
              rel="noreferrer"
              className="h-[44px] px-6 rounded-[99px] bg-[#b8441e] hover:bg-[#963414] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors shrink-0"
            >
              <span>Download Menu PDF</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="bg-[#163024] border border-white/15 p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-[#e7b848] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="menu-search"
                name="menuSearch"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Pad Thai, Tom Yum, Crab Rangoon..."
                className="w-full h-[42px] pl-10 pr-4 bg-[#0f2118] border border-white/15 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#e7b848]"
              />
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto justify-between">
              <label className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyPopular}
                  onChange={(e) => setOnlyPopular(e.target.checked)}
                  className="accent-[#b8441e]"
                />
                <span>Guest Favorites Only</span>
              </label>
              <span className="font-mono-spec text-xs text-white/75">{wokingStreet.vatNote}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#f4f5f6]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-10">
          {/* Category Filter Strip */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-4 min-h-[44px] text-xs uppercase tracking-[0.12em] font-semibold border transition-colors cursor-pointer ${
                  activeCat === cat
                    ? "bg-[#b8441e] border-[#b8441e] text-white"
                    : "bg-white border-[#e2e4e7] text-[#5a554f] hover:border-[#1a1816]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 bg-white border border-[#e2e4e7] divide-y divide-[#e2e4e7]">
              {filtered.length === 0 ? (
                <div className="p-12 text-center space-y-3">
                  <p className="text-lg font-medium">No dishes matched your filter.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCat("All");
                      setOnlyPopular(false);
                      setQuery("");
                    }}
                    className="px-6 py-2.5 rounded-[99px] bg-[#b8441e] text-white text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
                  >
                    Show Full Menu
                  </button>
                </div>
              ) : (
                filtered.map((dish) => (
                  <div
                    key={dish.id}
                    onMouseEnter={() => setPreviewDish(dish)}
                    className="p-6 hover:bg-[#f4f5f6] transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#b8441e]">
                          {dish.category}
                        </span>
                        {dish.popular && (
                          <span className="font-mono-spec text-[10px] uppercase px-2 py-0.5 bg-[#0f2118] text-white">
                            Popular
                          </span>
                        )}
                        {dish.spicy && (
                          <span className="font-mono-spec text-[10px] uppercase px-2 py-0.5 bg-[#f4f5f6] border border-[#b8441e] text-[#b8441e]">
                            Spicy
                          </span>
                        )}
                        {dish.shareable && (
                          <span className="font-mono-spec text-[10px] uppercase px-2 py-0.5 bg-[#f4f5f6] border border-[#e2e4e7] text-[#5a554f]">
                            Shareable
                          </span>
                        )}
                      </div>
                      <h2 className="text-xl font-semibold">{dish.name}</h2>
                      <p className="text-sm text-[#5a554f] leading-relaxed">{dish.description}</p>
                    </div>

                    <span className="font-mono-spec text-sm font-semibold text-[#1a1816] shrink-0">
                      {dish.price}
                    </span>
                  </div>
                ))
              )}
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-[108px] space-y-5">
              <div className="bg-white border border-[#e2e4e7] p-4 space-y-4">
                <div className="aspect-[4/3] bg-[#0f2118] overflow-hidden">
                  <img
                    key={previewDish.id}
                    src={previewDish.image}
                    onError={(e) => {
                      e.currentTarget.src = getDishFallback(previewDish.category);
                    }}
                    alt={previewDish.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <p className="font-mono-spec text-[11px] uppercase text-[#b8441e]">
                    {previewDish.category}
                  </p>
                  <h3 className="text-2xl font-semibold">{previewDish.name}</h3>
                  <p className="font-mono-spec text-sm font-medium text-[#1a1816]">
                    {previewDish.price}
                  </p>
                </div>
              </div>

              <div className="bg-[#0f2118] text-white p-6 space-y-3">
                <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#e7b848]">
                  Order Online
                </p>
                <p className="text-sm text-white/80">
                  Available for no-contact delivery and kerbside pickup via Foodpanda.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={wokingStreet.links.foodpandaDelivery}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 bg-[#b8441e] hover:bg-[#963414] text-xs uppercase tracking-[0.12em] font-semibold"
                  >
                    Foodpanda Delivery
                  </a>
                  <a
                    href={wokingStreet.links.foodpandaPickup}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 border border-white/25 hover:border-white text-xs uppercase tracking-[0.12em] font-semibold"
                  >
                    Pickup
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
