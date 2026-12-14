import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Play, Star, Volume2, VolumeX } from "lucide-react";
import { wokingStreet } from "../data/wokingstreet";
import { getDishFallback, menuItems } from "../data/menu";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const SIGNATURE_DISHES = menuItems.filter((d) => d.popular).slice(0, 8);

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);
  const [hoveredDish, setHoveredDish] = useState(SIGNATURE_DISHES[0]);
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [reelMuted, setReelMuted] = useState(true);

  useMotion(rootRef);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % wokingStreet.heroImages.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [slide]);

  const currentHero = wokingStreet.heroImages[slide];

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#1a1816] pt-[76px]">
      {/* 1. Full-Bleed Sensory Thai Dining Hero */}
      <section className="relative min-h-[calc(100svh-76px)] bg-[#0f2118] text-white overflow-hidden flex items-end">
        {wokingStreet.heroImages.map((s, idx) => (
          <img
            key={s.image}
            src={s.image}
            alt={s.title}
            fetchPriority={idx === 0 ? "high" : "auto"}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1600ms] ease-out ${
              slide === idx ? "opacity-80 scale-100" : "opacity-0 scale-[1.06] pointer-events-none"
            }`}
          />
        ))}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(100deg,rgba(15,33,24,0.94)_0%,rgba(22,48,36,0.72)_50%,rgba(15,33,24,0.35)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0f2118]/90 via-transparent to-[#0f2118]/25"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <p
              data-hero-reveal
              className="font-mono-spec text-xs uppercase tracking-[0.2em] text-[#e7b848]"
            >
              {currentHero.caption}
            </p>
            <h1
              data-hero-split
              className="text-[clamp(3.1rem,6.8vw,6.25rem)] leading-[0.94] tracking-[-0.03em] font-semibold text-white max-w-4xl"
            >
              {wokingStreet.coverHeadline}
            </h1>
            <p
              data-hero-reveal
              className="text-base md:text-lg text-white/85 leading-relaxed max-w-2xl"
            >
              {wokingStreet.tagline} {wokingStreet.facebookBio}.
            </p>
            <div data-hero-reveal className="pt-2 flex flex-wrap items-center gap-4">
              <TransitionLink
                to="/reserve"
                className="h-[50px] px-8 rounded-[99px] bg-[#b8441e] hover:bg-[#963414] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Reserve a Table</span>
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
              <TransitionLink
                to="/menu"
                className="h-[50px] px-7 border border-white/30 hover:border-white text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center transition-colors"
              >
                Explore BDT Menu
              </TransitionLink>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/20 pt-6 lg:pt-0 lg:pl-8 space-y-4">
            <p className="font-mono-spec text-xs uppercase tracking-[0.16em] text-white/75">
              {currentHero.index} / 0{wokingStreet.heroImages.length} · {currentHero.title}
            </p>
            <div className="flex gap-2">
              {wokingStreet.heroImages.map((s, idx) => (
                <button
                  key={s.index}
                  type="button"
                  onClick={() => setSlide(idx)}
                  aria-label={`Slide ${s.index}`}
                  className={`h-1.5 flex-1 transition-colors cursor-pointer ${
                    slide === idx ? "bg-[#b8441e]" : "bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kinetic Culinary Marquee */}
      <div className="bg-[#b8441e] text-white py-3.5 overflow-hidden border-b border-[#963414]">
        <div className="ws-marquee-track font-mono-spec text-xs uppercase tracking-[0.2em]">
          {[0, 1].map((dup) => (
            <span key={dup} className="whitespace-nowrap px-4">
              NO FUSION · NO SHORTCUTS · SUKHUMVIT TO SATMASJID · HALAL THAI CUISINE · 8TH FLOOR
              CONCORD MUMTAZ KARIM HERITAGE · DHANMONDI 1205 · OPEN DAILY ·
            </span>
          ))}
        </div>
      </div>

      {/* 3. Culinary Story & 8th-Floor Elevated View */}
      <section className="py-24 lg:py-28 border-b border-[#e2e4e7]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10] bg-[#f4f5f6] border border-[#e2e4e7]" data-img-reveal>
            <img
              src={wokingStreet.facebookGallery[1].image}
              onError={(e) => {
                e.currentTarget.src = wokingStreet.facebookGallery[1].fallback;
              }}
              alt="Woking Street 8th Floor Dining Room overlooking Satmasjid Road"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#b8441e]">
              Opened {wokingStreet.opened} · 8th Floor, Satmasjid Road
            </p>
            <h2
              data-split
              className="text-4xl lg:text-5xl font-semibold tracking-[-0.02em] leading-[1.06]"
            >
              Above the Rush of Satmasjid Road
            </h2>
            <p className="text-base text-[#5a554f] leading-relaxed">
              {wokingStreet.googleDescription} Perched on the 8th floor of Concord Mumtaz Karim
              Heritage beside Bangladesh Eye Hospital, our dining room pairs natural light,
              greenery, and quiet street views with high-flame wok cooking.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#e2e4e7]">
              {wokingStreet.ratings.map((r) => (
                <div key={r.platform} className="space-y-1">
                  <p className="font-mono-spec text-[11px] uppercase text-[#5a554f]">
                    {r.platform}
                  </p>
                  <p className="text-lg font-display font-semibold flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-[#b8441e]" />
                    <span>{r.score}</span>
                  </p>
                  <p className="text-[11px] text-[#5a554f]">{r.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Signature Menu with Awwwards Hover Dish Preview */}
      <section className="py-24 lg:py-28 bg-[#f4f5f6] border-b border-[#e2e4e7]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#e2e4e7]">
            <div className="space-y-2">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#b8441e]">
                Signature Plates · {wokingStreet.priceRange}
              </p>
              <h2
                data-split
                className="text-4xl lg:text-5xl font-semibold tracking-[-0.02em]"
              >
                Guest Favorites from Bangkok
              </h2>
            </div>
            <TransitionLink
              to="/menu"
              className="inline-flex items-center gap-2 h-[44px] px-6 rounded-[99px] bg-[#163024] hover:bg-[#b8441e] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors shrink-0"
            >
              <span>Full 8-Category Menu</span>
              <ArrowRight className="w-4 h-4" />
            </TransitionLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Interactive Dish Rows */}
            <div className="lg:col-span-7 divide-y divide-[#e2e4e7] border-y border-[#e2e4e7] bg-white">
              {SIGNATURE_DISHES.map((dish) => {
                const active = hoveredDish.id === dish.id;
                return (
                  <div
                    key={dish.id}
                    onMouseEnter={() => setHoveredDish(dish)}
                    onFocus={() => setHoveredDish(dish)}
                    tabIndex={0}
                    className={`p-5 sm:p-6 transition-colors cursor-pointer flex items-start justify-between gap-6 ${
                      active ? "bg-[#f4f5f6]" : "hover:bg-[#f4f5f6]"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p className="font-mono-spec text-[10px] uppercase tracking-[0.14em] text-[#b8441e]">
                        {dish.category}
                      </p>
                      <h3 className="text-xl font-semibold">{dish.name}</h3>
                      <p className="text-sm text-[#5a554f] leading-relaxed">{dish.description}</p>
                    </div>
                    <span className="font-mono-spec text-sm font-medium text-[#1a1816] shrink-0 pt-1">
                      {dish.price}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Sticky Dish Preview Frame */}
            <div className="lg:col-span-5 lg:sticky lg:top-[108px] space-y-4">
              <div className="aspect-[4/3] bg-[#163024] border border-[#e2e4e7] overflow-hidden relative">
                <img
                  key={hoveredDish.id}
                  src={hoveredDish.image}
                  onError={(e) => {
                    e.currentTarget.src = getDishFallback(hoveredDish.category);
                  }}
                  alt={hoveredDish.name}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                <span className="absolute bottom-4 left-4 px-3.5 py-1.5 bg-[#0f2118]/90 text-white font-mono-spec text-xs">
                  {hoveredDish.name} · {hoveredDish.price}
                </span>
              </div>
              <p className="font-mono-spec text-xs text-[#5a554f]">{wokingStreet.vatNote}.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Evening Dusk Band: Dining Features & Press */}
      <section className="py-24 lg:py-28 bg-[#0f2118] text-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#e7b848]">
              Dhaka Tribune Feature
            </p>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight">
              A Culinary Journey to Thailand in Dhanmondi
            </h2>
            <p className="text-base text-white/80 leading-relaxed">
              Featured by Dhaka Tribune for serving authentic Thai curries, Tom Yum, drunken
              noodles, and whole sea bass away from the street bustle.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={wokingStreet.links.dhakaTribune}
                target="_blank"
                rel="noreferrer"
                className="h-[44px] px-6 border border-white/25 hover:border-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Read Feature</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={wokingStreet.links.menuPdf}
                target="_blank"
                rel="noreferrer"
                className="h-[44px] px-6 bg-[#b8441e] hover:bg-[#963414] rounded-[99px] text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Official Menu PDF</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 bg-[#163024] border border-white/15 space-y-3">
              <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#e7b848]">
                Service
              </p>
              <ul className="space-y-2 text-sm text-white/80">
                {wokingStreet.attributes.serviceOptions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-[#163024] border border-white/15 space-y-3">
              <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#e7b848]">
                Dining
              </p>
              <ul className="space-y-2 text-sm text-white/80">
                {wokingStreet.attributes.dining.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-[#163024] border border-white/15 space-y-3">
              <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#e7b848]">
                Amenities
              </p>
              <ul className="space-y-2 text-sm text-white/80">
                {wokingStreet.attributes.amenities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Facebook Photos & Reels (@wokingst.bd) */}
      <section className="py-24 lg:py-28 bg-[#f4f5f6] border-b border-[#e2e4e7]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#e2e4e7]">
            <div className="space-y-2">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#b8441e]">
                Live from Facebook · @wokingst.bd
              </p>
              <h2 className="text-4xl lg:text-5xl font-semibold tracking-[-0.02em]">
                Photos &amp; Kitchen Reels
              </h2>
            </div>
            <a
              href={wokingStreet.links.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-[44px] px-6 rounded-[99px] bg-[#163024] hover:bg-[#b8441e] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors shrink-0"
            >
              <span>Follow @wokingst.bd (19K)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {wokingStreet.facebookGallery.slice(0, 8).map((photo) => (
              <a
                key={photo.postUrl}
                href={photo.postUrl}
                target="_blank"
                rel="noreferrer"
                className="group bg-white border border-[#e2e4e7] hover:border-[#b8441e] transition-colors overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#0f2118] overflow-hidden" data-img-reveal>
                  <img
                    src={photo.image}
                    onError={(e) => {
                      e.currentTarget.src = photo.fallback;
                    }}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-sm font-semibold group-hover:text-[#b8441e] transition-colors line-clamp-1">
                    {photo.title}
                  </p>
                  <p className="text-xs text-[#5a554f] line-clamp-2">{photo.caption}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Kitchen Reels — Asymmetric Cinema Stage (5 Downloaded Local MP4 Videos) */}
          <div className="pt-8 border-t border-[#e2e4e7] space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#b8441e]">
                  Inside the Kitchen &amp; 8th-Floor Dining Room
                </p>
                <h3 className="text-3xl lg:text-4xl font-semibold tracking-[-0.02em] mt-1">
                  Wok Fire &amp; Dining Reels
                </h3>
              </div>
              <span className="font-mono-spec text-xs text-[#5a554f]">
                0{activeReelIdx + 1} / 0{wokingStreet.facebookReels.length} · Click any reel to spotlight
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Featured Cinema Stage */}
              <div className="lg:col-span-5 bg-[#0f2118] text-white border border-[#e2e4e7] overflow-hidden relative flex flex-col justify-end min-h-[480px] lg:min-h-[560px]">
                <video
                  key={wokingStreet.facebookReels[activeReelIdx].videoSrc}
                  src={wokingStreet.facebookReels[activeReelIdx].videoSrc}
                  autoPlay
                  loop
                  muted={reelMuted}
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0f2118]/95 via-[#0f2118]/25 to-transparent"
                />

                <button
                  type="button"
                  onClick={() => setReelMuted((m) => !m)}
                  aria-label={reelMuted ? "Unmute video" : "Mute video"}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#0f2118]/80 border border-white/25 text-white flex items-center justify-center hover:bg-[#b8441e] transition-colors cursor-pointer"
                >
                  {reelMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <div className="relative z-10 p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-spec text-[#e7b848]">
                    <span className="inline-flex items-center gap-1.5">
                      <Play className="w-3.5 h-3.5" />
                      Now Playing
                    </span>
                    <span>{wokingStreet.facebookReels[activeReelIdx].views}</span>
                  </div>
                  <h4 className="font-display text-2xl font-semibold">
                    {wokingStreet.facebookReels[activeReelIdx].title}
                  </h4>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {wokingStreet.facebookReels[activeReelIdx].caption}
                  </p>
                  <a
                    href={wokingStreet.facebookReels[activeReelIdx].url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 text-xs uppercase tracking-[0.14em] font-semibold text-white hover:text-[#e7b848]"
                  >
                    <span>Open on Facebook</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* 4 Companion Video Selector Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {wokingStreet.facebookReels.map((reel, idx) => {
                  const isActive = idx === activeReelIdx;
                  return (
                    <button
                      key={reel.id}
                      type="button"
                      onClick={() => setActiveReelIdx(idx)}
                      className={`group text-left bg-white border transition-all overflow-hidden flex gap-4 p-3 cursor-pointer ${
                        isActive
                          ? "border-[#b8441e] ring-1 ring-[#b8441e]"
                          : "border-[#e2e4e7] hover:border-[#1a1816]"
                      }`}
                    >
                      <div className="w-24 h-32 bg-[#0f2118] shrink-0 overflow-hidden relative">
                        <video
                          src={reel.videoSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-[#0f2118]/85 text-white font-mono-spec text-[9px]">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="flex flex-col justify-between py-1 min-w-0">
                        <div className="space-y-1.5">
                          <span className="font-mono-spec text-[10px] uppercase tracking-[0.12em] text-[#b8441e]">
                            {isActive ? "Active Stage" : reel.views}
                          </span>
                          <h4 className="font-display text-lg font-semibold leading-snug line-clamp-2">
                            {reel.title}
                          </h4>
                          <p className="text-xs text-[#5a554f] line-clamp-2">{reel.caption}</p>
                        </div>
                        <span className="font-mono-spec text-[11px] text-[#1a1816] uppercase tracking-[0.1em]">
                          {isActive ? "Playing Now" : "Play on Stage →"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Hours, Location & Map */}
      <section className="py-24 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#b8441e]">
              Visit Us · 76 Satmasjid Road
            </p>
            <h2 className="text-4xl lg:text-5xl font-semibold leading-tight">
              Hours &amp; Table Reservations
            </h2>
            <p className="text-sm text-[#5a554f] flex items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#b8441e] shrink-0 mt-1" />
              <span>
                {wokingStreet.location.address} ({wokingStreet.location.landmark})
              </span>
            </p>
            <div className="divide-y divide-[#e2e4e7] border-y border-[#e2e4e7] text-sm">
              {wokingStreet.hours.map((h) => (
                <div key={h.days} className="py-2.5 flex items-center justify-between gap-4">
                  <span className="text-[#5a554f] flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#b8441e]" />
                    {h.days}
                  </span>
                  <span className="font-mono-spec font-medium text-[#1a1816]">{h.time}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <TransitionLink
                to="/reserve"
                className="h-[46px] px-7 rounded-[99px] bg-[#b8441e] hover:bg-[#963414] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Book a Table</span>
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
              <a
                href={wokingStreet.location.phoneHref}
                className="h-[46px] px-6 border border-[#e2e4e7] hover:border-[#1a1816] text-xs font-mono-spec inline-flex items-center"
              >
                {wokingStreet.location.phone}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 aspect-[16/10] border border-[#e2e4e7] bg-[#f4f5f6] overflow-hidden">
            <iframe
              title="Woking Street Dhanmondi Map"
              src={wokingStreet.location.mapEmbedUrl}
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
