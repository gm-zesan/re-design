import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { useMotion } from "../motion/useMotion";
import PropertyCard from "../components/PropertyCard";
import { PROPERTIES } from "../data/properties";

interface Props {
  mode?: "all" | "new-projects";
}

export default function PropertiesPage({ mode = "all" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );
  const [purpose, setPurpose] = useState(searchParams.get("purpose") || "All");
  const [beds, setBeds] = useState("All");
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [sort, setSort] = useState<"newest" | "largest" | "smallest">("newest");

  const filtered = useMemo(() => {
    const parseSqft = (s: string) => Number(s.replace(/,/g, "")) || 0;
    let list = [...PROPERTIES];

    if (mode === "new-projects") {
      // Most recent listings (IDs >= 180 or Ready/On Going new inventory)
      list = list.slice().sort((a, b) => b.id - a.id);
    }

    if (category !== "All") {
      list = list.filter((p) => p.category === category);
    }
    if (purpose !== "All") {
      list = list.filter((p) => p.purpose === purpose);
    }
    if (beds !== "All") {
      const minBeds = Number(beds);
      list = list.filter((p) => p.beds !== null && p.beds >= minBeds);
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.ref_no.toLowerCase().includes(q)
      );
    }

    if (sort === "newest") {
      list.sort((a, b) => b.id - a.id);
    } else if (sort === "largest") {
      list.sort((a, b) => parseSqft(b.sqft) - parseSqft(a.sqft));
    } else if (sort === "smallest") {
      list.sort((a, b) => parseSqft(a.sqft) - parseSqft(b.sqft));
    }

    return list;
  }, [category, purpose, beds, query, sort, mode]);

  useMotion(rootRef, [mode]);

  const clearFilters = () => {
    setCategory("All");
    setPurpose("All");
    setBeds("All");
    setQuery("");
    setSort("newest");
    setSearchParams({});
  };

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          {mode === "new-projects" ? "Latest Additions" : "Active Inventory"}
        </p>
        <div className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-ink/15 pb-8">
          <h1 data-split className="font-display text-title font-light">
            {mode === "new-projects"
              ? "New Properties & Projects"
              : "All Properties"}
          </h1>
          <p className="text-[15px] text-mute tabular-nums">
            Showing {filtered.length} of {PROPERTIES.length} verified listings
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-4 border-b border-ink/15 pb-8">
          <div className="md:col-span-4 relative">
            <label htmlFor="prop-search" className="sr-only">
              Search by location, title, or reference
            </label>
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-mute"
              aria-hidden="true"
            />
            <input
              id="prop-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Gulshan, Uttara, Dhanmondi, ID..."
              className="h-12 w-full border border-ink/25 bg-transparent pl-10 pr-4 text-[15px]"
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="prop-cat" className="sr-only">
              Category
            </label>
            <select
              id="prop-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-12 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
            >
              <option value="All">All Categories</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Land">Land &amp; Plots</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="prop-purpose" className="sr-only">
              Purpose
            </label>
            <select
              id="prop-purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="h-12 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
            >
              <option value="All">All Purposes</option>
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
              <option value="For Buy">For Buy / Exchange</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="prop-beds" className="sr-only">
              Minimum Bedrooms
            </label>
            <select
              id="prop-beds"
              value={beds}
              onChange={(e) => setBeds(e.target.value)}
              className="h-12 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
            >
              <option value="All">Any Beds</option>
              <option value="2">2+ Beds</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
              <option value="5">5+ Beds</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="prop-sort" className="sr-only">
              Sort By
            </label>
            <select
              id="prop-sort"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as "newest" | "largest" | "smallest")
              }
              className="h-12 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
            >
              <option value="newest">Newest First</option>
              <option value="largest">Largest (sq ft)</option>
              <option value="smallest">Smallest (sq ft)</option>
            </select>
          </div>
        </div>

        {(category !== "All" ||
          purpose !== "All" ||
          beds !== "All" ||
          query.trim() !== "") && (
          <div className="mt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.12em] text-mute hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          </div>
        )}

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="py-20 text-center border-b border-ink/15">
            <p className="font-display text-3xl font-light">
              No properties match those filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="btn mt-6 h-11 border border-ink px-6 text-[14px] font-medium hover:bg-ink hover:text-ground"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filtered.map((prop) => (
              <PropertyCard key={prop.id} property={prop} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
