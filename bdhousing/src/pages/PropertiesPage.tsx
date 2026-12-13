import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { properties } from "../data/properties";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const CATEGORIES = [
  "All",
  "Apartment/Flats",
  "Independent House",
  "Office Space",
  "Residential Plot",
  "Sublet/Room",
  "Commercial",
  "Independent Mess",
  "Paying Guest",
];

export default function PropertiesPage() {
  const [searchParams] = useSearchParams();
  const scope = useRef<HTMLDivElement>(null);

  const [purpose, setPurpose] = useState<string>(searchParams.get("purpose") || "All");
  const [category, setCategory] = useState<string>(searchParams.get("category") || "All");
  const [city, setCity] = useState<string>(searchParams.get("city") || "All");
  const [status, setStatus] = useState<string>("All");
  const [query, setQuery] = useState<string>(searchParams.get("q") || "");
  const [minSize, setMinSize] = useState<string>("");
  const [maxSize, setMaxSize] = useState<string>("");
  const [minBeds, setMinBeds] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [postedCompany, setPostedCompany] = useState<boolean>(true);
  const [postedIndividual, setPostedIndividual] = useState<boolean>(true);
  const [sortBy, setSortBy] = useState<"latest" | "biggest" | "smallest">("latest");

  useEffect(() => {
    const p = searchParams.get("purpose");
    const c = searchParams.get("category");
    const ct = searchParams.get("city");
    const q = searchParams.get("q");
    if (p) setPurpose(p);
    if (c) setCategory(c);
    if (ct) setCity(ct);
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const list = properties.filter((p) => {
      if (purpose !== "All" && p.purpose !== purpose) return false;
      if (category !== "All" && p.category !== category) return false;
      if (city !== "All" && p.city !== city) return false;
      if (status !== "All" && p.status !== status) return false;

      if (!postedCompany && p.postedBy === "Company") return false;
      if (!postedIndividual && p.postedBy === "Individual") return false;

      if (minSize && (p.sizeSqft ?? 0) < Number(minSize)) return false;
      if (maxSize && (p.sizeSqft ?? Number.MAX_SAFE_INTEGER) > Number(maxSize)) return false;
      if (minBeds && (p.bedrooms ?? 0) < Number(minBeds)) return false;
      if (minPrice && (p.numericPrice ?? 0) < Number(minPrice)) return false;
      if (maxPrice && (p.numericPrice ?? Number.MAX_SAFE_INTEGER) > Number(maxPrice)) return false;

      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${p.id} ${p.title} ${p.location} ${p.developer} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "biggest") {
      return [...list].sort((a, b) => (b.sizeSqft ?? 0) - (a.sizeSqft ?? 0));
    }
    if (sortBy === "smallest") {
      return [...list].sort((a, b) => (a.sizeSqft ?? 999999) - (b.sizeSqft ?? 999999));
    }
    return list;
  }, [
    purpose,
    category,
    city,
    status,
    query,
    minSize,
    maxSize,
    minBeds,
    minPrice,
    maxPrice,
    postedCompany,
    postedIndividual,
    sortBy,
  ]);

  useMotion(scope, [purpose, category, status, sortBy]);

  const clearAll = () => {
    setPurpose("All");
    setCategory("All");
    setCity("All");
    setStatus("All");
    setQuery("");
    setMinSize("");
    setMaxSize("");
    setMinBeds("");
    setMinPrice("");
    setMaxPrice("");
    setPostedCompany(true);
    setPostedIndividual(true);
    setSortBy("latest");
  };

  return (
    <div ref={scope} className="pt-[76px] bg-[#f4f6f5] text-[#111814]">
      <section className="bg-[#0e1612] text-white pt-14 pb-14 border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#33a148] font-semibold mb-3">
              bdHousing Marketplace
            </p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04] tracking-[-0.03em] font-medium">
              Search Properties Across Bangladesh
            </h1>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-[#b6c2ba] tabular-nums">
            {filtered.length} Verified Properties Found
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Filter Sidebar matching bdHousing.com */}
          <aside className="lg:col-span-3 bg-white border border-[#e2e6e3] p-6 space-y-5 lg:sticky lg:top-[96px]">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] block">
                Search Keyword
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-[#556159] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search text..."
                  className="w-full h-[40px] pl-9 pr-3 border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] block">
                Listing Type
              </span>
              <div className="flex flex-wrap gap-3 text-sm">
                {(["All", "Sale", "Rent", "Roommates"] as const).map((p) => (
                  <label key={p} className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="purpose"
                      checked={purpose === p}
                      onChange={() => setPurpose(p)}
                      className="accent-[#33a148]"
                    />
                    <span>{p === "All" ? "All" : p}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="filter-category"
                className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] block"
              >
                Property Category
              </label>
              <select
                id="filter-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full h-[40px] px-3 border border-[#e2e6e3] text-sm bg-white focus:outline-none focus:border-[#33a148]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === "All" ? "All Categories" : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] block">
                Size (Sqft)
              </span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={minSize}
                  onChange={(e) => setMinSize(e.target.value)}
                  placeholder="Min"
                  className="w-full h-[38px] px-3 border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
                />
                <input
                  type="number"
                  value={maxSize}
                  onChange={(e) => setMaxSize(e.target.value)}
                  placeholder="Max"
                  className="w-full h-[38px] px-3 border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="filter-beds"
                className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] block"
              >
                Min No. of Bed
              </label>
              <input
                id="filter-beds"
                type="number"
                value={minBeds}
                onChange={(e) => setMinBeds(e.target.value)}
                placeholder="Number of Bed"
                className="w-full h-[38px] px-3 border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] block">
                Price (BDT)
              </span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  placeholder="Min"
                  className="w-full h-[38px] px-3 border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
                />
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  placeholder="Max"
                  className="w-full h-[38px] px-3 border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] block">
                Posted By
              </span>
              <div className="flex items-center gap-4 text-sm">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={postedCompany}
                    onChange={(e) => setPostedCompany(e.target.checked)}
                    className="accent-[#33a148]"
                  />
                  <span>Company</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={postedIndividual}
                    onChange={(e) => setPostedIndividual(e.target.checked)}
                    className="accent-[#33a148]"
                  />
                  <span>Individual</span>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="filter-status"
                className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] block"
              >
                Construction Status
              </label>
              <select
                id="filter-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-[40px] px-3 border border-[#e2e6e3] text-sm bg-white focus:outline-none focus:border-[#33a148]"
              >
                <option value="All">Any</option>
                <option value="Ready">Ready</option>
                <option value="Almost Ready">Almost Ready</option>
                <option value="Under Construction">Under Construction</option>
                <option value="Upcoming">Upcoming</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={clearAll}
                className="h-[40px] bg-[#faaa39] hover:bg-[#e59829] text-white text-xs uppercase tracking-[0.12em] font-semibold cursor-pointer transition-colors"
              >
                Clear
              </button>
              <TransitionLink
                to="/contact"
                className="h-[40px] bg-[#33a148] hover:bg-[#257e36] text-white text-xs uppercase tracking-[0.12em] font-semibold inline-flex items-center justify-center transition-colors"
              >
                Post Req.
              </TransitionLink>
            </div>
          </aside>

          {/* Right Results Column */}
          <div className="lg:col-span-9 space-y-6">
            <div className="bg-white border border-[#e2e6e3] px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.14em] text-[#556159] font-medium tabular-nums">
                Showing {filtered.length} Listings
              </span>
              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-listings"
                  className="text-xs uppercase tracking-[0.12em] text-[#556159]"
                >
                  Sort By:
                </label>
                <select
                  id="sort-listings"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "latest" | "biggest" | "smallest")}
                  className="h-[36px] px-3 border border-[#e2e6e3] text-xs font-semibold bg-white focus:outline-none focus:border-[#33a148]"
                >
                  <option value="latest">Latest Post First</option>
                  <option value="biggest">Biggest Size First</option>
                  <option value="smallest">Smallest Size First</option>
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white border border-[#e2e6e3] p-16 text-center space-y-4">
                <p className="text-lg font-medium">No properties matched your filters.</p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-6 py-2.5 rounded-[99px] bg-[#33a148] text-white text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((item) => (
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
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#0e1612]/90 text-white text-[10px] uppercase tracking-[0.14em] font-semibold">
                        {item.purpose} · {item.category}
                      </span>
                      <span className="absolute bottom-3 left-3 px-3 py-1 bg-[#33a148] text-white text-[11px] font-semibold">
                        {item.priceLabel}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h2 className="text-base font-medium leading-snug group-hover:text-[#33a148] transition-colors line-clamp-2">
                          {item.title}
                        </h2>
                        <p className="text-xs text-[#556159] flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#33a148] shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#e2e6e3] text-xs">
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.12em] text-[#556159]">
                            Size
                          </span>
                          <span className="font-semibold text-[#111814]">{item.sizeLabel}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.12em] text-[#556159]">
                            Beds
                          </span>
                          <span className="font-semibold text-[#111814] tabular-nums">
                            {item.bedrooms ?? "—"}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-[0.12em] text-[#556159]">
                            Baths
                          </span>
                          <span className="font-semibold text-[#111814] tabular-nums">
                            {item.baths ?? "—"}
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#e2e6e3] flex items-center justify-between text-xs text-[#556159]">
                        <span className="truncate pr-2">{item.developer}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#111814] group-hover:text-[#33a148] shrink-0">
                          Details <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </TransitionLink>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
