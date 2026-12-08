import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";
import PropertyCard from "../components/PropertyCard";
import { PROPERTIES } from "../data/properties";
import { BLOG_POSTS } from "../data/blogs";
import { AREAS, COMPANY, TESTIMONIALS } from "../data/company";

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  useMotion(rootRef);

  const [purpose, setPurpose] = useState("All");
  const [category, setCategory] = useState("All");
  const [area, setArea] = useState("");
  const [heroImgErr, setHeroImgErr] = useState(false);
  const [growImgErr, setGrowImgErr] = useState(false);
  const [locIndex, setLocIndex] = useState(0);
  const carouselTrackRef = useRef<HTMLDivElement>(null);

  const visibleCount = 4;
  const maxLocIndex = Math.max(0, AREAS.length - visibleCount);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setLocIndex((prev) => (prev >= maxLocIndex ? 0 : prev + 1));
    }, 3500);
    return () => window.clearInterval(timer);
  }, [maxLocIndex]);

  useEffect(() => {
    const track = carouselTrackRef.current;
    if (!track) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stepPercent = -(locIndex * (100 / AREAS.length));
    gsap.to(track, {
      xPercent: stepPercent,
      duration: reduce ? 0 : 0.75,
      ease: "expo.out",
    });
  }, [locIndex]);

  const residential = PROPERTIES.filter((p) => p.category === "Residential").slice(
    0,
    4
  );
  const commercialAndLand = PROPERTIES.filter(
    (p) => p.category === "Commercial" || p.category === "Land"
  ).slice(0, 4);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (purpose !== "All") params.set("purpose", purpose);
    if (category !== "All") params.set("category", category);
    if (area.trim()) params.set("q", area.trim());
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <main ref={rootRef}>
      {/* 1. Full-bleed Hero */}
      <section className="relative overflow-hidden min-h-[92svh] flex flex-col justify-end bg-ink text-ground pt-28 pb-12 md:pb-16">
        {!heroImgErr && (
          <img
            data-hero-parallax
            src={COMPANY.heroBannerUrl}
            alt="Ratul Properties Limited - Dhaka residential and commercial architecture"
            fetchPriority="high"
            onError={() => setHeroImgErr(true)}
            className="absolute inset-0 h-full w-full object-cover opacity-55 will-change-transform"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30"
        />
        {heroImgErr && (
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 720"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.09]"
            preserveAspectRatio="xMidYMid slice"
          >
            <g stroke="#F6F5F1" strokeWidth="1" fill="none">
              <line x1="120" y1="0" x2="120" y2="720" />
              <line x1="480" y1="0" x2="480" y2="720" />
              <line x1="960" y1="0" x2="960" y2="720" />
              <line x1="1320" y1="0" x2="1320" y2="720" />
              <line x1="0" y1="180" x2="1440" y2="180" />
              <line x1="0" y1="420" x2="1440" y2="420" />
              <rect x="640" y="90" width="520" height="540" />
              <rect x="690" y="140" width="420" height="440" />
              <line x1="640" y1="360" x2="1160" y2="360" />
              <line x1="900" y1="90" x2="900" y2="630" />
            </g>
          </svg>
        )}

        <div className="relative z-10 mx-auto w-full max-w-[1500px] px-6 md:px-12">
          <p
            data-hero-reveal
            className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-ground/80 mb-4"
          >
            <span>Rupayan Group Sister Concern · Est. 2006</span>
          </p>
          <h1
            data-hero-split
            className="font-display text-hero font-light max-w-[14ch] text-ground"
          >
            Dhaka’s Trusted Property Exchange
          </h1>
          <p
            data-hero-reveal
            className="mt-6 max-w-xl text-lead text-ground/85 font-normal"
          >
            {COMPANY.tagline} Legally vetted residential apartments, commercial
            towers, and land across Bangladesh.
          </p>

          {/* Search Strip */}
          <form
            onSubmit={handleSearch}
            data-hero-reveal
            className="mt-10 grid grid-cols-1 md:grid-cols-12 border border-ground/25 bg-ink/95"
          >
            <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-ground/20 px-4 py-3">
              <label
                htmlFor="hero-purpose"
                className="block text-[11px] uppercase tracking-[0.12em] text-ground/60"
              >
                Purpose
              </label>
              <select
                id="hero-purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="mt-1 w-full bg-transparent text-[15px] text-ground focus:outline-none"
              >
                <option value="All" className="text-ink">
                  Buy, Rent &amp; Exchange
                </option>
                <option value="For Sale" className="text-ink">
                  For Sale / Buy
                </option>
                <option value="For Rent" className="text-ink">
                  For Rent
                </option>
                <option value="For Buy" className="text-ink">
                  Exchange / Wanted
                </option>
              </select>
            </div>
            <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-ground/20 px-4 py-3">
              <label
                htmlFor="hero-cat"
                className="block text-[11px] uppercase tracking-[0.12em] text-ground/60"
              >
                Category
              </label>
              <select
                id="hero-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full bg-transparent text-[15px] text-ground focus:outline-none"
              >
                <option value="All" className="text-ink">
                  All Property Types
                </option>
                <option value="Residential" className="text-ink">
                  Residential Apartments &amp; Duplex
                </option>
                <option value="Commercial" className="text-ink">
                  Commercial Towers &amp; Offices
                </option>
                <option value="Land" className="text-ink">
                  Land &amp; Plots
                </option>
              </select>
            </div>
            <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-ground/20 px-4 py-3">
              <label
                htmlFor="hero-area"
                className="block text-[11px] uppercase tracking-[0.12em] text-ground/60"
              >
                Location or Keyword
              </label>
              <input
                id="hero-area"
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Gulshan, Dhanmondi, Uttara, Bashundhara..."
                className="mt-1 w-full bg-transparent text-[15px] text-ground placeholder:text-ground/50 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="btn md:col-span-2 flex h-14 md:h-auto items-center justify-center gap-2 bg-accent text-ground text-[14px] font-medium hover:bg-ink transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Find Property</span>
            </button>
          </form>
        </div>
      </section>

      {/* 2. Signature A: Split-Title + Centered Architectural Aperture -> Full-Bleed */}
      <section data-grow className="pt-16 md:pt-24 overflow-x-clip">
        <div className="mx-auto max-w-[1500px] px-6 md:px-12 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <p data-reveal className="text-[12px] uppercase tracking-[0.14em] text-mute">
            Legally Vetted Inventory
          </p>
          <p data-reveal className="text-[15px] text-mute max-w-md">
            Buy, sell, rent, or exchange verified properties with complete
            documentation and legislative support.
          </p>
        </div>

        <div className="relative flex items-center justify-center">
          {/* Split Display Words flanking the aperture on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:flex absolute inset-x-0 z-10 items-center justify-between px-8 lg:px-16"
          >
            <span
              data-grow-left
              className="font-display text-6xl lg:text-8xl font-light tracking-[-0.04em] text-ink select-none"
            >
              LEGALLY
            </span>
            <span
              data-grow-right
              className="font-display text-6xl lg:text-8xl font-light tracking-[-0.04em] text-ink select-none"
            >
              VETTED
            </span>
          </div>

          <div className="frame relative h-[64svh] md:h-[84svh] w-full bg-ink text-ground flex items-center justify-center">
            {!growImgErr && PROPERTIES[0]?.images[0] ? (
              <>
                <img
                  src={PROPERTIES[0].images[0]}
                  alt={PROPERTIES[0].title}
                  onError={() => setGrowImgErr(true)}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent"
                />
                <div
                  data-grow-caption
                  className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1500px] flex-col sm:flex-row sm:items-end justify-between gap-4 px-6 md:px-12 pb-8 md:pb-12 text-ground"
                >
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.14em] text-ground/75">
                      Featured Residence · {PROPERTIES[0].location} ·{" "}
                      {PROPERTIES[0].sqft} sq ft
                    </p>
                    <p className="mt-1 font-display text-3xl md:text-4xl font-light">
                      {PROPERTIES[0].title}
                    </p>
                  </div>
                  <TransitionLink
                    to={`/properties/${PROPERTIES[0].id}`}
                    className="btn inline-flex h-11 shrink-0 items-center gap-2 border border-ground/45 bg-ink/90 px-5 text-[14px] font-medium text-ground hover:bg-ground hover:text-ink"
                  >
                    <span>Inspect Decision Sheet</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </TransitionLink>
                </div>
              </>
            ) : (
              <div className="media-inner relative flex h-full w-full items-center justify-center px-6">
                <div className="relative z-10 text-center max-w-3xl">
                  <p className="text-[12px] uppercase tracking-[0.14em] text-ground/70">
                    {PROPERTIES[0]?.location || "Dhaka"} -{" "}
                    {PROPERTIES[0]?.type || "Residence"} -{" "}
                    {PROPERTIES[0]?.sqft ? `${PROPERTIES[0].sqft} sq ft` : "Ready"}
                  </p>
                  <p className="mt-4 font-display text-4xl md:text-6xl font-light text-ground">
                    {PROPERTIES[0]?.title || "Legally Vetted Real Estate Inventory"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Developer Thesis Statement */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-3">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              Since 2006
            </p>
          </div>
          <div className="lg:col-span-9">
            <h2
              data-highlight
              className="font-display text-statement font-light text-ink"
            >
              A one-stop property marketplace in Bangladesh - simplifying buy,
              sell, rent, and exchange transactions through legally vetted
              inventories and Rupayan Group heritage.
            </h2>
            <div className="mt-10 flex flex-wrap gap-4">
              <TransitionLink
                to="/about"
                className="btn inline-flex h-12 items-center gap-2 border border-ink bg-ink px-6 text-[14px] font-medium text-ground hover:bg-transparent hover:text-ink"
              >
                <span>Our Story &amp; Services</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </TransitionLink>
              <TransitionLink
                to="/list-property"
                className="btn inline-flex h-12 items-center gap-2 border border-ink px-6 text-[14px] font-medium text-ink hover:bg-ink hover:text-ground"
              >
                <span>List Your Property</span>
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Residential Properties */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12 py-section">
        <div data-line className="h-px w-full bg-ink/15 mb-12" />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-mute">
              <span className="inline-block h-[2px] w-4 bg-accent" aria-hidden="true" />
              <span>01 · Residential Collection</span>
            </p>
            <h2
              data-split
              className="mt-2 font-display text-statement font-light"
            >
              Handpicked Homes Across Dhaka
            </h2>
          </div>
          <TransitionLink
            to="/properties?category=Residential"
            className="link-underline text-[14px] font-medium shrink-0"
          >
            All 53 Residential Listings →
          </TransitionLink>
        </div>

        <div data-stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {residential.map((prop, i) => (
            <div
              key={prop.id}
              data-stagger-item
              data-col-parallax={i % 2 === 1 ? "" : undefined}
              className={i % 2 === 1 ? "md:mt-12" : ""}
            >
              <PropertyCard property={prop} aspect="landscape" />
            </div>
          ))}
        </div>
      </section>

      {/* 5. Commercial & Land */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12 py-section">
        <div data-line className="h-px w-full bg-ink/15 mb-12" />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-mute">
              <span className="inline-block h-[2px] w-4 bg-accent" aria-hidden="true" />
              <span>02 · Commercial &amp; Land</span>
            </p>
            <h2
              data-split
              className="mt-2 font-display text-statement font-light"
            >
              Corporate Towers, Offices &amp; Plots
            </h2>
          </div>
          <TransitionLink
            to="/properties?category=Commercial"
            className="link-underline text-[14px] font-medium shrink-0"
          >
            Explore Commercial &amp; Land →
          </TransitionLink>
        </div>

        <div data-stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {commercialAndLand.map((prop) => (
            <div key={prop.id} data-stagger-item>
              <PropertyCard property={prop} aspect="landscape" />
            </div>
          ))}
        </div>
      </section>

      {/* 6. Bare Giant Numbers Proof */}
      <section className="border-y border-ink/15 bg-surface py-section">
        <div className="mx-auto max-w-[1500px] px-6 md:px-12">
          <div data-flip-group className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div data-flip-item className="border-l border-ink/15 pl-6">
              <p className="font-display text-5xl md:text-7xl font-light tabular-nums">
                <span data-count="2006">2006</span>
              </p>
              <p className="mt-2 text-[13px] uppercase tracking-[0.12em] text-mute">
                Year Established
              </p>
            </div>
            <div data-flip-item className="border-l border-ink/15 pl-6">
              <p className="font-display text-5xl md:text-7xl font-light tabular-nums">
                <span data-count="67">67</span>
              </p>
              <p className="mt-2 text-[13px] uppercase tracking-[0.12em] text-mute">
                Verified Active Listings
              </p>
            </div>
            <div data-flip-item className="border-l border-ink/15 pl-6">
              <p className="font-display text-5xl md:text-7xl font-light tabular-nums">
                <span data-count="16">16</span>
              </p>
              <p className="mt-2 text-[13px] uppercase tracking-[0.12em] text-mute">
                Dhaka &amp; Chattogram Areas
              </p>
            </div>
            <div data-flip-item className="border-l border-ink/15 pl-6">
              <p className="font-display text-5xl md:text-7xl font-light tabular-nums">
                <span data-count="4">4</span>
              </p>
              <p className="mt-2 text-[13px] uppercase tracking-[0.12em] text-mute">
                Partner Home-Loan Banks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Active Locations Interactive Carousel */}
      <section className="py-section border-b border-ink/15 overflow-hidden">
        <div className="mx-auto max-w-[1500px] px-6 md:px-12 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p data-reveal className="text-[12px] uppercase tracking-[0.14em] text-mute">
              Active Locations
            </p>
            <h2 data-split className="mt-2 font-display text-statement font-light">
              Prime Neighborhoods
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() =>
                setLocIndex((prev) => (prev <= 0 ? maxLocIndex : prev - 1))
              }
              aria-label="Previous locations"
              className="btn flex h-11 w-11 items-center justify-center border border-ink/30 text-ink hover:bg-ink hover:text-ground"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                setLocIndex((prev) => (prev >= maxLocIndex ? 0 : prev + 1))
              }
              aria-label="Next locations"
              className="btn flex h-11 w-11 items-center justify-center border border-ink/30 text-ink hover:bg-ink hover:text-ground"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <TransitionLink
              to="/areas"
              className="ml-3 link-underline text-[14px] font-medium"
            >
              Area Guides →
            </TransitionLink>
          </div>
        </div>

        <div data-carousel-reveal className="mx-auto max-w-[1500px] px-6 md:px-12 overflow-hidden">
          <div
            ref={carouselTrackRef}
            className="flex will-change-transform"
            style={{ width: `${(AREAS.length / visibleCount) * 100}%` }}
          >
            {AREAS.map((a, idx) => (
              <div
                key={a.name}
                style={{ width: `${100 / AREAS.length}%` }}
                className="pr-5 shrink-0"
              >
                <TransitionLink
                  to={`/properties?q=${encodeURIComponent(a.name)}`}
                  className="group flex h-full flex-col justify-between border border-ink/15 bg-surface p-6 md:p-8 hover:bg-ink hover:text-ground transition-colors duration-300"
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] opacity-65 tabular-nums">
                      {String(idx + 1).padStart(2, "0")} · {a.city}
                    </p>
                    <h3 className="mt-4 font-display text-3xl font-normal">
                      {a.name}
                    </h3>
                    <p className="mt-2 text-[14px] opacity-75">{a.label}</p>
                  </div>
                  <span className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.1em]">
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </TransitionLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Client Testimonials */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12 py-section">
        <div className="mb-12">
          <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
            Client Voices
          </p>
          <h2 data-split className="mt-2 font-display text-statement font-light">
            Experiences From Homeowners
          </h2>
        </div>

        <div data-quote-group className="grid grid-cols-1 md:grid-cols-3 border-t border-ink/15">
          {TESTIMONIALS.map((t, idx) => (
            <blockquote
              key={t.name}
              data-quote-item
              className={`py-8 md:py-10 ${
                idx < 2 ? "md:pr-8 md:border-r border-ink/15" : ""
              } ${idx > 0 ? "md:pl-8 border-t md:border-t-0 border-ink/15" : ""}`}
            >
              <p className="text-[16px] leading-[1.7] text-ink/90">
                “{t.quote}”
              </p>
              <footer className="mt-6">
                <p className="font-medium text-[15px]">{t.name}</p>
                <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                  {t.role}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 9. Blog & Real Estate Guides */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12 py-section">
        <div data-line className="h-px w-full bg-ink/15 mb-12" />
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-mute">
              <span className="inline-block h-[2px] w-4 bg-accent" aria-hidden="true" />
              <span>03 · Real Estate Blog</span>
            </p>
            <h2
              data-split
              className="mt-2 font-display text-statement font-light"
            >
              Guides, Mortgages &amp; Market Insights
            </h2>
          </div>
          <TransitionLink
            to="/blog"
            className="link-underline text-[14px] font-medium shrink-0"
          >
            All {BLOG_POSTS.length} Blog Articles →
          </TransitionLink>
        </div>

        <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.slice(0, 3).map((post, idx) => (
            <TransitionLink
              key={post.slug}
              to={`/blog/${post.slug}`}
              data-stagger-item
              data-col-parallax={idx === 1 ? "" : undefined}
              className="group block border-b border-ink/15 pb-6"
            >
              <div data-img-reveal className="media-frame aspect-[16/10] w-full bg-surface">
                {post.image && (
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <p className="mt-4 text-[12px] uppercase tracking-[0.12em] text-mute tabular-nums">
                {post.date}
              </p>
              <h3 className="mt-2 font-display text-2xl font-normal leading-[1.2] group-hover:opacity-75 transition-opacity">
                {post.title}
              </h3>
              <p className="mt-2 text-[14px] text-mute line-clamp-2">
                {post.paragraphs[0] || ""}
              </p>
            </TransitionLink>
          ))}
        </div>
      </section>

      {/* 10. Home Loan & Property Listing CTA */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12 pb-section overflow-x-clip">
        <div data-split-panels className="grid grid-cols-1 md:grid-cols-2 border border-ink/15">
          <div data-panel-left className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-ink/15">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              Financing
            </p>
            <h3 data-split className="mt-3 font-display text-3xl md:text-4xl font-light">
              Home Loan Calculator &amp; Partner Banks
            </h3>
            <p className="mt-3 text-[15px] text-mute max-w-md">
              Estimate your monthly EMI in BDT and connect directly with
              Standard Chartered, City Bank, BRAC Bank, and Mutual Trust Bank.
            </p>
            <TransitionLink
              to="/home-loan"
              className="btn mt-6 inline-flex h-11 items-center gap-2 border border-ink px-5 text-[14px] font-medium hover:bg-ink hover:text-ground"
            >
              <span>Calculate Home Loan</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
          </div>
          <div data-panel-right className="p-8 md:p-12 bg-surface">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              For Owners &amp; Representatives
            </p>
            <h3 data-split className="mt-3 font-display text-3xl md:text-4xl font-light">
              Sell or Exchange Your Property
            </h3>
            <p className="mt-3 text-[15px] text-mute max-w-md">
              Submit your residential apartment, commercial floor, or land plot
              for valuation, legal vetting, and buyer matching.
            </p>
            <TransitionLink
              to="/list-property"
              className="btn mt-6 inline-flex h-11 items-center gap-2 bg-ink px-5 text-[14px] font-medium text-ground hover:bg-ink/90"
            >
              <span>List Your Property</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
