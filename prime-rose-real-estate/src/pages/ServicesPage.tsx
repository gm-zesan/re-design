import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { primerose } from "../data/primerose";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function ServicesPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#142a4f] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#142a4f] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#9e1b32]">
            Prime Rose Capabilities
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] font-semibold">
            Services &amp; Scope of Work
          </h1>
          <p className="text-base text-white/80 leading-relaxed">
            {primerose.tagline} — integrated real estate development, combined land &amp;
            construction packages, government contracting, and bespoke interior design.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#f6f7f9]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          {primerose.services.map((srv) => (
            <div
              key={srv.code}
              data-reveal
              className="bg-white border border-[#dde2ea] grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              <div className="lg:col-span-5 aspect-[16/10] bg-[#dde2ea]" data-img-reveal>
                <img
                  src={srv.image}
                  alt={srv.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="font-mono-spec text-xs text-[#9e1b32]">{srv.code}</span>
                  <h2 className="text-3xl font-semibold">{srv.title}</h2>
                  <p className="text-base text-[#4e5d73] leading-relaxed">{srv.summary}</p>
                </div>
                <div>
                  <TransitionLink
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-semibold text-[#142a4f] hover:text-[#9e1b32]"
                  >
                    <span>Discuss This Service</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </TransitionLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
