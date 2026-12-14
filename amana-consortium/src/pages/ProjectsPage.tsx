import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { projects } from "../data/projects";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const DIVISIONS = ["All", "Real Estate", "EPC & Commercial", "Trading & Supply"] as const;
const STATUSES = ["All", "Ongoing", "Completed", "Active Division"] as const;

export default function ProjectsPage() {
  const [searchParams] = useSearchParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const [division, setDivision] = useState<string>(searchParams.get("division") || "All");
  const [status, setStatus] = useState<string>(searchParams.get("status") || "All");
  const [query, setQuery] = useState<string>(searchParams.get("q") || "");

  useEffect(() => {
    const d = searchParams.get("division");
    const s = searchParams.get("status");
    const q = searchParams.get("q");
    if (d) setDivision(d);
    if (s) setStatus(s);
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (division !== "All" && p.division !== division) return false;
      if (status !== "All" && p.status !== status) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q) ||
          p.client.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [division, status, query]);

  useMotion(rootRef, [division, status]);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#132538] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#132538] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#46739c]">
              Complete Portfolio · 18 Projects &amp; Divisions
            </p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-semibold">
              Real Estate, EPC &amp; Supply Divisions
            </h1>
          </div>

          <div className="bg-[#0b1520] border border-white/15 p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 relative flex items-center">
              <Search className="w-4 h-4 text-[#dd1818] absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project, Dhaka, Rajshahi, City Bank, Stone..."
                className="w-full h-[42px] pl-11 pr-4 bg-[#132538] border border-white/15 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#dd1818]"
              />
            </div>

            <div className="md:col-span-5 flex flex-wrap gap-2">
              {DIVISIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDivision(d)}
                  className={`px-3.5 h-[38px] text-xs uppercase tracking-[0.12em] font-semibold border transition-colors cursor-pointer ${
                    division === d
                      ? "bg-[#dd1818] border-[#dd1818] text-white"
                      : "bg-transparent border-white/20 text-white/80 hover:border-white"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="md:col-span-2">
              <select
                aria-label="Filter by status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-[40px] px-3 bg-[#132538] border border-white/20 text-xs text-white focus:outline-none"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s === "All" ? "All Statuses" : s}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#f5f7f9]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          <p className="font-mono-spec text-xs uppercase tracking-[0.16em] text-[#4a5a6a]">
            Showing {filtered.length} Verified Entries
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((item) => (
              <TransitionLink
                key={item.slug}
                to={`/projects/${item.slug}`}
                className="group bg-white border border-[#dde3ea] hover:border-[#132538] transition-colors flex flex-col overflow-hidden"
              >
                <div className="aspect-[16/10] bg-[#dde3ea] overflow-hidden relative" data-img-reveal>
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#132538] text-white font-mono-spec text-[10px] uppercase tracking-[0.14em]">
                    {item.status}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono-spec text-[11px] uppercase tracking-[0.14em] text-[#dd1818]">
                      {item.division} · {item.type}
                    </p>
                    <h2 className="text-xl font-semibold tracking-tight group-hover:text-[#dd1818] transition-colors">
                      {item.name}
                    </h2>
                    <p className="text-xs text-[#4a5a6a] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#46739c]" />
                      <span>{item.location}</span>
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#dde3ea] flex items-center justify-between text-xs">
                    <span className="font-mono-spec text-[#132538]">{item.areaOrSize}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#132538] group-hover:text-[#dd1818]">
                      Specs <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
