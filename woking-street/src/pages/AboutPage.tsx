import { useRef } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { wokingStreet } from "../data/wokingstreet";
import { useMotion } from "../motion/useMotion";

export default function AboutPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#1a1816] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#0f2118] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#e7b848]">
            Opened {wokingStreet.opened} · {wokingStreet.banglaName}
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] font-semibold">
            {wokingStreet.tagline}
          </h1>
          <p className="text-base text-white/80 leading-relaxed">{wokingStreet.facebookBio}.</p>
        </div>
      </section>

      <section className="py-16 lg:py-24 border-b border-[#e2e4e7]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 aspect-[16/10] bg-[#f4f5f6] border border-[#e2e4e7]" data-img-reveal>
            <img
              src={wokingStreet.facebookGallery[0].image}
              onError={(e) => {
                e.currentTarget.src = wokingStreet.facebookGallery[0].fallback;
              }}
              alt="From Sukhumvit to Satmasjid — Woking Street"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6" data-reveal>
            <h2 className="text-3xl lg:text-4xl font-semibold">From Sukhumvit to Satmasjid</h2>
            <p className="text-base text-[#5a554f] leading-relaxed">
              {wokingStreet.googleDescription} Located on the 8th floor of{" "}
              {wokingStreet.location.building} ({wokingStreet.location.landmark}), Woking Street
              brings Bangkok street-food vibrancy into a calm, sunlit Dhanmondi dining space.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {wokingStreet.ratings.map((r) => (
                <div key={r.platform} className="p-5 bg-[#f4f5f6] border border-[#e2e4e7] space-y-1">
                  <p className="font-mono-spec text-xs text-[#b8441e]">{r.platform}</p>
                  <p className="text-2xl font-display font-semibold flex items-center gap-1.5">
                    <Star className="w-4 h-4 text-[#b8441e]" />
                    {r.score}
                  </p>
                  <p className="text-xs text-[#5a554f]">{r.detail}</p>
                </div>
              ))}
            </div>
            <a
              href={wokingStreet.links.dhakaTribune}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#1a1816] hover:text-[#b8441e]"
            >
              <span>Read Dhaka Tribune Feature (May 2024)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
