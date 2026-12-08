import { useRef } from "react";
import { useMotion } from "../motion/useMotion";
import PropertyCard from "../components/PropertyCard";
import { PROPERTIES } from "../data/properties";
import { FAIR_STATS } from "../data/company";

export default function FairPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  const latest = PROPERTIES.slice(-6).reverse();
  const offers = PROPERTIES.slice(0, 6);

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Online Property Fair
        </p>
        <h1 data-split className="mt-3 font-display text-title font-light">
          Ratul Property Fair
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] text-mute">
          Explore latest arrivals, special-offer residential apartments, and
          ready commercial spaces curated for the Ratul Properties showcase.
        </p>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-ink/15 py-10 gap-8">
          {FAIR_STATS.map((st) => (
            <div key={st.label} className="border-l border-ink/15 pl-6">
              <p className="font-display text-5xl md:text-6xl font-light tabular-nums">
                <span data-count={st.value}>{st.value}</span>
                <span>{st.suffix}</span>
              </p>
              <p className="mt-2 text-[12px] uppercase tracking-[0.12em] text-mute">
                {st.label}
              </p>
            </div>
          ))}
        </div>

        {/* Latest Properties */}
        <div className="mt-16">
          <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
            01 · Latest Additions
          </p>
          <h2 className="mt-2 font-display text-statement font-light mb-10">
            Latest Properties
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {latest.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>

        {/* Special Offers */}
        <div className="mt-20 pt-16 border-t border-ink/15">
          <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
            02 · Special Offers
          </p>
          <h2 className="mt-2 font-display text-statement font-light mb-10">
            Offers &amp; Featured Properties
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {offers.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
