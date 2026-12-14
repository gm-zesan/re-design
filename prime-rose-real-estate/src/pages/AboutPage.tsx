import { useRef } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { primerose } from "../data/primerose";
import { useMotion } from "../motion/useMotion";

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#142a4f] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#142a4f] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#9e1b32]">
            Company Profile
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] font-semibold">
            {primerose.name}
          </h1>
          <p className="text-base text-white/80 leading-relaxed">
            {primerose.tagline} · {primerose.subTagline}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6" data-reveal>
            <h2 className="text-3xl lg:text-4xl font-semibold">
              Modern Living, Prime Location &amp; Affordable Pricing
            </h2>
            <p className="text-base text-[#4e5d73] leading-relaxed">
              Operating from {primerose.contact.address}, Prime Rose Real Estate Ltd. serves
              homebuyers, landowners, and institutional clients across Dhaka with transparent
              documentation and reliable execution.
            </p>
            <div className="p-6 bg-[#f6f7f9] border border-[#dde2ea] space-y-2">
              <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#9e1b32]">
                Primary Contact Person
              </p>
              <p className="text-xl font-semibold">{primerose.contactPerson}</p>
              <p className="text-sm text-[#4e5d73]">{primerose.contact.hours}</p>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-7 bg-[#f6f7f9] border border-[#dde2ea] space-y-2">
              <Star className="w-5 h-5 text-[#9e1b32]" />
              <p className="text-3xl font-display font-semibold">{primerose.rating.score}</p>
              <p className="text-xs font-mono-spec text-[#4e5d73]">
                Verified {primerose.rating.reviews}
              </p>
            </div>

            <div className="p-7 bg-[#f6f7f9] border border-[#dde2ea] space-y-2">
              <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#9e1b32]">
                Community
              </p>
              <p className="text-3xl font-display font-semibold">
                {primerose.socialStats.facebookFollowers}
              </p>
              <a
                href={primerose.contact.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#142a4f] hover:text-[#9e1b32]"
              >
                <span>Facebook Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="sm:col-span-2 p-7 bg-[#142a4f] text-white space-y-3">
              <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#9e1b32]">
                BDTradeInfo Directory Record
              </p>
              <p className="text-sm text-white/80">
                Listed under Real Estate Firms / Developers ({primerose.socialStats.bdTradeViews}).
              </p>
              <a
                href={primerose.contact.bdTradeInfoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-white hover:text-[#9e1b32]"
              >
                <span>View Directory Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
