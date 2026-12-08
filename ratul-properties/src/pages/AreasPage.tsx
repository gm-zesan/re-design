import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";
import { AREAS } from "../data/company";
import { PROPERTIES } from "../data/properties";

export default function AreasPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  const countForArea = (name: string) => {
    const n = name.toLowerCase();
    return PROPERTIES.filter(
      (p) =>
        p.location.toLowerCase().includes(n) ||
        p.title.toLowerCase().includes(n)
    ).length;
  };

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Neighborhood Directory
        </p>
        <h1 data-split className="mt-3 font-display text-title font-light">
          Area Guides
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] text-mute">
          Explore active residential, commercial, and land opportunities across
          prime neighborhoods in Dhaka, Narayanganj, and Chattogram.
        </p>

        <div className="mt-12 border-t border-ink/15">
          {AREAS.map((area) => {
            const count = countForArea(area.name);
            return (
              <TransitionLink
                key={area.name}
                to={`/properties?q=${encodeURIComponent(area.name)}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-7 border-b border-ink/15 items-center hover:bg-surface/60 px-2 transition-colors"
              >
                <span className="md:col-span-2 text-[12px] uppercase tracking-[0.12em] text-mute">
                  {area.city}
                </span>
                <h2 className="md:col-span-4 font-display text-3xl font-normal">
                  {area.name}
                </h2>
                <p className="md:col-span-4 text-[15px] text-mute">
                  {area.label}
                </p>
                <div className="md:col-span-2 flex items-center justify-between md:justify-end gap-3 text-[14px] tabular-nums">
                  <span>{count} listings</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-mute group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </div>
              </TransitionLink>
            );
          })}
        </div>
      </section>
    </main>
  );
}
