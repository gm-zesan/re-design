import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { company } from "../data/company";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

type Filter = "all" | "residential" | "commercial" | "structural";

export default function StudiesPage() {
  const scope = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("all");

  useMotion(scope, [filter]);

  const visible =
    filter === "all"
      ? company.studies
      : company.studies.filter((s) => s.category === filter);

  return (
    <div ref={scope} className="pt-[78px] bg-[#fbfbfb] text-black">
      <section className="bg-black text-white pt-16 pb-16 border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p
            data-hero-reveal
            className="text-xs uppercase tracking-[0.18em] text-[#c83e07] mb-4"
          >
            Architectural Portfolio
          </p>
          <h1
            data-hero-split
            className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.04em] font-normal max-w-4xl"
          >
            Structural &amp; Spatial Studies
          </h1>
          <p data-hero-reveal className="mt-4 max-w-2xl text-base text-[#8a8a8a]">
            Live project records for Smart Structure &amp; Development Ltd are compiled during Banani
            consultations.
          </p>

          <div className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All Plates" },
                  { id: "residential", label: "Residential" },
                  { id: "commercial", label: "Commercial" },
                  { id: "structural", label: "Structural" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-[99px] text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    filter === tab.id
                      ? "bg-[#c83e07] border-[#c83e07] text-white"
                      : "border-white/20 text-[#8a8a8a] hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="text-xs uppercase tracking-[0.14em] text-[#dcb060] tabular-nums">
              {visible.length} {visible.length === 1 ? "Plate" : "Plates"}
            </span>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {visible.map((study) => (
            <article
              key={study.id}
              data-reveal
              className="group bg-white border border-[#e2e2e2] overflow-hidden flex flex-col"
            >
              <div data-img-reveal className="relative aspect-[4/3] overflow-hidden bg-black">
                <img
                  src={study.image}
                  alt={study.titleEn}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#534f4d]">
                      {study.locationEn}
                    </p>
                    <h2 className="text-2xl lg:text-3xl tracking-[-0.03em] font-normal mt-1">
                      {study.titleEn}
                    </h2>
                  </div>
                  <TransitionLink
                    to="/contact"
                    aria-label="Inquire"
                    className="w-10 h-10 rounded-[99px] border border-[#e2e2e2] flex items-center justify-center hover:bg-[#c83e07] hover:border-[#c83e07] hover:text-white transition-colors shrink-0"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </TransitionLink>
                </div>
                <div className="pt-3 border-t border-[#dcb060]">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#534f4d]">
                    {study.statusEn}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
