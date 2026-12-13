import { type FormEvent, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { bdhousing } from "../data/bdhousing";
import { properties } from "../data/properties";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const FEATURED = properties.filter((p) => p.featured);

const CATEGORY_WALL = [
  {
    index: "01",
    title: "Apartment / Flats",
    count: "27,631+ Listings",
    filter: "/properties?category=Apartment/Flats",
    image:
      "https://www.bdhousing.com/api/list/listings/564X394/251622/e4bde0eb46b8f32ef4b4207f5344b4d4.jpg",
  },
  {
    index: "02",
    title: "Commercial Spaces",
    count: "5,007+ Listings",
    filter: "/properties?category=Commercial",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85",
  },
  {
    index: "03",
    title: "Land & Plots",
    count: "3,597+ Listings",
    filter: "/properties?category=Residential Plot",
    image:
      "https://www.bdhousing.com/api/list/listings/564X394/248578/7855e9028d94b74acd4fe040bc44b32e.jpeg",
  },
  {
    index: "04",
    title: "Rent & Residences",
    count: "Dhaka & Chittagong",
    filter: "/properties?purpose=Rent",
    image:
      "https://www.bdhousing.com/api/list/listings/564X394/250876/a53465215b07f5bf91b9142218bd9ec6.jpeg",
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);

  const [heroSlide, setHeroSlide] = useState(0);
  const [purpose, setPurpose] = useState<"Sale" | "Rent" | "Roommates">("Sale");
  const [city, setCity] = useState("Dhaka");
  const [category, setCategory] = useState("All");
  const [featuredOffset, setFeaturedOffset] = useState(0);

  useMotion(rootRef);

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % bdhousing.assets.banners.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const matchCount = properties.filter((p) => {
    if (p.purpose !== purpose) return false;
    if (city !== "All" && p.city !== city) return false;
    if (category !== "All" && p.category !== category) return false;
    return true;
  }).length;

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (purpose === "Roommates") {
      navigate("/roommates");
      return;
    }
    const params = new URLSearchParams();
    params.set("purpose", purpose);
    if (city !== "All") params.set("city", city);
    if (category !== "All") params.set("category", category);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#111814]">
      {/* 1. Full-Bleed Architectural Marketplace Hero */}
      <section className="relative h-[100svh] min-h-[620px] flex items-end bg-[#0e1612] text-white overflow-hidden">
        {bdhousing.assets.banners.map((b, idx) => (
          <img
            key={b.image}
            src={b.image}
            alt={b.title}
            fetchPriority={idx === 0 ? "high" : "auto"}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1800ms] ease-out ${
              heroSlide === idx ? "opacity-75 scale-100" : "opacity-0 scale-105 pointer-events-none"
            }`}
          />
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0e1612]/92 via-[#0e1612]/40 to-[#0e1612]/50"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 pb-12 lg:pb-16 space-y-8">
          <div className="max-w-4xl space-y-5">
            <p
              data-hero-reveal
              className="text-xs uppercase tracking-[0.2em] text-[#faaa39] font-semibold"
            >
              {bdhousing.assets.banners[heroSlide].subtitle}
            </p>
            <h1
              data-hero-split
              className="text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.02] tracking-[-0.03em] font-medium text-white"
            >
              {bdhousing.headline}
            </h1>
            <p
              data-hero-reveal
              className="max-w-2xl text-base md:text-lg text-white/85 leading-relaxed"
            >
              Search 27,631+ apartments, 5,007+ commercial spaces, and 3,597+ land plots across
              Dhaka, Chittagong, and all 20 major cities in Bangladesh.
            </p>

            {/* EquitiFy-style Split Dual-Pill CTA in Brand Green */}
            <div data-hero-reveal className="pt-2 flex items-center gap-1">
              <TransitionLink
                to="/properties"
                className="h-[46px] px-7 rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center transition-colors"
              >
                Explore Marketplace
              </TransitionLink>
              <TransitionLink
                to="/properties"
                aria-label="Explore Marketplace"
                className="w-[46px] h-[46px] rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white inline-flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
            </div>
          </div>

          {/* 3-Bar Progress Track */}
          <div className="grid grid-cols-3 gap-3 max-w-sm pt-2">
            {bdhousing.assets.banners.map((b, idx) => (
              <button
                key={b.title}
                type="button"
                onClick={() => setHeroSlide(idx)}
                aria-label={`Banner ${idx + 1}`}
                className="h-1 bg-white/25 overflow-hidden cursor-pointer"
              >
                {idx === heroSlide && (
                  <span
                    key={heroSlide}
                    style={{ animation: "bdhProgressBar 4500ms linear forwards" }}
                    className="block w-full h-full bg-[#33a148] origin-left"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Marketplace Concierge Search Bar */}
      <section className="bg-[#f4f6f5] border-b border-[#e2e6e3] py-10">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <p className="text-xs uppercase tracking-[0.18em] text-[#556159] font-medium">
              Live Property Search · 20 Cities
            </p>
            <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold tabular-nums">
              {matchCount} Featured Matches Ready
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="bg-white border border-[#111814]/15 divide-y lg:divide-y-0 lg:divide-x divide-[#e2e6e3] grid grid-cols-1 lg:grid-cols-12 shadow-[0_18px_45px_-26px_rgba(14,22,18,0.2)]"
          >
            <div className="lg:col-span-3 px-6 py-4 flex flex-col justify-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#556159]">
                01 · Purpose
              </span>
              <div className="inline-flex bg-[#f4f6f5] p-1 border border-[#e2e6e3]">
                {(["Sale", "Rent", "Roommates"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPurpose(tab)}
                    className={`flex-1 py-2 px-3 text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer ${
                      purpose === tab
                        ? "bg-[#33a148] text-white"
                        : "text-[#556159] hover:text-[#111814]"
                    }`}
                  >
                    {tab === "Sale" ? "Buy" : tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 px-6 py-4 flex flex-col justify-center gap-1 relative">
              <label
                htmlFor="bdh-city"
                className="text-[10px] uppercase tracking-[0.18em] text-[#556159]"
              >
                02 · City
              </label>
              <div className="relative flex items-center">
                <select
                  id="bdh-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full appearance-none bg-transparent pr-7 py-1 text-lg font-medium focus:outline-none cursor-pointer"
                >
                  <option value="All">All Bangladesh</option>
                  {bdhousing.cities.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#33a148] pointer-events-none absolute right-0" />
              </div>
            </div>

            <div className="lg:col-span-3 px-6 py-4 flex flex-col justify-center gap-1 relative">
              <label
                htmlFor="bdh-type"
                className="text-[10px] uppercase tracking-[0.18em] text-[#556159]"
              >
                03 · Property Type
              </label>
              <div className="relative flex items-center">
                <select
                  id="bdh-type"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none bg-transparent pr-7 py-1 text-lg font-medium focus:outline-none cursor-pointer"
                >
                  <option value="All">All Types</option>
                  <option value="Apartment/Flats">Apartment / Flats</option>
                  <option value="Independent House">Independent House</option>
                  <option value="Office Space">Office Space</option>
                  <option value="Sublet/Room">Sublet / Room</option>
                  <option value="Residential Plot">Residential Plot</option>
                  <option value="Commercial">Commercial Space</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#33a148] pointer-events-none absolute right-0" />
              </div>
            </div>

            <div className="lg:col-span-3 flex">
              <button
                type="submit"
                className="w-full min-h-[74px] px-6 bg-[#0e1612] text-white text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#33a148] transition-colors inline-flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>View {matchCount} Matches</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 3. Platform KPI Strip (1.5L+ / 2L+ / 150+ / 4,000+) */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#e2e6e3]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 items-end">
            <div className="lg:col-span-7">
              <h2
                data-split
                className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.03em] font-medium"
              >
                17+ Years Connecting Property Seekers Across Bangladesh.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p data-reveal className="text-base text-[#556159] leading-relaxed">
                {bdhousing.intro}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#e2e6e3] divide-y lg:divide-y-0 lg:divide-x divide-[#e2e6e3]">
            {bdhousing.stats.map((st) => (
              <div key={st.label} data-reveal className="p-8 lg:p-10 space-y-2">
                <p className="text-4xl lg:text-6xl tracking-[-0.04em] font-medium text-[#33a148] tabular-nums">
                  {st.value}
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#556159]">{st.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Properties Carousel (Verified Real Listings) */}
      <section className="py-20 lg:py-28 bg-[#f4f6f5] border-b border-[#e2e6e3]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold border-l-2 border-[#33a148] pl-3 inline-block">
                Verified Marketplace Listings
              </span>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.03em] font-medium">
                Featured Properties
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setFeaturedOffset((o) => (o - 1 + FEATURED.length) % FEATURED.length)
                }
                aria-label="Previous featured properties"
                className="w-11 h-11 rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setFeaturedOffset((o) => (o + 1) % FEATURED.length)}
                aria-label="Next featured properties"
                className="w-11 h-11 rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <TransitionLink
                to="/properties"
                className="ml-2 text-xs uppercase tracking-[0.16em] font-semibold border-b border-[#111814] pb-1 hover:text-[#33a148] hover:border-[#33a148]"
              >
                See All Featured
              </TransitionLink>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((idx) => {
              const item = FEATURED[(featuredOffset + idx) % FEATURED.length];
              return (
                <TransitionLink
                  key={`${item.id}-${idx}`}
                  to={`/properties/${item.id}`}
                  className="group bg-white border border-[#e2e6e3] overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0e1612]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 bg-[#0e1612]/90 text-white text-[10px] uppercase tracking-[0.16em] font-semibold">
                      {item.purpose} · {item.category}
                    </span>
                    <span className="absolute bottom-3 right-3 px-3 py-1 bg-[#33a148] text-white text-xs font-semibold">
                      {item.priceLabel}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#556159]">
                        {item.location} · {item.developer}
                      </p>
                      <h3 className="text-xl font-medium tracking-[-0.02em] mt-1 group-hover:text-[#33a148] transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-[#e2e6e3] flex items-center justify-between text-xs text-[#556159] tabular-nums">
                      <span>{item.sizeLabel}</span>
                      {item.bedrooms !== undefined && (
                        <span>
                          {item.bedrooms} Beds · {item.baths} Baths
                        </span>
                      )}
                    </div>
                  </div>
                </TransitionLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 4-Column Edge-to-Edge Category Wall (PL Group style) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#e2e6e3]">
        {CATEGORY_WALL.map((cat) => (
          <TransitionLink
            key={cat.index}
            to={cat.filter}
            className="group relative h-[400px] lg:h-[480px] overflow-hidden bg-[#0e1612] block border-r border-white/10 last:border-r-0"
          >
            <img
              src={cat.image}
              alt={cat.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e1612]/90 via-[#0e1612]/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#faaa39] font-semibold">
                {cat.count}
              </span>
              <h3 className="text-2xl font-medium tracking-[-0.02em]">{cat.title}</h3>
            </div>
          </TransitionLink>
        ))}
      </section>

      {/* 6. Premium Developers Showcase (12 Real Developer Logos) */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#e2e6e3]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#33a148] font-semibold mb-2">
                150+ Trusted Partners
              </p>
              <h2 className="text-3xl lg:text-4xl font-medium tracking-[-0.03em]">
                Premium Developers
              </h2>
            </div>
            <TransitionLink
              to="/developers"
              className="text-xs uppercase tracking-[0.16em] font-semibold border-b border-[#111814] pb-1 hover:text-[#33a148] hover:border-[#33a148] self-start sm:self-auto"
            >
              View All Developers
            </TransitionLink>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 border-t border-l border-[#e2e6e3]">
            {bdhousing.developers.map((dev) => (
              <TransitionLink
                key={dev.name}
                to="/developers"
                className="p-6 border-r border-b border-[#e2e6e3] flex flex-col items-center justify-center gap-3 text-center hover:bg-[#f4f6f5] transition-colors"
              >
                <img
                  src={dev.logo}
                  alt={dev.name}
                  loading="lazy"
                  className="h-14 w-auto object-contain"
                />
                <span className="text-[11px] font-medium text-[#556159] leading-tight">
                  {dev.name}
                </span>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Browse Properties by Localities */}
      <section className="py-20 lg:py-24 bg-[#f4f6f5] border-b border-[#e2e6e3]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#33a148] font-semibold">
              Nationwide Coverage
            </p>
            <h2 className="text-3xl lg:text-4xl font-medium tracking-[-0.03em]">
              Browse Properties by Localities
            </h2>
            <p className="text-sm text-[#556159] leading-relaxed">
              Verified apartments, commercial offices, and ready residential plots across prime
              Dhaka neighborhoods and 20 cities.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white p-7 border border-[#e2e6e3] space-y-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                Popular Apartment Corridors
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-sm">
                {bdhousing.popularAreas.apartments.slice(0, 10).map((loc) => (
                  <TransitionLink
                    key={loc.name}
                    to="/properties?category=Apartment/Flats"
                    className="flex items-center justify-between py-1.5 border-b border-[#e2e6e3] hover:text-[#33a148]"
                  >
                    <span>{loc.name}</span>
                    <span className="text-xs text-[#556159] tabular-nums">({loc.count})</span>
                  </TransitionLink>
                ))}
              </div>
            </div>

            <div className="bg-white p-7 border border-[#e2e6e3] space-y-4">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                Top Land &amp; City Hubs
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-sm">
                {bdhousing.popularAreas.land.map((loc) => (
                  <TransitionLink
                    key={loc.name}
                    to="/properties?category=Residential Plot"
                    className="flex items-center justify-between py-1.5 border-b border-[#e2e6e3] hover:text-[#33a148]"
                  >
                    <span>{loc.name}</span>
                    <span className="text-xs text-[#556159] tabular-nums">({loc.count})</span>
                  </TransitionLink>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Ecosystem Highlights: Roommates, Jobs & Bilingual News */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#e2e6e3]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#e2e6e3]">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#33a148] font-semibold">
                Complete Portal Ecosystem
              </p>
              <h2 className="text-3xl lg:text-4xl font-medium tracking-[-0.03em] mt-2">
                Beyond Listings — Living, Careers &amp; Market Intelligence
              </h2>
            </div>
            <TransitionLink
              to="/blog"
              className="text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] hover:text-[#33a148] inline-flex items-center gap-1.5"
            >
              <span>Read Real Estate News</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {/* Roommates & Paying Guest */}
            <div className="bg-[#f4f6f5] border border-[#e2e6e3] p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                  Shared Living
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.02em]">
                  Roommates, Paying Guest &amp; Sublet
                </h3>
                <p className="text-sm text-[#556159] leading-relaxed">
                  Verified Independent Mess, Paying Guest (Male &amp; Female), and Sublet/Room
                  accommodations across Mirpur, Gulshan, Mohammadpur, Farmgate, and Ramna.
                </p>
              </div>
              <TransitionLink
                to="/roommates"
                className="inline-flex items-center justify-between pt-4 border-t border-[#e2e6e3] text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] hover:text-[#33a148]"
              >
                <span>Browse Roommates &amp; Sublets</span>
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
            </div>

            {/* Real Estate Jobs */}
            <div className="bg-[#f4f6f5] border border-[#e2e6e3] p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                  Career Portal
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.02em]">
                  {bdhousing.jobs.heading}
                </h3>
                <p className="text-sm text-[#556159] leading-relaxed">
                  {bdhousing.jobs.subtext}
                </p>
              </div>
              <TransitionLink
                to="/jobs"
                className="inline-flex items-center justify-between pt-4 border-t border-[#e2e6e3] text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] hover:text-[#33a148]"
              >
                <span>Explore 14 Job Categories</span>
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
            </div>

            {/* Bilingual Real Estate News */}
            <div className="bg-[#0e1612] text-white p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.16em] text-[#faaa39] font-semibold">
                  English &amp; বাংলা Editorial
                </span>
                <h3 className="text-2xl font-medium tracking-[-0.02em]">
                  {bdhousing.blogsEn[0].title}
                </h3>
                <p className="text-sm text-[#b6c2ba] leading-relaxed">
                  {bdhousing.blogsEn[0].excerpt} Plus Bangla guides on জমি জমার পরিমাপ and বাড়ীওয়ালা ও ভাড়াটিয়ার অধিকার.
                </p>
              </div>
              <TransitionLink
                to="/blog"
                className="inline-flex items-center justify-between pt-4 border-t border-white/15 text-xs uppercase tracking-[0.14em] font-semibold text-[#faaa39] hover:text-white"
              >
                <span>Read English &amp; Bangla News</span>
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Pre-Footer Requirement Matching CTA Band */}
      <section className="py-24 lg:py-32 bg-[#0e1612] text-white text-center">
        <div className="max-w-3xl mx-auto px-6 space-y-7">
          <p className="text-xs uppercase tracking-[0.2em] text-[#faaa39] font-semibold">
            Requirement Matching Desk
          </p>
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.06] tracking-[-0.03em] font-medium">
            Get Matching Properties at Your Inbox.
          </h2>
          <p className="text-base text-[#b6c2ba]">
            Share your preferred neighborhood, budget, and size—or post your property ad for free.
          </p>
          <div className="flex items-center justify-center gap-1">
            <TransitionLink
              to="/contact"
              className="h-[46px] px-7 rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center transition-colors"
            >
              Let Us Know Your Requirement
            </TransitionLink>
            <TransitionLink
              to="/contact"
              aria-label="Post Requirement"
              className="w-[46px] h-[46px] rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white inline-flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
