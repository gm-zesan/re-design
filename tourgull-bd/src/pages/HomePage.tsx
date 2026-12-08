import { useRef, useState } from "react";
import { ArrowUpRight, Check, Search } from "lucide-react";
import { tourgullBrand } from "../data/tourgull";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import { useTransitionNavigate } from "../motion/PageTransition";
import SafeImage from "../components/SafeImage";
import TransitionLink from "../components/TransitionLink";
import PackageCard from "../components/PackageCard";

export default function HomePage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const go = useTransitionNavigate();

  const [searchCat, setSearchCat] = useState("Tours");
  const [destination, setDestination] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useMotion(rootRef);

  const toursAndOffers = tourgullBrand.packages.slice(0, 4);
  const activities = tourgullBrand.packages.slice(4, 7);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCat) params.set("category", searchCat);
    if (destination.trim()) params.set("q", destination.trim());
    if (travelDate) params.set("date", travelDate);
    go(`/explore?${params.toString()}`);
  };

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      {/* 1. Monumental Full-Bleed Travel Hero + Sleek Single-Row Search Bar */}
      <section className="relative min-h-[calc(100svh-76px)] flex items-end overflow-hidden bg-ink text-surface border-b border-[var(--line)]">
        <SafeImage
          src="https://i.ibb.co.com/3YkBFMrn/tour-cart1.jpg"
          alt="Tourgull coastal island horizon"
          fallbackLabel="Tourgull"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0A291E]/95 via-[#0A291E]/45 to-[#0A291E]/35"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1500px] w-full px-6 lg:px-12 pb-12 lg:pb-16 pt-28">
          <p className="text-[12px] uppercase tracking-[0.16em] text-white/80 mb-4">
            {t("Tours · Flights · Hotels · Activities · Trip Plans", "ট্যুর · ফ্লাইট · হোটেল · অ্যাক্টিভিটি · ট্রিপ প্ল্যান")}
          </p>
          <h1
            data-hero-split
            className="font-display text-hero font-medium tracking-[-0.03em] max-w-5xl text-white"
          >
            {t(tourgullBrand.headline.en, tourgullBrand.headline.bn)}
          </h1>
          <p data-hero-reveal className="mt-5 text-lead text-white/85 max-w-2xl">
            {t(tourgullBrand.subheadline.en, tourgullBrand.subheadline.bn)}
          </p>

          {/* Sleek Single-Row Search Bar */}
          <form
            data-hero-reveal
            onSubmit={handleSearch}
            className="mt-10 bg-surface text-ink border border-white/20 p-3 lg:p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
          >
            <div className="md:col-span-4">
              <label htmlFor="hero-where" className="block text-[11px] uppercase tracking-[0.12em] text-mute mb-1">
                {t("Destination", "গন্তব্য")}
              </label>
              <input
                id="hero-where"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder={t("Phuket, London, Nepal, Chicago...", "ফুকেট, লন্ডন, নেপাল...")}
                className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-ink text-[15px]"
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="hero-cat" className="block text-[11px] uppercase tracking-[0.12em] text-mute mb-1">
                {t("Experience", "ধরন")}
              </label>
              <select
                id="hero-cat"
                value={searchCat}
                onChange={(e) => setSearchCat(e.target.value)}
                className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-ink text-[15px]"
              >
                {tourgullBrand.searchCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="hero-date" className="block text-[11px] uppercase tracking-[0.12em] text-mute mb-1">
                {t("Travel Date", "ভ্রমণের তারিখ")}
              </label>
              <input
                id="hero-date"
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-ink text-[15px]"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="btn w-full h-12 bg-accent text-white text-[14px] font-medium inline-flex items-center justify-center gap-2 hover:bg-accent/90"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>{t("Search", "খুঁজুন")}</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Kinetic Destination Ticker (Scroll-Velocity Scrubbed) */}
      <section className="overflow-hidden border-b border-[var(--line)] bg-ink text-surface py-5">
        <div
          data-velocity-track
          className="flex items-center gap-10 whitespace-nowrap font-display text-2xl lg:text-3xl font-light tracking-[-0.01em]"
        >
          {[
            "PHUKET · US$75",
            "NEPAL · HIMALAYAS",
            "LONDON · VIP EXPO",
            "BANGKOK & PHI PHI",
            "CHICAGO · -15%",
            "CENTRAL ASIA · 5 COUNTRIES",
            "MENA · 15 COUNTRIES",
            "PHUKET · US$75",
            "NEPAL · HIMALAYAS",
            "LONDON · VIP EXPO",
          ].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="text-accent" aria-hidden="true">/</span>
            </span>
          ))}
        </div>
      </section>

      {/* 3. Pinned Horizontal Destination Rail (Signature Motion) */}
      <section
        data-horizontal-rail
        className="bg-surface py-section border-b border-[var(--line)] overflow-hidden"
      >
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Worldwide Hot Destinations", "বিশ্বজুড়ে জনপ্রিয় গন্তব্য")}
            </p>
            <h2 data-split className="mt-2 font-display text-title font-light tracking-[-0.03em]">
              {t("Glide Across Regions", "আঞ্চলিক ও বৈশ্বিক গন্তব্য")}
            </h2>
          </div>
          <TransitionLink
            to="/destinations"
            className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink self-start"
          >
            <span>{t("All Regions", "সকল অঞ্চল")}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        <div
          data-rail-track
          className="px-6 lg:px-12 grid grid-cols-1 sm:grid-cols-2 md:flex md:w-max gap-6"
        >
          {tourgullBrand.hotDestinations.map((dest) => (
            <TransitionLink
              key={dest.name}
              to="/destinations"
              className="group relative md:w-[380px] lg:w-[440px] aspect-[4/3] shrink-0 overflow-hidden border border-[var(--line)] bg-ground flex items-end"
            >
              <SafeImage
                src={dest.image}
                alt={dest.name}
                fallbackLabel={dest.name}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0F4432]/90 via-[#0F4432]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 p-6 text-white w-full flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-white/80">
                    {dest.meta}
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-light">{dest.name}</h3>
                  <p className="text-[13px] text-white/80">{dest.count}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
              </div>
            </TransitionLink>
          ))}
        </div>
      </section>

      {/* 4. Curated Tours, Offers & VIP Activities (Left-to-Right Horizon Wipes) */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--line)]">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Curated Tours & Offers", "নির্বাচিত ট্যুর ও অফার")}
            </p>
            <h2 data-split className="mt-2 font-display text-title font-light tracking-[-0.03em]">
              {t("Recommended Journeys", "জনপ্রিয় ভ্রমণ প্যাকেজ")}
            </h2>
          </div>
          <TransitionLink
            to="/explore"
            className="btn h-11 px-6 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink self-start"
          >
            <span>{t("Explore All Deals", "সকল অফার দেখুন")}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
          {toursAndOffers.map((item) => (
            <PackageCard key={item.slug} item={item} aspect="landscape" />
          ))}
        </div>

        {/* Activities & Global Events */}
        <div className="mt-16 pt-12 border-t border-[var(--line)]">
          <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-2">
            {t("Best Deals & VIP Access", "বেস্ট ডিল ও ভিআইপি অ্যাক্সেস")}
          </p>
          <h3 data-split className="font-display text-4xl font-light tracking-[-0.02em] mb-10">
            {t("Activities & International Events", "অ্যাক্টিভিটি ও আন্তর্জাতিক ইভেন্ট")}
          </h3>
          <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {activities.map((act) => (
              <div key={act.slug} data-stagger-item>
                <PackageCard item={act} aspect="landscape" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Progressive Route-Line Trip Planner */}
      <section className="relative py-section overflow-hidden bg-ink text-surface border-b border-[var(--line)]">
        <SafeImage
          src={tourgullBrand.tripPlanBg}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
        />
        <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-white/75">
                {t("Trip Planner · 50+ Ready Itineraries", "ট্রিপ প্ল্যানার · ৫০+ রেডি প্ল্যান")}
              </p>
              <h2 data-split className="mt-2 font-display text-title font-light tracking-[-0.03em] text-white">
                {t("Customize Your Perfect Trip Plan", "আপনার নিজের ট্রিপ প্ল্যান সাজান")}
              </h2>
            </div>
            <TransitionLink
              to="/trip-plans"
              className="btn h-12 px-7 bg-accent text-white text-[15px] font-medium inline-flex items-center gap-2 hover:bg-accent/90 self-start"
            >
              <span>{t("Create Your Own Trip Plan", "ট্রিপ প্ল্যান তৈরি করুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>

          <div className="relative pt-8">
            <div
              data-route-line
              className="hidden md:block h-[2px] w-full bg-accent mb-8"
              aria-hidden="true"
            />
            <div data-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Select Destination", desc: "Choose from Asia, MENA, Europe, or US hubs." },
                { step: "02", title: "Flights & Rail", desc: "500+ airline partners & seamless transfers." },
                { step: "03", title: "Curated Stays", desc: "1,000+ vetted hotels, resorts & villas." },
                { step: "04", title: "Local Guides", desc: "5,000+ guides & dining plans ready to book." },
              ].map((item) => (
                <div key={item.step} data-stagger-item className="border-t border-white/20 pt-4 space-y-2">
                  <span className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display text-2xl font-light text-white">{item.title}</h3>
                  <p className="text-[15px] text-white/75">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Platform Scale Stats (Bare Editorial Ledger) */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-8">
          {t("Platform Scale", "প্ল্যাটফর্মের পরিসর")}
        </p>
        <div data-stagger className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--line)] border border-[var(--line)]">
          {tourgullBrand.universeStats.map((st) => (
            <div key={st.label} data-stagger-item className="bg-surface p-6 lg:p-8 space-y-2">
              <span className="block font-display text-4xl lg:text-5xl font-light text-ink tabular-nums">
                {st.value}
              </span>
              <span className="block text-[13px] uppercase tracking-[0.1em] text-mute">
                {t(st.label, st.labelBn)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Wall of Love, Partners & Journal */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Wall of Love & Partners", "যাত্রীদের মতামত ও অংশীদার")}
            </p>
            <h2 data-split className="font-display text-4xl font-light tracking-[-0.02em]">
              {t("Hear first-hand from our community.", "আমাদের ভ্রমণকারীদের অভিজ্ঞতা।")}
            </h2>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              {tourgullBrand.partners.map((logo, i) => (
                <img
                  key={logo}
                  src={logo}
                  alt={`Partner ${i + 1}`}
                  loading="lazy"
                  className="h-7 w-auto object-contain opacity-75"
                />
              ))}
            </div>
          </div>

          <div data-stagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {tourgullBrand.testimonials.map((rev, i) => (
              <div
                key={`${rev.platform}-${i}`}
                data-stagger-item
                className="bg-surface border border-[var(--line)] p-6 space-y-4"
              >
                <span className="text-[11px] uppercase tracking-[0.14em] text-accent font-medium">
                  {rev.platform} · ★★★★★
                </span>
                <p className="text-[16px] text-ink leading-relaxed">“{rev.quote}”</p>
                <p className="text-[13px] text-mute">
                  {rev.author} ({rev.handle})
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-12 border-t border-[var(--line)] grid grid-cols-1 md:grid-cols-2 gap-8">
          {tourgullBrand.blogs.map((post) => (
            <article key={post.title} className="grid grid-cols-1 sm:grid-cols-12 gap-5 border border-[var(--line)] bg-surface p-5">
              <div data-horizon-reveal className="sm:col-span-5 aspect-[4/3] overflow-hidden bg-ground">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 flex flex-col justify-between space-y-2">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-accent font-medium">
                    {post.category} · {post.date}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-normal text-ink">{post.title}</h3>
                  <p className="mt-1.5 text-[14px] text-mute">{post.excerpt}</p>
                </div>
                <span className="text-[12px] text-mute">By {post.author}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 8. Map View & Secret Deals Newsletter */}
      <section className="bg-surface py-section">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 space-y-12">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Map View", "ম্যাপ ভিউ")}
            </p>
            <h2 data-split className="mt-2 font-display text-4xl font-light tracking-[-0.02em] mb-6">
              {t("Explore All Travel Deals", "সকল ভ্রমণ অফার ম্যাপে দেখুন")}
            </h2>
            <div data-reveal className="w-full h-[380px] border border-[var(--line)] bg-ground overflow-hidden">
              <iframe
                src={tourgullBrand.mapEmbedUrl}
                title="Tourgull Travel Deals Map"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[var(--line)] bg-ground p-8 lg:p-12">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
                {t("Newsletter", "নিউজলেটার")}
              </p>
              <h3 className="font-display text-3xl lg:text-4xl font-light">
                {t(
                  "Sign Up to Reveal Secret Deals and See Price Drops",
                  "গোপন ডিল ও মূল্য ছাড়ের জন্য সাইন আপ করুন"
                )}
              </h3>
            </div>
            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="inline-flex items-center gap-2 text-ink font-medium">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>{t("Subscribed to Tourgull deals", "নিউজলেটারে যুক্ত হয়েছেন")}</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubscribed(true);
                  }}
                  className="flex flex-col sm:flex-row gap-3"
                >
                  <label htmlFor="nl-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="nl-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="flex-1 h-12 px-4 border border-[var(--line)] bg-surface text-[15px]"
                  />
                  <button
                    type="submit"
                    className="btn h-12 px-6 bg-ink text-surface text-[14px] font-medium shrink-0"
                  >
                    {t("Subscribe", "সাবস্ক্রাইব")}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
