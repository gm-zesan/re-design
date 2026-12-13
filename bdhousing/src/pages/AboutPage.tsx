import { useRef } from "react";
import { bdhousing } from "../data/bdhousing";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function AboutPage() {
  const scope = useRef<HTMLDivElement>(null);
  useMotion(scope);

  return (
    <div ref={scope} className="pt-[76px] bg-white text-[#111814]">
      <section className="bg-[#0e1612] text-white pt-16 pb-16 border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#33a148] font-semibold mb-3">
            About bdHousing.com
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.04] tracking-[-0.03em] font-medium max-w-4xl">
            {bdhousing.headline}
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6 text-lg text-[#556159] leading-relaxed">
            <p className="text-2xl text-[#111814] font-medium leading-snug">
              {bdhousing.mission}
            </p>
            <p>{bdhousing.intro}</p>
            <p>{bdhousing.footerBio}</p>
            <div className="pt-4">
              <TransitionLink
                to="/properties"
                className="inline-flex items-center gap-2 px-7 py-4 bg-[#33a148] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#257e36] transition-colors"
              >
                Explore All Properties
              </TransitionLink>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4 self-start">
            {bdhousing.stats.map((s) => (
              <div key={s.label} className="p-7 bg-[#f4f6f5] border border-[#e2e6e3] space-y-1">
                <p className="text-4xl font-semibold text-[#33a148] tabular-nums">{s.value}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#556159]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
