import { useMemo, useRef, useState } from "react";
import { ArrowUpRight, MapPin, Search, User } from "lucide-react";
import { properties } from "../data/properties";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function RoommatesPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [keyword, setKeyword] = useState("");
  const [typeFilter, setTypeFilter] = useState<"All" | "Roommates" | "Sublet/Room">("All");
  const [genderFilter, setGenderFilter] = useState<"All" | "Male" | "Female">("All");

  useMotion(rootRef, [typeFilter, genderFilter]);

  const sharedListings = useMemo(() => {
    return properties.filter((p) => {
      const isRoommateOrSublet = p.purpose === "Roommates" || p.category === "Sublet/Room";
      if (!isRoommateOrSublet) return false;
      if (typeFilter === "Roommates" && p.purpose !== "Roommates") return false;
      if (typeFilter === "Sublet/Room" && p.category !== "Sublet/Room") return false;
      if (genderFilter !== "All" && p.gender !== genderFilter) return false;
      if (keyword.trim()) {
        const q = keyword.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [keyword, typeFilter, genderFilter]);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#111814] pt-[76px]">
      <section className="py-16 lg:py-24 bg-[#f4f6f5] border-b border-[#e2e6e3]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#33a148] font-semibold">
              Shared Living &amp; Accommodations
            </p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-medium">
              Roommates, Paying Guest &amp; Sublet Rooms
            </h1>
            <p className="text-base text-[#556159] leading-relaxed">
              Verified Independent Mess, Paying Guest (Shared &amp; Private Rooms), and Sublet
              apartments posted directly by property owners across Dhaka.
            </p>
          </div>

          <div className="bg-white border border-[#e2e6e3] p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 relative flex items-center">
              <Search className="w-4 h-4 text-[#556159] absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Search Mirpur, Gulshan, Ramna, Farmgate..."
                className="w-full h-[44px] pl-11 pr-4 border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
              />
            </div>
            <div className="md:col-span-4 flex flex-wrap gap-2">
              {(["All", "Roommates", "Sublet/Room"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTypeFilter(tab)}
                  className={`px-4 h-[40px] text-xs uppercase tracking-[0.12em] font-semibold border transition-colors cursor-pointer ${
                    typeFilter === tab
                      ? "bg-[#33a148] border-[#33a148] text-white"
                      : "bg-white border-[#e2e6e3] text-[#556159] hover:border-[#111814]"
                  }`}
                >
                  {tab === "All" ? "All Shared" : tab}
                </button>
              ))}
            </div>
            <div className="md:col-span-3 flex flex-wrap gap-2 justify-start md:justify-end">
              {(["All", "Male", "Female"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGenderFilter(g)}
                  className={`px-3.5 h-[40px] text-xs uppercase tracking-[0.12em] font-semibold border transition-colors cursor-pointer ${
                    genderFilter === g
                      ? "bg-[#0e1612] border-[#0e1612] text-white"
                      : "bg-white border-[#e2e6e3] text-[#556159] hover:border-[#111814]"
                  }`}
                >
                  {g === "All" ? "Any Gender" : g}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          <div className="flex items-center justify-between border-b border-[#e2e6e3] pb-4">
            <p className="text-xs uppercase tracking-[0.16em] text-[#556159] font-medium">
              Showing {sharedListings.length} Verified Listings
            </p>
            <TransitionLink
              to="/contact"
              className="text-xs uppercase tracking-[0.14em] font-semibold text-[#33a148] hover:text-[#257e36]"
            >
              Tell Us Your Requirement →
            </TransitionLink>
          </div>

          {sharedListings.length === 0 ? (
            <div className="py-16 text-center bg-[#f4f6f5] border border-[#e2e6e3] space-y-3">
              <p className="text-lg font-medium">No roommate or sublet listings match your filter.</p>
              <button
                type="button"
                onClick={() => {
                  setKeyword("");
                  setTypeFilter("All");
                  setGenderFilter("All");
                }}
                className="px-6 py-2.5 rounded-[99px] bg-[#33a148] text-white text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {sharedListings.map((item) => (
                <TransitionLink
                  key={item.id}
                  to={`/properties/${item.id}`}
                  className="group bg-white border border-[#e2e6e3] hover:border-[#33a148] transition-colors flex flex-col overflow-hidden"
                >
                  <div className="aspect-[16/10] bg-[#f4f6f5] overflow-hidden relative" data-img-reveal>
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 bg-[#0e1612]/90 text-white text-[10px] uppercase tracking-[0.14em] font-semibold">
                      {item.category}
                    </span>
                    <span className="absolute bottom-3 left-3 px-3 py-1 bg-[#33a148] text-white text-[11px] font-semibold">
                      {item.priceLabel}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <h2 className="text-lg font-medium leading-snug group-hover:text-[#33a148] transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-xs text-[#556159] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#33a148]" />
                        <span>{item.location}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#e2e6e3] text-xs">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#556159]">
                          Type
                        </span>
                        <span className="font-semibold text-[#111814]">
                          {item.roomType || item.sizeLabel}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#556159]">
                          Baths
                        </span>
                        <span className="font-semibold text-[#111814] tabular-nums">
                          {item.baths ?? 0}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-[#556159]">
                          {item.gender ? "Gender" : "Beds"}
                        </span>
                        <span className="font-semibold text-[#111814]">
                          {item.gender ?? item.bedrooms ?? 1}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#e2e6e3] flex items-center justify-between text-xs text-[#556159]">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#33a148]" />
                        {item.developer}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#111814] group-hover:text-[#33a148]">
                        Details <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </TransitionLink>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
