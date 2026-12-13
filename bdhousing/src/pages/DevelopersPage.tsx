import { useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { bdhousing } from "../data/bdhousing";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function DevelopersPage() {
  const scope = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<"All" | "Platinum" | "Gold" | "Basic">("All");
  const [query, setQuery] = useState("");

  useMotion(scope, [tier]);

  const filterList = (list: typeof bdhousing.developerTiers.platinum) => {
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter((d) => d.name.toLowerCase().includes(q));
  };

  const platinum = useMemo(() => filterList(bdhousing.developerTiers.platinum), [query]);
  const gold = useMemo(() => filterList(bdhousing.developerTiers.gold), [query]);
  const basic = useMemo(() => filterList(bdhousing.developerTiers.basic), [query]);

  const renderTierSection = (
    title: string,
    badge: string,
    items: typeof bdhousing.developerTiers.platinum
  ) => {
    if (items.length === 0) return null;
    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#e2e6e3] pb-5">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#33a148] font-semibold">
              {badge}
            </p>
            <h2 className="text-2xl lg:text-3xl font-medium tracking-[-0.02em] mt-1">{title}</h2>
          </div>
          <span className="text-xs uppercase tracking-[0.14em] text-[#556159] tabular-nums">
            {items.length} Verified Members
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((dev) => (
            <div
              key={dev.name}
              data-reveal
              className="p-7 bg-[#f4f6f5] border border-[#e2e6e3] hover:border-[#33a148] transition-colors flex flex-col items-center justify-between gap-5 text-center"
            >
              <div className="h-24 w-full bg-white border border-[#e2e6e3] flex items-center justify-center p-3">
                <img
                  src={dev.logo}
                  alt={dev.name}
                  loading="lazy"
                  className="max-h-16 w-auto object-contain"
                />
              </div>
              <div className="space-y-3 w-full">
                <h3 className="text-base font-medium leading-snug">{dev.name}</h3>
                <div className="flex items-center justify-center gap-4 pt-2 border-t border-[#e2e6e3]">
                  <TransitionLink
                    to={`/properties?q=${encodeURIComponent(dev.name.split(" ")[0])}`}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[#33a148] font-semibold"
                  >
                    <span>Listings</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </TransitionLink>
                  <a
                    href={dev.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[#556159] hover:text-[#111814] font-medium"
                  >
                    <span>Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div ref={scope} className="pt-[76px] bg-white text-[#111814]">
      <section className="bg-[#0e1612] text-white pt-16 pb-16 border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[#faaa39] font-semibold">
            150+ Partner Builders
          </p>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-medium max-w-4xl">
            {bdhousing.developerTiers.headline}
          </h1>
          <p className="text-sm md:text-base text-[#b6c2ba] leading-relaxed max-w-4xl">
            {bdhousing.developerTiers.intro}
          </p>

          <div className="pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {(["All", "Platinum", "Gold", "Basic"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTier(t)}
                  className={`px-5 h-[40px] text-xs uppercase tracking-[0.14em] font-semibold border transition-colors cursor-pointer ${
                    tier === t
                      ? "bg-[#33a148] border-[#33a148] text-white"
                      : "bg-white/10 border-white/15 text-white/85 hover:bg-white/15"
                  }`}
                >
                  {t === "All" ? "All Tiers" : `${t} Members`}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#faaa39] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search developer company..."
                className="w-full h-[40px] pl-10 pr-4 bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#33a148]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-20">
          {(tier === "All" || tier === "Platinum") &&
            renderTierSection("Our Platinum Members", "Tier 01 · Platinum", platinum)}
          {(tier === "All" || tier === "Gold") &&
            renderTierSection("Our Gold Members", "Tier 02 · Gold", gold)}
          {(tier === "All" || tier === "Basic") &&
            renderTierSection("Our Basic Members", "Tier 03 · Basic", basic)}
        </div>
      </section>
    </div>
  );
}
