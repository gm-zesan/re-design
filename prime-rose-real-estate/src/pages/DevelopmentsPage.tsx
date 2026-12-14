import { useRef } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { primerose } from "../data/primerose";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function DevelopmentsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#142a4f] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#142a4f] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#9e1b32]">
            Developments &amp; Advisory
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] font-semibold">
            Prime MRJS Tower &amp; Residential Portfolio
          </h1>
          <p className="text-base text-white/80 leading-relaxed">
            {primerose.pillarsTag} — residential apartment developments, Dhaka Cantonment flat
            advisory, and turnkey interior architecture.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#f6f7f9]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
          {primerose.developments.map((dev) => (
            <article
              key={dev.slug}
              data-reveal
              className="bg-white border border-[#dde2ea] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#dde2ea] relative" data-img-reveal>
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
                  <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#9e1b32]">
                    {dev.category}
                  </p>
                  <h2 className="text-2xl font-semibold">{dev.name}</h2>
                  <p className="text-xs text-[#4e5d73] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#9e1b32]" />
                    <span>{dev.location}</span>
                  </p>
                  <p className="text-sm text-[#4e5d73] leading-relaxed pt-2">{dev.summary}</p>
                </div>

                <div className="pt-4 border-t border-[#dde2ea] flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {dev.specs.map((sp) => (
                      <span
                        key={sp}
                        className="font-mono-spec text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 bg-[#f6f7f9] border border-[#dde2ea]"
                      >
                        {sp}
                      </span>
                    ))}
                  </div>
                  <TransitionLink
                    to="/contact"
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] font-semibold text-[#142a4f] hover:text-[#9e1b32] shrink-0 ml-2"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </TransitionLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
