import { type FormEvent, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, ChevronDown, MapPin, Phone, Search } from "lucide-react";
import { company } from "../data/company";
import { properties, type PropertyDistrict } from "../data/properties";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";
import HeroSlider, { type HeroSlideItem } from "../components/HeroSlider";

const FEATURED = properties.filter((p) => p.featured);

const HERO_SLIDES: HeroSlideItem[] = [
  {
    images: [
      company.assets.banners[0],
      properties[0].thumb,
      properties[1].thumb,
    ],
    layout: "left-dominant",
    labelEn: "Banani Commercial & Retail",
    labelBn: "বনানী বাণিজ্যিক ও রিটেইল",
    titleEn: "Your One Stop Property Solution.",
    titleBn: "আপনার সম্পূর্ণ প্রপার্টি সমাধান।",
    districtEn: "Kemal Ataturk Avenue · Banani",
    districtBn: "কামাল আতাতুর্ক এভিনিউ · বনানী",
  },
  {
    images: [
      company.assets.banners[1],
      properties[2].thumb,
      properties[5].thumb,
    ],
    layout: "right-dominant",
    labelEn: "Gulshan Corporate Towers",
    labelBn: "গুলশান কর্পোরেট টাওয়ার",
    titleEn: "Glass-Facade Offices & Flagship Floors.",
    titleBn: "গুলশানের আধুনিক কর্পোরেট অফিস ফ্লোর।",
    districtEn: "Gulshan 1 & Gulshan 2",
    districtBn: "গুলশান ১ ও গুলশান ২",
  },
  {
    images: [
      company.assets.banners[2],
      properties[18].thumb,
      properties[21].thumb,
    ],
    layout: "split-diptych",
    labelEn: "Baridhara Diplomatic Residences",
    labelBn: "বারিধারা কূটনৈতিক আবাসন",
    titleEn: "Private Apartments & Quiet Sanctuaries.",
    titleBn: "বারিধারা ও গুলশানের আবাসিক অ্যাপার্টমেন্ট।",
    districtEn: "Baridhara & Baridhara DOHS",
    districtBn: "বারিধারা ও বারিধারা ডিওএইচএস",
  },
  {
    images: [
      company.assets.banners[3],
      properties[32].thumb,
      properties[35].thumb,
    ],
    layout: "tri-panel",
    labelEn: "Prime Dhaka Corridors",
    labelBn: "ঢাকার প্রধান এলাকাসমূহ",
    titleEn: "Curated Spaces Across Four Hubs.",
    titleBn: "ঢাকার চারটি প্রধান এলাকায় ৩৭টি প্রপার্টি।",
    districtEn: "37 Verified Active Spaces",
    districtBn: "৩৭টি যাচাইকৃত সক্রিয় প্রপার্টি",
  },
];

export default function HomePage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const rootRef = useRef<HTMLDivElement>(null);

  const [purpose, setPurpose] = useState<"For Rent" | "For Sale">("For Rent");
  const [district, setDistrict] = useState<string>("All");
  const [category, setCategory] = useState<string>("All");
  const [activeDistrict, setActiveDistrict] = useState<PropertyDistrict>("Banani");
  const [activeReview, setActiveReview] = useState(0);

  useMotion(rootRef);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("status", purpose);
    if (district !== "All") params.set("district", district);
    if (category !== "All") params.set("category", category);
    navigate(`/properties?${params.toString()}`);
  };

  const districtSample = properties
    .filter((p) => p.district === activeDistrict)
    .slice(0, 3);

  const matchCount = properties.filter((p) => {
    if (p.status !== purpose) return false;
    if (district !== "All" && p.district !== district) return false;
    if (category !== "All" && p.category !== category) return false;
    return true;
  }).length;

  return (
    <main id="main-content" ref={rootRef} className="pt-[78px]">
      {/* 1. Custom GSAP 3D Slicebox Autoplay Hero Slider */}
      <HeroSlider slides={HERO_SLIDES} intervalMs={3500} />

      {/* 1B. Architectural Property Concierge Bar */}
      <section className="bg-[var(--bg-surface)] border-b border-[var(--border-light)] py-10 lg:py-12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--ink-muted)] font-medium">
              {t("Property Finder · Banani, Gulshan, Baridhara & Tejgaon", "প্রপার্টি অনুসন্ধান · বনানী, গুলশান, বারিধারা ও তেজগাঁও")}
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--accent-gold-deep)] font-semibold">
              {t(
                `${matchCount} ${matchCount === 1 ? "Space" : "Spaces"} Matching`,
                `${matchCount}টি প্রপার্টি পাওয়া গেছে`
              )}
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="bg-white border border-[#06112A]/18 divide-y lg:divide-y-0 lg:divide-x divide-[#06112A]/12 grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_-28px_rgba(6,17,42,0.22)]"
          >
            {/* 01 · Transaction Toggle */}
            <div className="lg:col-span-3 px-6 py-4 flex flex-col justify-center gap-2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)] font-medium">
                {t("01 · Transaction", "০১ · ধরন")}
              </span>
              <div className="inline-flex bg-[var(--bg-surface)] p-1 border border-[var(--border-light)]">
                {(["For Rent", "For Sale"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPurpose(tab)}
                    className={`flex-1 py-2 px-3 text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors ${
                      purpose === tab
                        ? "bg-[var(--bg-navy)] text-white"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink-navy)]"
                    }`}
                  >
                    {tab === "For Rent" ? t("Rent", "ভাড়া") : t("Buy", "ক্রয়")}
                  </button>
                ))}
              </div>
            </div>

            {/* 02 · Location */}
            <div className="lg:col-span-3 px-6 py-4 flex flex-col justify-center gap-1.5 relative">
              <label
                htmlFor="home-location"
                className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)] font-medium"
              >
                {t("02 · Location", "০২ · অবস্থান")}
              </label>
              <div className="relative flex items-center">
                <select
                  id="home-location"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full appearance-none bg-transparent pr-7 py-1.5 font-serif text-xl text-[var(--ink-navy)] focus:outline-none cursor-pointer"
                >
                  <option value="All">{t("All Prime Locations", "সকল এলাকা")}</option>
                  <option value="Banani">Banani</option>
                  <option value="Gulshan">Gulshan</option>
                  <option value="Baridhara">Baridhara</option>
                  <option value="Tejgaon">Tejgaon</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[var(--accent-gold-deep)] pointer-events-none absolute right-0"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* 03 · Asset Type */}
            <div className="lg:col-span-3 px-6 py-4 flex flex-col justify-center gap-1.5 relative">
              <label
                htmlFor="home-type"
                className="text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)] font-medium"
              >
                {t("03 · Asset Type", "০৩ · প্রপার্টি")}
              </label>
              <div className="relative flex items-center">
                <select
                  id="home-type"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none bg-transparent pr-7 py-1.5 font-serif text-xl text-[var(--ink-navy)] focus:outline-none cursor-pointer"
                >
                  <option value="All">{t("Commercial & Residential", "বাণিজ্যিক ও আবাসিক")}</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Residential">Residential</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-[var(--accent-gold-deep)] pointer-events-none absolute right-0"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* 04 · Submit CTA */}
            <div className="lg:col-span-3 flex">
              <button
                type="submit"
                className="w-full min-h-[76px] px-6 bg-[var(--bg-navy)] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[var(--accent-gold)] hover:text-[#06112A] transition-colors inline-flex items-center justify-center gap-3 cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                <span>
                  {t(
                    `View ${matchCount} ${matchCount === 1 ? "Space" : "Spaces"}`,
                    `${matchCount}টি প্রপার্টি দেখুন`
                  )}
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Featured Banani Portfolio (Pure White + Subtle Background Texture) */}
      <section className="relative py-20 lg:py-28 bg-white border-b border-[var(--border-light)] overflow-hidden">
        <img
          src="https://saadpropertiesbd.com/25-[Converted]4.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.06] mix-blend-multiply"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold-deep)] mb-3">
                {t("Curated Banani Spaces", "নির্বাচিত বনানী প্রপার্টি")}
              </p>
              <h2
                data-split
                className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.04]"
              >
                {t("Featured Properties", "বিশেষ প্রপার্টিসমূহ")}
              </h2>
            </div>

            <TransitionLink
              to="/properties"
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink-navy)] hover:text-[var(--accent-gold-deep)] border-b border-[var(--ink-navy)] pb-1 self-start md:self-auto"
            >
              <span>{t("Browse All 37 Listings", "সকল ৩৭টি প্রপার্টি দেখুন")}</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {FEATURED.map((item, idx) => (
              <TransitionLink
                key={item.id}
                to={`/properties/${item.slug}`}
                className={`group block ${idx % 2 === 1 ? "md:mt-10" : ""}`}
              >
                <div
                  data-img-reveal
                  className="relative aspect-[16/10] overflow-hidden bg-[var(--bg-navy)] border border-[var(--border-light)]"
                >
                  <img
                    src={item.thumb}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06112A]/65 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 bg-[var(--bg-navy)] text-[var(--accent-gold)] font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                      ID {item.id}
                    </span>
                    <span className="px-3 py-1 bg-[var(--bg-paper)] text-[var(--ink-navy)] font-mono-tech text-[11px] uppercase tracking-[0.18em]">
                      {item.status}
                    </span>
                  </div>
                </div>

                <div className="pt-5 pb-4 border-b border-[var(--border-light)] flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent-gold-deep)] mb-1">
                      {item.location} · {item.areaSqft.toLocaleString()} Sqft
                    </p>
                    <h3 className="font-serif text-2xl lg:text-3xl leading-tight group-hover:text-[var(--accent-gold-deep)] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-serif text-xl lg:text-2xl text-[var(--ink-navy)]">
                      {item.priceLabel}
                    </p>
                    {item.ratePerSqft && (
                      <p className="font-mono-tech text-[11px] text-[var(--ink-muted)]">
                        {item.ratePerSqft}
                      </p>
                    )}
                  </div>
                </div>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Scroll-Scrubbed District Ticker */}
      <section
        data-scroll-marquee
        aria-label="Dhaka prime districts ticker"
        className="bg-[var(--bg-navy)] text-[var(--ink-light)] py-5 overflow-hidden select-none border-b border-[var(--border-dark)]"
      >
        <div
          data-scroll-marquee-track
          className="flex w-max items-center gap-10 will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <span className="font-serif italic text-2xl md:text-3xl text-[var(--ink-light)]">
                Banani Commercial &amp; Retail
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                // Gulshan 1 &amp; 2
              </span>
              <span className="font-serif italic text-2xl md:text-3xl text-[var(--ink-light-muted)]">
                Baridhara Diplomatic Zone
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                // Tejgaon Link Road
              </span>
              <span className="font-serif italic text-2xl md:text-3xl text-[var(--ink-light)]">
                37 Verified Spaces
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Our Objective (About Split Band with Visible 25-[Converted]4.png Background) */}
      <section className="relative py-20 lg:py-28 bg-[var(--bg-surface)] border-b border-[var(--border-light)] overflow-hidden">
        <img
          src="https://saadpropertiesbd.com/25-[Converted]4.png"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F3F5F8]/65 via-[#F3F5F8]/80 to-[#F3F5F8]/90"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div
              data-img-reveal
              className="aspect-[4/5] overflow-hidden bg-[var(--bg-navy)] border border-[var(--border-light)]"
            >
              <img
                src={company.assets.aboutImage}
                alt="Saad Realtors Banani Advisory"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold-deep)]">
              {t(company.about.eyebrowEn, company.about.eyebrowBn)}
            </p>
            <h2
              data-split
              className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05]"
            >
              {t(company.about.titleEn, company.about.titleBn)}
            </h2>
            <div data-reveal className="space-y-4 text-base text-[var(--ink-muted)] leading-relaxed">
              <p>{t(company.about.paragraphsEn[0], company.about.paragraphsBn[0])}</p>
              <p>{t(company.about.paragraphsEn[1], company.about.paragraphsBn[1])}</p>
            </div>

            <div
              data-reveal
              className="pt-6 border-t border-[var(--border-light)] grid grid-cols-2 sm:grid-cols-4 gap-6"
            >
              <div>
                <p className="font-serif text-3xl text-[var(--ink-navy)]">37</p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t("Active Listings", "সক্রিয় প্রপার্টি")}
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[var(--ink-navy)]">34</p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t("For Rent", "ভাড়ার জন্য")}
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[var(--ink-navy)]">03</p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t("For Sale", "বিক্রয়ের জন্য")}
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[var(--ink-navy)]">04</p>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                  {t("Dhaka Hubs", "ঢাকার প্রধান এলাকা")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive District Showcase */}
      <section className="py-20 lg:py-28 bg-[var(--bg-paper)] border-b border-[var(--border-light)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold-deep)] mb-2">
                {t("Browse By District", "এলাকা অনুযায়ী দেখুন")}
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl">
                {t("Prime Dhaka Corridors", "ঢাকার প্রধান আবাসিক ও বাণিজ্যিক এলাকা")}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["Banani", "Gulshan", "Baridhara", "Tejgaon"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setActiveDistrict(d)}
                  className={`px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.16em] border transition-colors ${
                    activeDistrict === d
                      ? "bg-[var(--bg-navy)] border-[var(--bg-navy)] text-[var(--ink-light)]"
                      : "border-[var(--border-light)] text-[var(--ink-muted)] hover:border-[var(--ink-navy)]"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {districtSample.map((item) => (
              <TransitionLink
                key={item.id}
                to={`/properties/${item.slug}`}
                className="group bg-white border border-[var(--border-light)] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-navy)]">
                  <img
                    src={item.thumb}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[var(--bg-navy)] text-[var(--accent-gold)] font-mono-tech text-[10px] uppercase tracking-[0.18em]">
                    {item.category} · {item.status}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted)] mb-1">
                      ID {item.id} · {item.areaSqft.toLocaleString()} Sqft
                    </p>
                    <h3 className="font-serif text-2xl leading-snug group-hover:text-[var(--accent-gold-deep)] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <div className="pt-4 border-t border-[var(--border-light)] flex items-center justify-between">
                    <span className="font-serif text-lg">{item.priceLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--accent-gold-deep)]" />
                  </div>
                </div>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Client Reviews (All 6 Real Testimonials) */}
      <section className="py-20 lg:py-28 bg-[var(--bg-navy)] text-[var(--ink-light)] border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                {t("Client Review", "ক্লায়েন্ট মতামত")}
              </p>
              <h2
                data-split
                className="font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] leading-[1.06]"
              >
                {t("Trusted across Banani, Gulshan & Baridhara.", "বনানী, গুলশান ও বারিধারায় আস্থাভাজন।")}
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 pt-2">
                {company.testimonials.map((rev, idx) => (
                  <button
                    key={rev.name}
                    type="button"
                    onClick={() => setActiveReview(idx)}
                    className={`p-3 text-left border transition-colors flex items-center gap-3 ${
                      activeReview === idx
                        ? "bg-[var(--bg-navy-elevated)] border-[var(--accent-gold)]"
                        : "border-[var(--border-dark)] hover:border-[var(--ink-light-muted)]"
                    }`}
                  >
                    <img
                      src={rev.avatar}
                      alt={rev.name}
                      className="w-10 h-10 object-cover shrink-0 border border-[var(--border-dark)]"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium truncate">{rev.name}</p>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)] truncate">
                        {rev.location}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <blockquote className="p-8 md:p-12 bg-[var(--bg-navy-elevated)] border border-[var(--border-dark)] space-y-6">
                <p className="font-serif italic text-2xl md:text-3xl leading-[1.35] text-[var(--ink-light)]">
                  “{company.testimonials[activeReview].quote}”
                </p>
                <footer className="pt-6 border-t border-[var(--border-dark)] flex items-center gap-4">
                  <img
                    src={company.testimonials[activeReview].avatar}
                    alt={company.testimonials[activeReview].name}
                    className="w-14 h-14 object-cover border border-[var(--accent-gold)]"
                  />
                  <div>
                    <p className="font-serif text-xl text-[var(--ink-light)]">
                      {company.testimonials[activeReview].name}
                    </p>
                    <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                      {company.testimonials[activeReview].location}
                    </p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Recent Blogs & Banani Office Callout */}
      <section className="py-20 lg:py-24 bg-[var(--bg-paper)] text-[var(--ink-navy)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 space-y-20">
          <div>
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold-deep)] mb-2">
                  {t("Market Insights", "বাজার বিশ্লেষণ")}
                </p>
                <h2 className="font-serif text-3xl lg:text-4xl">
                  {t("Our Recent Blogs", "সাম্প্রতিক ব্লগ ও সংবাদ")}
                </h2>
              </div>
              <TransitionLink
                to="/blog"
                className="font-mono-tech text-xs uppercase tracking-[0.18em] border-b border-[var(--ink-navy)] pb-1"
              >
                {t("All Insights", "সকল ব্লগ")}
              </TransitionLink>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {company.blogs.map((post) => (
                <a
                  key={post.url}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white border border-[var(--border-light)] overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-navy)]">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold-deep)] mb-2">
                        {post.date} · {post.source}
                      </p>
                      <h3 className="font-serif text-xl leading-snug group-hover:text-[var(--accent-gold-deep)] transition-colors">
                        {post.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                      <span>{t("Read Article", "বিস্তারিত পড়ুন")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Direct Banani Desk */}
          <div className="p-8 md:p-12 bg-white border border-[var(--border-light)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
                <MapPin className="w-4 h-4" />
                <span>{t("Banani Head Office", "বনানী প্রধান কার্যালয়")}</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl">
                {t(company.contact.address, company.contact.addressBn)}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={company.contact.phoneHref}
                className="inline-flex items-center gap-2.5 px-6 py-4 border border-[var(--border-light)] font-serif text-xl hover:border-[var(--accent-gold)]"
              >
                <Phone className="w-4 h-4 text-[var(--accent-gold-deep)]" />
                <span>{company.contact.phoneDisplay}</span>
              </a>
              <TransitionLink
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[var(--bg-navy)] text-[var(--ink-light)] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[var(--accent-gold)] hover:text-[var(--bg-navy)] transition-colors"
              >
                <span>{t("Get in Touch", "যোগাযোগ করুন")}</span>
                <ArrowUpRight className="w-4 h-4" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
