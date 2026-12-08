import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { tourgullBrand, type PackageCategory } from "../data/tourgull";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import PackageCard from "../components/PackageCard";

export default function ExplorePage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [searchParams] = useSearchParams();

  const initialCat = searchParams.get("category") ?? "All";
  const initialQuery = searchParams.get("q") ?? "";

  const [category, setCategory] = useState<string>(initialCat);
  const [query, setQuery] = useState<string>(initialQuery);

  useMotion(rootRef, [category, query]);

  const categories: Array<"All" | PackageCategory> = [
    "All",
    "Tours",
    "Offers",
    "Activities",
    "Trip Plans",
  ];

  const filtered = useMemo(() => {
    return tourgullBrand.packages.filter((item) => {
      if (category !== "All" && categories.includes(category as PackageCategory)) {
        if (item.category !== category) return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, query]);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-10 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
          {t("Explore Tourgull", "ট্যুরগাল এক্সপ্লোর করুন")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-light tracking-[-0.03em]">
          {t("Tours, Offers & Activities", "ট্যুর, অফার ও অ্যাক্টিভিটি")}
        </h1>

        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`h-10 px-4 border text-[13px] uppercase tracking-[0.1em] transition-colors ${
                  category === cat
                    ? "bg-ink text-surface border-ink"
                    : "border-[var(--line)] text-ink hover:border-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Filter by destination or title...", "গন্তব্য বা নাম লিখুন...")}
            className="h-10 px-4 border border-[var(--line)] bg-surface text-[14px] w-full md:w-72"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        {filtered.length === 0 ? (
          <div className="py-16 text-center border border-[var(--line)] bg-surface">
            <p className="text-lg text-mute">
              {t("No packages match your search.", "কোনো প্যাকেজ পাওয়া যায়নি।")}
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setQuery("");
              }}
              className="mt-4 btn h-10 px-5 bg-ink text-surface text-sm"
            >
              {t("Reset Filters", "ফিল্টার রিসেট করুন")}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item) => (
              <PackageCard key={item.slug} item={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
