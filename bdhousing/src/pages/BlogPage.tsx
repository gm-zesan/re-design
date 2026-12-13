import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, MessageSquare, Search } from "lucide-react";
import { bdhousing } from "../data/bdhousing";
import { properties } from "../data/properties";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function BlogPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialLang = searchParams.get("lang") === "bn" ? "bn" : "en";
  const [lang, setLang] = useState<"en" | "bn">(initialLang);
  const [keyword, setKeyword] = useState("");

  useMotion(rootRef, [lang]);

  const switchLang = (next: "en" | "bn") => {
    setLang(next);
    setSearchParams(next === "bn" ? { lang: "bn" } : {});
  };

  const articles = useMemo(() => {
    const list = lang === "bn" ? bdhousing.blogsBn : bdhousing.blogsEn;
    if (!keyword.trim()) return list;
    const q = keyword.toLowerCase();
    return list.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [lang, keyword]);

  const categories = lang === "bn" ? bdhousing.newsCategoriesBn : bdhousing.newsCategoriesEn;
  const recentlyAdded = properties.slice(0, 4);

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#111814] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#0e1612] text-white border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#faaa39] font-semibold">
              bdHousing Editorial &amp; Legal Guides
            </p>
            <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-medium">
              {lang === "bn"
                ? "রিয়েল এস্টেট ইন্ডাস্ট্রির সর্বশেষ আপডেট"
                : "Real Estate News & Market Intelligence"}
            </h1>
            <p className="text-base text-[#b6c2ba] leading-relaxed">
              {lang === "bn"
                ? "ফ্ল্যাট ও জমি কেনার নিয়ম, রেজিস্ট্রেশন প্রক্রিয়া, জমি-জমার পরিমাপ এবং বাড়িওয়ালা-ভাড়াটিয়ার অধিকার সম্পর্কিত বাংলা গাইড।"
                : "Stamp duty updates, Dhaka neighborhood insights, REHAB fair coverage, and practical advice for buyers and sellers."}
            </p>
          </div>

          <div className="inline-flex bg-white/10 p-1 border border-white/15 shrink-0">
            <button
              type="button"
              onClick={() => switchLang("en")}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer ${
                lang === "en" ? "bg-[#33a148] text-white" : "text-white/80 hover:text-white"
              }`}
            >
              English News
            </button>
            <button
              type="button"
              onClick={() => switchLang("bn")}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer ${
                lang === "bn" ? "bg-[#33a148] text-white" : "text-white/80 hover:text-white"
              }`}
            >
              বাংলা নিউজ (Bangla)
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Articles Column */}
          <div className="lg:col-span-8 space-y-10">
            {articles.length === 0 ? (
              <div className="p-12 bg-[#f4f6f5] border border-[#e2e6e3] text-center space-y-3">
                <p className="text-base font-medium">No articles matched your search.</p>
                <button
                  type="button"
                  onClick={() => setKeyword("")}
                  className="px-5 py-2 rounded-[99px] bg-[#33a148] text-white text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            ) : (
              articles.map((article) => (
                <article
                  key={article.id}
                  className="border border-[#e2e6e3] bg-white overflow-hidden group"
                >
                  <div className="aspect-[16/9] bg-[#f4f6f5] overflow-hidden relative" data-img-reveal>
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-4 px-3.5 py-1.5 bg-[#33a148] text-white text-xs font-semibold uppercase tracking-[0.12em]">
                      {article.dateBadge}
                    </span>
                  </div>

                  <div className="p-7 md:p-9 space-y-4">
                    <div className="flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.14em] text-[#556159]">
                      <span>{article.postedOn}</span>
                      <span>•</span>
                      <span className="text-[#33a148] font-semibold">{article.category}</span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare className="w-3.5 h-3.5" />
                        {article.comments}
                      </span>
                    </div>

                    <h2 className="text-2xl lg:text-3xl font-medium tracking-[-0.02em] leading-tight">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[#33a148] transition-colors"
                      >
                        {article.title}
                      </a>
                    </h2>

                    <p className="text-sm md:text-base text-[#556159] leading-relaxed">
                      {article.excerpt}
                    </p>

                    <div className="pt-2">
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] font-semibold text-[#111814] hover:text-[#33a148]"
                      >
                        <span>{lang === "bn" ? "বিস্তারিত পড়ুন" : "Read Full Article"}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Search Box */}
            <div className="bg-[#f4f6f5] border border-[#e2e6e3] p-6 space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                {lang === "bn" ? "খুঁজুন" : "Search Articles"}
              </p>
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-[#556159] absolute left-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder={lang === "bn" ? "Enter keywords ..." : "Enter keywords ..."}
                  className="w-full h-[42px] pl-10 pr-4 bg-white border border-[#e2e6e3] text-sm focus:outline-none focus:border-[#33a148]"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="bg-[#f4f6f5] border border-[#e2e6e3] p-6 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                {lang === "bn" ? "নিউজ ক্যাটাগরি" : "News Category"}
              </h3>
              <ul className="divide-y divide-[#e2e6e3]">
                {categories.map((cat) => (
                  <li key={cat.name}>
                    <a
                      href={cat.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between py-2.5 text-sm text-[#111814] hover:text-[#33a148] transition-colors"
                    >
                      <span>{cat.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recently Added Properties */}
            <div className="bg-[#f4f6f5] border border-[#e2e6e3] p-6 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                Recently Added
              </h3>
              <div className="space-y-4">
                {recentlyAdded.map((item) => (
                  <TransitionLink
                    key={item.id}
                    to={`/properties/${item.id}`}
                    className="flex gap-3.5 bg-white p-3 border border-[#e2e6e3] hover:border-[#33a148] transition-colors"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-20 h-16 object-cover shrink-0 bg-[#f4f6f5]"
                    />
                    <div className="min-w-0 space-y-1">
                      <span className="inline-block text-[10px] uppercase tracking-[0.12em] font-semibold text-[#33a148]">
                        {item.purpose}
                      </span>
                      <p className="text-xs font-semibold text-[#111814] truncate">{item.title}</p>
                      <p className="text-[11px] text-[#556159] truncate">{item.location}</p>
                      <p className="text-xs font-semibold text-[#33a148]">{item.priceLabel}</p>
                    </div>
                  </TransitionLink>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
