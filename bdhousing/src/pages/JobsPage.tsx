import { useMemo, useRef, useState } from "react";
import { ArrowUpRight, Briefcase, Search } from "lucide-react";
import { bdhousing } from "../data/bdhousing";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function JobsPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [keyword, setKeyword] = useState("");

  useMotion(rootRef);

  const filteredCategories = useMemo(() => {
    return bdhousing.jobs.categories.filter((c) => {
      if (selectedCategory !== "All" && c.name !== selectedCategory) return false;
      if (keyword.trim() && !c.name.toLowerCase().includes(keyword.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, keyword]);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#111814] pt-[76px]">
      <section className="py-16 lg:py-24 bg-[#0e1612] text-white border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[#faaa39] font-semibold">
              bdHousing Career Portal
            </p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-medium">
              {bdhousing.jobs.heading}
            </h1>
            <p className="text-base text-[#b6c2ba] leading-relaxed">{bdhousing.jobs.subtext}</p>
          </div>

          <div className="bg-white text-[#111814] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            <div className="md:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Select Job Category"
                className="w-full h-[44px] px-4 border border-[#e2e6e3] text-sm bg-white focus:outline-none focus:border-[#33a148]"
              >
                <option value="All">All 14 Job Categories</option>
                {bdhousing.jobs.categories.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-6 relative flex items-center">
              <Search className="w-4 h-4 text-[#556159] absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="What are you searching for ?"
                className="w-full h-[44px] pl-11 pr-4 border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setKeyword("");
                }}
                className="w-full h-[44px] bg-[#33a148] hover:bg-[#257e36] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#e2e6e3] pb-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#33a148] font-semibold">
                Job Categories
              </p>
              <h2 className="text-3xl font-medium tracking-[-0.03em] mt-1">
                14 Real Estate &amp; Construction Disciplines
              </h2>
            </div>
            <p className="text-sm text-[#556159]">
              3,199+ historical circulars across 1,100+ developer companies
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCategories.map((cat) => (
              <a
                key={cat.name}
                href={cat.url}
                target="_blank"
                rel="noreferrer"
                className="group p-6 bg-[#f4f6f5] border border-[#e2e6e3] hover:border-[#33a148] hover:bg-white transition-all flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <span className="w-11 h-11 bg-white border border-[#e2e6e3] flex items-center justify-center text-[#33a148] group-hover:bg-[#33a148] group-hover:text-white transition-colors">
                    <Briefcase className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-[#111814] group-hover:text-[#33a148] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#556159]">
                      Active circulars: ({cat.count}) · View on bdHousing
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#556159] group-hover:text-[#33a148] shrink-0" />
              </a>
            ))}
          </div>

          <div className="bg-[#f4f6f5] border border-[#e2e6e3] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                Jobs by Company
              </p>
              <h3 className="text-2xl font-medium tracking-[-0.02em]">
                Looking to hire for your real estate or engineering team?
              </h3>
              <p className="text-sm text-[#556159]">
                Reach verified architects, civil engineers, marketing-sales executives, and legal
                advisors across Bangladesh.
              </p>
            </div>
            <TransitionLink
              to="/contact"
              className="px-7 py-3.5 rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors shrink-0 text-center"
            >
              Post a Job Circular
            </TransitionLink>
          </div>
        </div>
      </section>
    </main>
  );
}
