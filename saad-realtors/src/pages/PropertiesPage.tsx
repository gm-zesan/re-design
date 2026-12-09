import { useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { properties } from "../data/properties";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const PER_PAGE = 9;

export default function PropertiesPage() {
  const { t } = useLang();
  const [searchParams] = useSearchParams();
  const scope = useRef<HTMLDivElement>(null);

  const [status, setStatus] = useState<string>(searchParams.get("status") || "All");
  const [district, setDistrict] = useState<string>(searchParams.get("district") || "All");
  const [category, setCategory] = useState<string>(searchParams.get("category") || "All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return properties.filter((item) => {
      if (status !== "All" && item.status !== status) return false;
      if (district !== "All" && item.district !== district) return false;
      if (category !== "All" && item.category !== category) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${item.id} ${item.title} ${item.location} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [status, district, category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  useMotion(scope, [status, district, category, query, currentPage]);

  return (
    <div ref={scope} className="pt-[78px] bg-[var(--bg-paper)] text-[var(--ink-navy)]">
      {/* Navy Header */}
      <section className="bg-[var(--bg-navy)] text-[var(--ink-light)] pt-14 pb-16 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <p
            data-hero-reveal
            className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4"
          >
            {t("Complete Property Inventory", "সম্পূর্ণ প্রপার্টি তালিকা")}
          </p>
          <h1
            data-hero-split
            className="font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] max-w-4xl"
          >
            {t(
              <>
                All <span className="italic text-[var(--accent-gold)]">Verified</span> Spaces Across Dhaka.
              </>,
              <>
                ঢাকার সকল <span className="italic text-[var(--accent-gold)]">যাচাইকৃত</span> প্রপার্টি।
              </>
            )}
          </h1>

          {/* Filter Controls */}
          <div className="mt-10 p-5 md:p-6 bg-[var(--bg-navy-elevated)] border border-[var(--border-dark)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="lg:col-span-2 relative">
              <Search className="w-4 h-4 text-[var(--accent-gold)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={t("Search ID, road, or keyword...", "আইডি, রোড বা কীওয়ার্ড লিখুন...")}
                className="w-full pl-10 pr-4 py-3 bg-[var(--bg-navy)] border border-[var(--border-dark)] text-sm text-[var(--ink-light)] focus:outline-none focus:border-[var(--accent-gold)]"
              />
            </div>

            <select
              aria-label="Filter by status"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="px-4 py-3 bg-[var(--bg-navy)] border border-[var(--border-dark)] text-sm text-[var(--ink-light)]"
            >
              <option value="All">{t("All Statuses", "সকল অবস্থা")}</option>
              <option value="For Rent">For Rent</option>
              <option value="For Sale">For Sale</option>
            </select>

            <select
              aria-label="Filter by location"
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                setPage(1);
              }}
              className="px-4 py-3 bg-[var(--bg-navy)] border border-[var(--border-dark)] text-sm text-[var(--ink-light)]"
            >
              <option value="All">{t("All Locations", "সকল এলাকা")}</option>
              <option value="Banani">Banani</option>
              <option value="Gulshan">Gulshan</option>
              <option value="Baridhara">Baridhara</option>
              <option value="Tejgaon">Tejgaon</option>
            </select>

            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setPage(1);
              }}
              className="px-4 py-3 bg-[var(--bg-navy)] border border-[var(--border-dark)] text-sm text-[var(--ink-light)]"
            >
              <option value="All">{t("All Types", "সকল ধরন")}</option>
              <option value="Commercial">Commercial</option>
              <option value="Residential">Residential</option>
            </select>
          </div>
        </div>
      </section>

      {/* Listings Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <div className="pb-6 mb-10 border-b border-[var(--border-light)] flex items-center justify-between gap-4">
            <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
              {t(
                `Showing ${visible.length} of ${filtered.length} properties`,
                `${filtered.length}টির মধ্যে ${visible.length}টি প্রপার্টি`
              )}
            </span>
            {(status !== "All" || district !== "All" || category !== "All" || query) && (
              <button
                type="button"
                onClick={() => {
                  setStatus("All");
                  setDistrict("All");
                  setCategory("All");
                  setQuery("");
                  setPage(1);
                }}
                className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent-gold-deep)] underline"
              >
                {t("Reset Filters", "রিসেট করুন")}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visible.map((item) => (
              <TransitionLink
                key={item.id}
                to={`/properties/${item.slug}`}
                className="group bg-white border border-[var(--border-light)] overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-navy)]">
                  <img
                    src={item.thumb}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-[var(--bg-navy)] text-[var(--accent-gold)] font-mono-tech text-[10px] uppercase tracking-[0.18em]">
                      ID {item.id}
                    </span>
                    <span className="px-2.5 py-1 bg-[var(--bg-paper)] text-[var(--ink-navy)] font-mono-tech text-[10px] uppercase tracking-[0.18em]">
                      {item.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold-deep)] mb-1">
                      {item.location} · {item.areaSqft.toLocaleString()} Sqft · Floor: {item.floor}
                    </p>
                    <h2 className="font-serif text-2xl leading-snug group-hover:text-[var(--accent-gold-deep)] transition-colors">
                      {item.title}
                    </h2>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-light)] flex items-center justify-between">
                    <div>
                      <p className="font-serif text-xl">{item.priceLabel}</p>
                      {item.ratePerSqft && (
                        <p className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                          {item.ratePerSqft}
                        </p>
                      )}
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--accent-gold-deep)]" />
                  </div>
                </div>
              </TransitionLink>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-14 pt-8 border-t border-[var(--border-light)] flex items-center justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPage(p);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`w-10 h-10 font-mono-tech text-xs border transition-colors ${
                    p === currentPage
                      ? "bg-[var(--bg-navy)] border-[var(--bg-navy)] text-[var(--ink-light)]"
                      : "border-[var(--border-light)] text-[var(--ink-muted)] hover:border-[var(--ink-navy)]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
