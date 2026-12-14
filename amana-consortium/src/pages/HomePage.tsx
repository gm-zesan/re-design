import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { amana } from "../data/amana";
import { projects } from "../data/projects";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const FEATURED_PROJECTS = projects.filter((p) => p.featured);

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);

  useMotion(rootRef);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlide((prev) => (prev + 1) % amana.assets.heroSlides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [slide]);

  const currentSlide = amana.assets.heroSlides[slide];
  const prevSlide = () =>
    setSlide((prev) => (prev - 1 + amana.assets.heroSlides.length) % amana.assets.heroSlides.length);
  const nextSlide = () =>
    setSlide((prev) => (prev + 1) % amana.assets.heroSlides.length);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#132538] pt-[76px]">
      {/* 1. Full-Bleed Architectural Hero with Interactive Chapter Rail */}
      <section className="relative min-h-[calc(100svh-76px)] bg-[#0b1520] text-white overflow-hidden flex items-end border-b border-white/15">
        {/* Full-Bleed 5-Slide Architectural Photography */}
        {amana.assets.heroSlides.map((s, idx) => (
          <img
            key={s.image}
            src={s.image}
            alt={s.title}
            fetchPriority={idx === 0 ? "high" : "auto"}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1600ms] ease-out ${
              slide === idx
                ? "opacity-85 scale-100"
                : "opacity-0 scale-[1.06] pointer-events-none"
            }`}
          />
        ))}

        {/* Directional Navy Scrim for High-Contrast Typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(95deg,rgba(11,21,32,0.94)_0%,rgba(19,37,56,0.78)_48%,rgba(11,21,32,0.42)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0b1520]/90 via-transparent to-[#0b1520]/30"
        />

        {/* Foreground Architectural Grid */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          {/* Left Typographic Command */}
          <div className="lg:col-span-8 space-y-7">
            <p
              data-hero-reveal
              className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#46739c]"
            >
              {currentSlide.caption}
            </p>

            <h1
              data-hero-split
              className="text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.035em] font-semibold text-white max-w-4xl"
            >
              Engineering &amp; Real Estate Landmarks
            </h1>

            <p
              data-hero-reveal
              className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl"
            >
              Constructing long-lasting, sustainable residences, 15-storied commercial EPC towers,
              and national energy &amp; stone supply infrastructure across Bangladesh.
            </p>

            <div data-hero-reveal className="pt-2 flex flex-wrap items-center gap-4">
              <TransitionLink
                to="/projects"
                className="h-[50px] px-8 rounded-[99px] bg-[#dd1818] hover:bg-[#b81212] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2.5 transition-colors"
              >
                <span>Explore 18 Projects</span>
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
              <TransitionLink
                to="/contact"
                className="h-[50px] px-7 border border-white/30 hover:border-white bg-[#0b1520]/40 backdrop-blur-md text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center transition-colors"
              >
                Mohakhali DOHS Desk
              </TransitionLink>
            </div>
          </div>

          {/* Right Architectural Slide Rail (01 - 05) */}
          <div className="lg:col-span-4 bg-[#0b1520]/75 backdrop-blur-xl border border-white/15 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/15">
              <span className="font-mono-spec text-xs uppercase tracking-[0.16em] text-white/75">
                Architectural Index · {currentSlide.index} / 0{amana.assets.heroSlides.length}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="w-8 h-8 border border-white/20 hover:border-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="w-8 h-8 border border-white/20 hover:border-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {amana.assets.heroSlides.map((s, idx) => {
                const active = slide === idx;
                return (
                  <button
                    key={s.index}
                    type="button"
                    onClick={() => setSlide(idx)}
                    className={`w-full text-left py-2 px-3 transition-colors cursor-pointer border-l-2 ${
                      active
                        ? "border-[#dd1818] bg-white/10 text-white"
                        : "border-transparent text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono-spec text-[11px] ${
                          active ? "text-[#dd1818]" : "text-white/45"
                        }`}
                      >
                        {s.index}
                      </span>
                      <span className="text-xs font-medium leading-snug line-clamp-1">
                        {s.title}
                      </span>
                    </div>
                    {active && (
                      <span className="block h-[2px] w-full bg-white/15 mt-2 overflow-hidden">
                        <span
                          key={slide}
                          style={{ animation: "acSlideBar 4500ms linear forwards" }}
                          className="block w-full h-full bg-[#dd1818] origin-left"
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are — Editorial Split */}
      <section className="py-24 lg:py-28 border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10] bg-[#f5f7f9] border border-[#dde3ea]" data-img-reveal>
            <img
              src={amana.assets.aboutImage}
              alt="Amana Consortium Limited Architecture"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
              Corporate Profile · Est. {amana.established}
            </p>
            <h2
              data-split
              className="text-3xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]"
            >
              {amana.whoWeAre.headline}
            </h2>
            <p className="text-base text-[#4a5a6a] leading-relaxed">{amana.whoWeAre.lead}</p>
            <p className="text-sm text-[#4a5a6a] leading-relaxed">{amana.whoWeAre.extended}</p>
            <div className="pt-2">
              <TransitionLink
                to="/about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#132538] hover:text-[#dd1818] border-b border-[#132538] hover:border-[#dd1818] pb-1 transition-colors"
              >
                <span>Read Corporate Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Real Estate & EPC Projects (Direct Portfolio, No Home Tabs) */}
      <section className="py-24 lg:py-28 bg-[#f5f7f9] border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#dde3ea]">
            <div className="space-y-2">
              <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
                Selected Portfolio
              </p>
              <h2
                data-split
                className="text-3xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]"
              >
                Products, Projects &amp; EPC Divisions
              </h2>
            </div>
            <TransitionLink
              to="/projects"
              className="inline-flex items-center gap-2 h-[44px] px-6 rounded-[99px] bg-[#132538] hover:bg-[#dd1818] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors shrink-0"
            >
              <span>View All 18 Projects</span>
              <ArrowRight className="w-4 h-4" />
            </TransitionLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FEATURED_PROJECTS.map((item) => (
              <TransitionLink
                key={item.slug}
                to={`/projects/${item.slug}`}
                className="group bg-white border border-[#dde3ea] hover:border-[#132538] transition-colors flex flex-col overflow-hidden"
              >
                <div className="aspect-[16/10] bg-[#dde3ea] overflow-hidden relative" data-img-reveal>
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#132538] text-white font-mono-spec text-[10px] uppercase tracking-[0.14em]">
                    {item.status}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#dd1818]">
                      {item.division} · {item.type}
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight group-hover:text-[#dd1818] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#4a5a6a] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#46739c]" />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#dde3ea] flex items-center justify-between text-xs">
                    <span className="font-mono-spec text-[#132538]">{item.areaOrSize}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#132538] group-hover:text-[#dd1818]">
                      Details <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Mission, Vision & Value */}
      <section className="py-24 lg:py-28 border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
              Foundational Principles
            </p>
            <h2 data-split className="text-3xl lg:text-4xl font-semibold tracking-[-0.03em]">
              Mission, Vision &amp; Value
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {amana.pillars.map((pillar) => (
              <div
                key={pillar.code}
                data-reveal
                className="bg-[#f5f7f9] border border-[#dde3ea] p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <span className="font-mono-spec text-xs text-[#dd1818]">{pillar.code}</span>
                  <h3 className="text-2xl font-semibold">{pillar.title}</h3>
                  <ul className="space-y-2.5 text-sm text-[#4a5a6a] leading-relaxed">
                    {pillar.bullets.map((b) => (
                      <li key={b} className="pb-2 border-b border-[#dde3ea] last:border-b-0">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sister Concerns & Philosophy Band */}
      <section className="py-24 lg:py-28 bg-[#132538] text-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          <div className="lg:col-span-5 space-y-6" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#46739c]">
              Our Philosophy
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-[-0.03em] leading-tight">
              Keeping Commitments for Generations to Come
            </h2>
            <p className="text-base text-white/80 leading-relaxed">{amana.philosophy}</p>
            <TransitionLink
              to="/management"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-white hover:text-[#dd1818] border-b border-white/30 pb-1"
            >
              <span>Meet Our 7 Directors</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {amana.sisterConcerns.map((sc) => (
              <div
                key={sc.code}
                data-reveal
                className="p-7 bg-[#0b1520] border border-white/15 space-y-3"
              >
                <span className="font-mono-spec text-xs text-[#dd1818]">{sc.code}</span>
                <h3 className="text-lg font-semibold">{sc.name}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{sc.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Mohakhali DOHS Corporate Desk CTA */}
      <section className="py-24 lg:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
              Corporate Office · Mohakhali DOHS
            </p>
            <h2 className="text-3xl lg:text-5xl font-semibold tracking-[-0.03em] leading-tight">
              Visit Our Corporate Desk in Dhaka 1212
            </h2>
            <p className="text-base text-[#4a5a6a] leading-relaxed">
              {amana.offices[0].address}. Open {amana.workingHours}.
            </p>
            <div className="flex flex-wrap gap-3">
              <TransitionLink
                to="/contact"
                className="h-[46px] px-7 rounded-[99px] bg-[#dd1818] hover:bg-[#b81212] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
              <a
                href={amana.hotlineHref}
                className="h-[46px] px-6 border border-[#dde3ea] hover:border-[#132538] text-xs font-mono-spec inline-flex items-center"
              >
                {amana.hotline}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] border border-[#dde3ea] bg-[#f5f7f9] overflow-hidden">
            <iframe
              title="Amana Consortium Corporate Office Map"
              src={amana.mapEmbedUrl}
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
