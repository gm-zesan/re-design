import { useRef } from "react";
import { amana } from "../data/amana";
import { useMotion } from "../motion/useMotion";

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#132538] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#132538] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#46739c]">
            {amana.parentGroup} · Est. {amana.established}
          </p>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-semibold">
            About Amana Consortium Limited
          </h1>
        </div>
      </section>

      <section className="py-20 border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10] bg-[#f5f7f9] border border-[#dde3ea]" data-img-reveal>
            <img
              src={amana.assets.aboutImage}
              alt="Amana Consortium Limited"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-6" data-reveal>
            <h2 className="text-3xl font-semibold tracking-tight">{amana.whoWeAre.headline}</h2>
            <p className="text-base text-[#4a5a6a] leading-relaxed">{amana.whoWeAre.lead}</p>
            <p className="text-sm text-[#4a5a6a] leading-relaxed">{amana.whoWeAre.extended}</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#f5f7f9] border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {amana.pillars.map((pillar) => (
            <div key={pillar.code} data-reveal className="bg-white border border-[#dde3ea] p-8 space-y-4">
              <span className="font-mono-spec text-xs text-[#dd1818]">{pillar.code}</span>
              <h2 className="text-2xl font-semibold">{pillar.title}</h2>
              <ul className="space-y-2.5 text-sm text-[#4a5a6a] leading-relaxed">
                {pillar.bullets.map((b) => (
                  <li key={b} className="pb-2 border-b border-[#dde3ea] last:border-b-0">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#dd1818]">
              Group Ecosystem
            </p>
            <h2 className="text-3xl lg:text-4xl font-semibold tracking-tight">Sister Concerns</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amana.sisterConcerns.map((sc) => (
              <div key={sc.code} data-reveal className="p-7 bg-[#f5f7f9] border border-[#dde3ea] space-y-3">
                <span className="font-mono-spec text-xs text-[#dd1818]">{sc.code}</span>
                <h3 className="text-lg font-semibold">{sc.name}</h3>
                <p className="text-sm text-[#4a5a6a] leading-relaxed">{sc.focus}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#132538] text-white p-8 md:p-12 space-y-4" data-reveal>
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#46739c]">
              Philosophy
            </p>
            <p className="text-xl md:text-2xl font-display leading-snug max-w-4xl">
              {amana.philosophy}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
