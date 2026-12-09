import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { company } from "../data/company";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const HERO_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
    headline: "100% Structural Precision",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    headline: "Tailored Urban Residences",
  },
  {
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85",
    headline: "Engineered in Banani",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
    headline: "Built for Long-Term Value",
  },
];

const STRATEGY_STEPS = [
  {
    num: "01",
    title: "Site & Soil Audit",
    desc: "Geotechnical testing and structural feasibility engineered for Dhaka soil conditions.",
  },
  {
    num: "02",
    title: "Architectural Framing",
    desc: "Proportionate floorplates designed for natural daylight, airflow, and efficient circulation.",
  },
  {
    num: "03",
    title: "Seismic Execution",
    desc: "BNBC-aligned reinforced concrete construction with strict material testing milestones.",
  },
  {
    num: "04",
    title: "Handover & Stewardship",
    desc: "Transparent documentation and dedicated support from Banani Block-F, Road No - 01.",
  },
];

export default function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [heroSlide, setHeroSlide] = useState(0);
  const [carouselIdx, setCarouselIdx] = useState(0);

  useMotion(rootRef);

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <main id="main-content" ref={rootRef} className="bg-[var(--bg-ground)] text-black">
      {/* 1. Full-Bleed Hero (EquitiFy Bottom-Left Lockup + PL Group 4-Bar Progress) */}
      <section className="relative h-[100svh] min-h-[620px] flex items-end bg-black text-white overflow-hidden">
        {HERO_SLIDES.map((s, idx) => (
          <img
            key={s.image}
            src={s.image}
            alt="Smart Structure & Development architectural study"
            fetchPriority={idx === 0 ? "high" : "auto"}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1800ms] ease-out ${
              heroSlide === idx ? "opacity-80 scale-100" : "opacity-0 scale-105 pointer-events-none"
            }`}
          />
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pb-12 lg:pb-16 space-y-8">
          <div className="max-w-4xl space-y-5">
            <h1
              data-hero-split
              className="text-[clamp(2.75rem,5.4vw,4.93rem)] leading-[1.0] tracking-[-0.03em] font-normal text-[#fbfbfb]"
            >
              {HERO_SLIDES[heroSlide].headline}
            </h1>

            <p
              data-hero-reveal
              className="max-w-xl text-base md:text-[17.6px] leading-[1.35] tracking-[-0.02em] text-white/85"
            >
              {company.tagline.en}
            </p>

            {/* EquitiFy Signature Split Dual-Pill CTA */}
            <div data-hero-reveal className="pt-2 flex items-center gap-1">
              <TransitionLink
                to="/studies"
                className="h-[44px] px-7 rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white text-sm uppercase tracking-[0.04em] font-medium inline-flex items-center transition-colors"
              >
                Explore Studies
              </TransitionLink>
              <TransitionLink
                to="/studies"
                aria-label="Explore Studies"
                className="w-[44px] h-[44px] rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white inline-flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </TransitionLink>
            </div>
          </div>

          {/* PL Group Style 4-Segment Bottom Progress Track */}
          <div className="grid grid-cols-4 gap-3 max-w-md pt-4">
            {HERO_SLIDES.map((s, idx) => {
              const active = idx === heroSlide;
              return (
                <button
                  key={s.headline}
                  type="button"
                  onClick={() => setHeroSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className="h-1 bg-white/25 overflow-hidden cursor-pointer"
                >
                  {active && (
                    <span
                      key={heroSlide}
                      style={{ animation: "ssProgressBar 4500ms linear forwards" }}
                      className="block w-full h-full bg-[#dcb060] origin-left"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. EquitiFy Manifesto + 2-Column 1px-Bordered Architectural Grid */}
      <section className="py-20 lg:py-28 bg-[#fbfbfb]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="relative border border-[#e2e2e2] px-6 py-16 md:py-24 text-center">
            <p className="text-xs uppercase tracking-[0.14em] text-[#c83e07] mb-4">
              Smart Structure &amp; Development Ltd
            </p>
            <h2
              data-split
              className="text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.04] tracking-[-0.04em] font-normal max-w-3xl mx-auto"
            >
              Where Engineering Becomes Architecture.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-x border-b border-[#e2e2e2] divide-y md:divide-y-0 md:divide-x divide-[#e2e2e2]">
            <div data-reveal className="p-8 md:p-12 lg:p-14 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-[#c83e07] font-medium">
                  Structural Discipline
                </span>
                <span className="text-xs text-[#534f4d] tabular-nums">01</span>
              </div>
              <h3 className="text-3xl lg:text-[44px] leading-[1.06] tracking-[-0.04em] font-normal">
                Seismic Integrity
              </h3>
              <p className="text-[17px] leading-[1.45] text-[#534f4d] max-w-md">
                Every residential and commercial structure is planned around deep soil verification,
                BNBC-aligned framing, and durable concrete curing.
              </p>
            </div>

            <div data-reveal className="p-8 md:p-12 lg:p-14 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.14em] text-[#c83e07] font-medium">
                  Direct Advisory
                </span>
                <span className="text-xs text-[#534f4d] tabular-nums">02</span>
              </div>
              <h3 className="text-3xl lg:text-[44px] leading-[1.06] tracking-[-0.04em] font-normal">
                Banani Block-F Desk
              </h3>
              <p className="text-[17px] leading-[1.45] text-[#534f4d] max-w-md">
                Landowners and buyers consult directly with our engineering desk at House No - 12
                (Ground floor), Road No - 01, Block - F, Banani.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PL Group Style Edge-to-Edge 4-Column Vertical Photo Wall */}
      <section className="border-t border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-14 text-center space-y-3">
          <p className="text-xs uppercase tracking-[0.16em] text-[#c83e07]">
            Divisions at a Glance
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.04em] font-normal">
            Core Practice Areas
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {company.disciplines.map((item) => (
            <TransitionLink
              key={item.index}
              to="/studies"
              className="group relative h-[420px] lg:h-[520px] overflow-hidden bg-black block border-r border-white/10 last:border-r-0"
            >
              <img
                src={item.image}
                alt={item.titleEn}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#dcb060] tabular-nums">
                  {item.index}
                </span>
                <h3 className="text-xl uppercase tracking-[-0.01em] font-medium">
                  {item.titleEn}
                </h3>
              </div>
            </TransitionLink>
          ))}
        </div>
      </section>

      {/* 4. EquitiFy Black (#000000) Strategy & 4-Step Architectural Quadrant */}
      <section className="py-24 lg:py-32 bg-black text-[#fbfbfb]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/12 items-end">
            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-[0.16em] text-[#c83e07] border-l-2 border-[#c83e07] pl-3">
                Development Strategy
              </span>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <h2
                data-split
                className="text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.04] tracking-[-0.04em] font-normal"
              >
                Build With Strategy, Own With Confidence.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 border-b border-white/12 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
            <div className="divide-y divide-white/12">
              {[STRATEGY_STEPS[0], STRATEGY_STEPS[2]].map((step) => (
                <div key={step.num} data-reveal className="p-8 lg:p-10 space-y-4">
                  <span className="text-xs text-[#c83e07] tabular-nums">{step.num}</span>
                  <h3 className="text-2xl lg:text-3xl tracking-[-0.03em] font-normal">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#8a8a8a] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-10 flex flex-col items-center justify-center gap-4 min-h-[280px]">
              <svg
                width="160"
                height="160"
                viewBox="0 0 160 160"
                fill="none"
                aria-hidden="true"
              >
                <ellipse cx="80" cy="44" rx="56" ry="18" stroke="#c83e07" strokeWidth="1.5" />
                <ellipse cx="80" cy="70" rx="56" ry="18" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
                <ellipse cx="80" cy="96" rx="56" ry="18" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
                <ellipse cx="80" cy="122" rx="56" ry="18" stroke="rgba(255,255,255,0.16)" strokeWidth="1.2" />
              </svg>
              <span className="text-[11px] uppercase tracking-[0.18em] text-[#dcb060]">
                4-Stage Structural Core
              </span>
            </div>

            <div className="divide-y divide-white/12">
              {[STRATEGY_STEPS[1], STRATEGY_STEPS[3]].map((step) => (
                <div key={step.num} data-reveal className="p-8 lg:p-10 space-y-4">
                  <span className="text-xs text-[#c83e07] tabular-nums">{step.num}</span>
                  <h3 className="text-2xl lg:text-3xl tracking-[-0.03em] font-normal">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#8a8a8a] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Representative Studies Horizontal Carousel (EquitiFy Cards + PL Group 1px Gold Divider) */}
      <section className="py-24 lg:py-28 bg-[#fbfbfb] border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-[0.16em] text-[#c83e07] border-l-2 border-[#c83e07] pl-3 inline-block">
                Architectural Portfolio
              </span>
              <h2 className="text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.04] tracking-[-0.04em] font-normal">
                Representative Studies
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setCarouselIdx((c) => (c - 1 + company.studies.length) % company.studies.length)
                }
                aria-label="Previous study"
                className="w-11 h-11 rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIdx((c) => (c + 1) % company.studies.length)}
                aria-label="Next study"
                className="w-11 h-11 rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((offset) => {
              const study = company.studies[(carouselIdx + offset) % company.studies.length];
              return (
                <TransitionLink
                  key={`${study.id}-${offset}`}
                  to="/studies"
                  className="group bg-white border border-[#e2e2e2] overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-black">
                    <img
                      src={study.image}
                      alt={study.titleEn}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs uppercase tracking-[0.16em] inline-flex items-center gap-1.5">
                        View Study <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#534f4d]">
                        {study.locationEn}
                      </p>
                      <h3 className="text-2xl tracking-[-0.03em] font-normal mt-1">
                        {study.titleEn}
                      </h3>
                    </div>
                    <div className="pt-3 border-t border-[#dcb060]">
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#534f4d]">
                        {study.statusEn}
                      </p>
                    </div>
                  </div>
                </TransitionLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. EquitiFy Pre-Footer Full-Bleed Conversion Banner */}
      <section className="relative py-28 lg:py-36 bg-black text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=85"
          alt="Banani architectural studio"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/70"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-8">
          <h2 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.04] tracking-[-0.04em] font-normal">
            Engineered for Today. Built for Generations.
          </h2>
          <p className="text-base text-white/80">{company.contact.address}</p>
          <div className="flex items-center justify-center gap-1">
            <TransitionLink
              to="/contact"
              className="h-[44px] px-7 rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white text-sm uppercase tracking-[0.04em] font-medium inline-flex items-center transition-colors"
            >
              Visit Banani Studio
            </TransitionLink>
            <TransitionLink
              to="/contact"
              aria-label="Contact Us"
              className="w-[44px] h-[44px] rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white inline-flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
