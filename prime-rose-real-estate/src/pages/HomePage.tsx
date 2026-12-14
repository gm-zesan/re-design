import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, MapPin, Star } from "lucide-react";
import { primerose } from "../data/primerose";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);

  useMotion(rootRef);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % primerose.heroSlides.length);
    }, 4800);
    return () => window.clearInterval(id);
  }, [slide]);

  const current = primerose.heroSlides[slide];

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#142a4f] pt-[76px]">
      {/* 1. Editorial Full-Bleed Architectural Hero */}
      <section className="relative min-h-[calc(100svh-76px)] bg-[#0b172b] text-white overflow-hidden flex items-end">
        {primerose.heroSlides.map((s, idx) => (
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
          className="absolute inset-0 bg-[linear-gradient(100deg,rgba(11,23,43,0.92)_0%,rgba(20,42,79,0.72)_52%,rgba(11,23,43,0.38)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b172b]/90 via-transparent to-[#0b172b]/25"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <p
              data-hero-reveal
              className="font-mono-spec text-xs uppercase tracking-[0.2em] text-white/80"
            >
              {current.caption}
            </p>
            <h1
              data-hero-split
              className="text-[clamp(3rem,6.5vw,6rem)] leading-[0.95] tracking-[-0.025em] font-semibold text-white max-w-4xl"
            >
              Modern Living. Prime Location.
            </h1>
            <p
              data-hero-reveal
              className="text-base md:text-lg text-white/85 leading-relaxed max-w-2xl"
            >
              {primerose.tagline} — apartments, combined land &amp; building construction, interior
              design, and civil contracting from Dhaka Cantonment.
            </p>
            <div data-hero-reveal className="pt-2 flex flex-wrap items-center gap-4">
              <TransitionLink
                to="/developments"
                className="h-[50px] px-8 rounded-[99px] bg-[#9e1b32] hover:bg-[#7d1427] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Explore Developments</span>
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
              <TransitionLink
                to="/contact"
                className="h-[50px] px-7 border border-white/30 hover:border-white text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center transition-colors"
              >
                Rajanigandha Tower Desk
              </TransitionLink>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/20 pt-6 lg:pt-0 lg:pl-8 space-y-4">
            <p className="font-mono-spec text-xs uppercase tracking-[0.16em] text-white/70">
              {current.index} / 0{primerose.heroSlides.length} · {current.title}
            </p>
            <div className="flex gap-2">
              {primerose.heroSlides.map((s, idx) => (
                <button
                  key={s.index}
                  type="button"
                  onClick={() => setSlide(idx)}
                  aria-label={`View slide ${s.index}`}
                  className={`h-1.5 flex-1 transition-colors cursor-pointer ${
                    slide === idx ? "bg-[#9e1b32]" : "bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company & Leadership Overview */}
      <section className="py-24 lg:py-28 border-b border-[#dde2ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#9e1b32]">
              Dhaka Cantonment · Est. Real Estate Developer
            </p>
            <h2
              data-split
              className="text-4xl lg:text-5xl font-semibold tracking-[-0.02em] leading-[1.05]"
            >
              {primerose.subTagline}
            </h2>
            <p className="text-base text-[#4e5d73] leading-relaxed">
              Led by <strong className="text-[#142a4f]">{primerose.contactPerson}</strong> from{" "}
              {primerose.contact.shortAddress}, Prime Rose Real Estate Ltd. brings together land
              development, apartment sales, interior design, and government contracting.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-mono-spec">
              <span className="inline-flex items-center gap-1.5 text-[#142a4f]">
                <Star className="w-4 h-4 text-[#9e1b32]" />
                {primerose.rating.score} ({primerose.rating.reviews})
              </span>
              <span className="text-[#4e5d73]">{primerose.socialStats.facebookFollowers}</span>
              <span className="text-[#4e5d73]">{primerose.socialStats.bdTradeViews}</span>
            </div>
          </div>

          <div className="lg:col-span-7 aspect-[16/10] bg-[#f6f7f9] border border-[#dde2ea]" data-img-reveal>
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
              alt="Prime Rose Residential Architecture"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Sticky Split-Screen: 5 Core Capabilities */}
      <section className="py-24 lg:py-28 bg-[#f6f7f9] border-b border-[#dde2ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-[110px] space-y-5">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#9e1b32]">
              Scope of Work
            </p>
            <h2
              data-split
              className="text-4xl lg:text-5xl font-semibold tracking-[-0.02em] leading-[1.05]"
            >
              Five Integrated Real Estate Disciplines
            </h2>
            <p className="text-base text-[#4e5d73] leading-relaxed">
              From combined land purchase and building construction packages to turnkey interior
              architecture and government supply.
            </p>
            <TransitionLink
              to="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#142a4f] hover:text-[#9e1b32] border-b border-[#142a4f] pb-1"
            >
              <span>View All 5 Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {primerose.services.map((srv) => (
              <div
                key={srv.code}
                data-reveal
                className="bg-white border border-[#dde2ea] grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#dde2ea]" data-img-reveal>
                  <img
                    src={srv.image}
                    alt={srv.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-7 p-7 flex flex-col justify-between space-y-3">
                  <span className="font-mono-spec text-xs text-[#9e1b32]">{srv.code}</span>
                  <h3 className="text-2xl font-semibold leading-snug">{srv.title}</h3>
                  <p className="text-sm text-[#4e5d73] leading-relaxed">{srv.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Development Spotlight: Prime MRJS Tower */}
      <section className="py-24 lg:py-28 bg-[#142a4f] text-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div className="space-y-2">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#9e1b32]">
                Developments &amp; Advisory
              </p>
              <h2 className="text-4xl lg:text-5xl font-semibold tracking-[-0.02em]">
                Featured Residences &amp; Interior Portfolio
              </h2>
            </div>
            <TransitionLink
              to="/developments"
              className="inline-flex items-center gap-2 h-[44px] px-6 rounded-[99px] bg-[#9e1b32] hover:bg-[#7d1427] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors shrink-0"
            >
              <span>View All Developments</span>
              <ArrowRight className="w-4 h-4" />
            </TransitionLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {primerose.developments.map((dev) => (
              <div
                key={dev.slug}
                data-reveal
                className="bg-[#0b172b] border border-white/15 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden relative" data-img-reveal>
                  <img
                    src={dev.image}
                    alt={dev.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#9e1b32] text-white font-mono-spec text-[10px] uppercase tracking-[0.14em]">
                    {dev.status}
                  </span>
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-white/65">
                      {dev.category}
                    </p>
                    <h3 className="text-2xl font-semibold">{dev.name}</h3>
                    <p className="text-xs text-white/75 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#9e1b32]" />
                      <span>{dev.location}</span>
                    </p>
                    <p className="text-sm text-white/75 leading-relaxed pt-2">{dev.summary}</p>
                  </div>
                  <div className="pt-4 border-t border-white/15 flex flex-wrap gap-2">
                    {dev.specs.map((sp) => (
                      <span
                        key={sp}
                        className="font-mono-spec text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 bg-white/10 text-white/85"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Rajanigandha Tower Office & Embedded Map */}
      <section className="py-24 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#9e1b32]">
              Dhaka Cantonment Office
            </p>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-[-0.02em] leading-[1.06]">
              Find Your Dream Flat Today
            </h2>
            <p className="text-base text-[#4e5d73] leading-relaxed">{primerose.contact.address}</p>
            <p className="text-xs font-mono-spec text-[#142a4f]">{primerose.contact.hours}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={primerose.contact.whatsappPrimary}
                target="_blank"
                rel="noreferrer"
                className="h-[46px] px-7 rounded-[99px] bg-[#9e1b32] hover:bg-[#7d1427] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <TransitionLink
                to="/contact"
                className="h-[46px] px-6 border border-[#dde2ea] hover:border-[#142a4f] text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center transition-colors"
              >
                All Contact Channels
              </TransitionLink>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] border border-[#dde2ea] bg-[#f6f7f9] overflow-hidden">
            <iframe
              title="Prime Rose Real Estate Rajanigandha Tower Map"
              src={primerose.contact.mapEmbedUrl}
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
