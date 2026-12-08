import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

type Category = "all" | "residential" | "land";

interface StudyItem {
  id: string;
  index: string;
  category: "residential" | "land";
  titleEn: string;
  titleBn: string;
  locationEn: string;
  locationBn: string;
  scopeEn: string;
  scopeBn: string;
  image: string;
}

const STUDIES: StudyItem[] = [
  {
    id: "study-01",
    index: "01",
    category: "residential",
    titleEn: "Urban Residence Architecture",
    titleBn: "নগর আবাসিক স্থাপত্য",
    locationEn: "Banani / North Dhaka Corridor",
    locationBn: "বনানী / উত্তর ঢাকা করিডোর",
    scopeEn: "Representative Study · Client Catalog Pending",
    scopeBn: "প্রতিনিধিত্বমূলক স্টাডি · ক্লায়েন্ট ক্যাটালগ অপেক্ষমাণ",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "study-02",
    index: "02",
    category: "residential",
    titleEn: "Daylight-First Apartment Massing",
    titleBn: "প্রাকৃতিক আলো-কেন্দ্রিক অ্যাপার্টমেন্ট",
    locationEn: "Dhaka Metropolitan Context",
    locationBn: "ঢাকা মেট্রোপলিটন পরিসর",
    scopeEn: "Representative Study · Client Catalog Pending",
    scopeBn: "প্রতিনিধিত্বমূলক স্টাডি · ক্লায়েন্ট ক্যাটালগ অপেক্ষমাণ",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "study-03",
    index: "03",
    category: "land",
    titleEn: "Shared Land & Plot Structuring",
    titleBn: "যৌথ ভূমি ও প্লট কাঠামো",
    locationEn: "Greater Dhaka Growth Zones",
    locationBn: "বৃহত্তর ঢাকা উন্নয়ন অঞ্চল",
    scopeEn: "Representative Study · Client Catalog Pending",
    scopeBn: "প্রতিনিধিত্বমূলক স্টাডি · ক্লায়েন্ট ক্যাটালগ অপেক্ষমাণ",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85",
  },
  {
    id: "study-04",
    index: "04",
    category: "residential",
    titleEn: "Quiet Interior & Threshold Craft",
    titleBn: "শান্ত অভ্যন্তরীণ ও প্রবেশপথ নকশা",
    locationEn: "Private Residential Commissions",
    locationBn: "ব্যক্তিগত আবাসিক প্রকল্প",
    scopeEn: "Representative Study · Client Catalog Pending",
    scopeBn: "প্রতিনিধিত্বমূলক স্টাডি · ক্লায়েন্ট ক্যাটালগ অপেক্ষমাণ",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
  },
];

export default function PortfolioPage() {
  const { t } = useLang();
  const scope = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Category>("all");

  useMotion(scope, [filter]);

  const visible =
    filter === "all" ? STUDIES : STUDIES.filter((item) => item.category === filter);

  return (
    <div
      ref={scope}
      className="pt-[76px] bg-[var(--bg-obsidian)] text-[var(--ink-light)]"
    >
      {/* Editorial Header */}
      <section className="pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-3xl">
              <p
                data-hero-reveal
                className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent)] mb-5"
              >
                {t("Architectural Dossier", "স্থাপত্য ডসিয়ার")}
              </p>
              <h1
                data-hero-split
                className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] tracking-[-0.02em]"
              >
                {t(
                  <>
                    Representative <span className="italic text-[var(--accent)]">Studies</span> &amp; Development Scope.
                  </>,
                  <>
                    প্রতিনিধিত্বমূলক <span className="italic text-[var(--accent)]">স্টাডি</span> ও উন্নয়ন পরিসর।
                  </>
                )}
              </h1>
            </div>

            <p
              data-hero-reveal
              className="max-w-md text-sm md:text-base text-[var(--ink-light-muted)] leading-relaxed"
            >
              {t(
                "EHL — Executive Homes Limited presents live project specifications directly during private consultations. The architectural plates below illustrate our residential and shared-land direction.",
                "ইএইচএল — এক্সিকিউটিভ হোমস লিমিটেড সরাসরি পরামর্শের সময় চলমান প্রকল্পের বিবরণ উপস্থাপন করে। নিচের প্লেটগুলো আমাদের আবাসিক ও যৌথ ভূমি দিকনির্দেশনা তুলে ধরে।"
              )}
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mt-12 pt-8 border-t border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3">
              {(
                [
                  { id: "all", en: "All Studies", bn: "সকল স্টাডি" },
                  { id: "residential", en: "Residential Housing", bn: "আবাসিক ভবন" },
                  { id: "land", en: "Shared Land & Plots", bn: "যৌথ ভূমি ও প্লট" },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-5 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] border transition-colors ${
                      active
                        ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--bg-obsidian)] font-semibold"
                        : "border-[var(--border-dark)] text-[var(--ink-light-muted)] hover:text-[var(--ink-light)] hover:border-[var(--ink-light-muted)]"
                    }`}
                  >
                    {t(tab.en, tab.bn)}
                  </button>
                );
              })}
            </div>

            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-light-muted)]">
              {t(
                `${visible.length} ${visible.length === 1 ? "Architectural Plate" : "Architectural Plates"}`,
                `${visible.length}টি স্থাপত্য প্লেট`
              )}
            </span>
          </div>
        </div>
      </section>

      {/* Asymmetric Architectural Plates */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
            {visible.map((study, idx) => (
              <article
                key={study.id}
                data-reveal
                className={`group flex flex-col ${idx % 2 === 1 ? "md:mt-14" : ""}`}
              >
                <div
                  data-img-reveal
                  className="relative aspect-[4/3] overflow-hidden bg-[var(--bg-charcoal)] border border-[var(--border-dark)]"
                >
                  <img
                    src={study.image}
                    alt={t(study.titleEn, study.titleBn)}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/65 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-5 left-5 px-3 py-1.5 bg-[var(--bg-obsidian)]/90 border border-[var(--border-dark)] font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    PLATE {study.index}
                  </span>
                </div>

                <div className="pt-6 pb-5 border-b border-[var(--border-dark)] flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                      {t(study.scopeEn, study.scopeBn)}
                    </p>
                    <h2 className="font-serif text-3xl leading-tight">
                      {t(study.titleEn, study.titleBn)}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--ink-light-muted)]">
                      {t(study.locationEn, study.locationBn)}
                    </p>
                  </div>

                  <TransitionLink
                    to="/contact"
                    aria-label={t("Request dossier", "ডসিয়ার অনুরোধ করুন")}
                    className="shrink-0 w-11 h-11 border border-[var(--border-dark)] flex items-center justify-center text-[var(--ink-light)] hover:bg-[var(--accent)] hover:text-[var(--bg-obsidian)] hover:border-[var(--accent)] transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </TransitionLink>
                </div>
              </article>
            ))}
          </div>

          {/* Warm Limestone Consultation Band */}
          <div
            data-reveal
            className="mt-24 p-8 md:p-12 lg:p-16 bg-[var(--bg-limestone)] text-[var(--ink-dark)] border border-[var(--border-light)] flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-deep)] mb-3">
                {t("Private Project Briefing", "ব্যক্তিগত প্রকল্প ব্রিফিং")}
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl leading-tight">
                {t(
                  "Request current availability, floorplates, and land share schedules.",
                  "বর্তমান প্রাপ্যতা, ফ্লোরপ্ল্যান এবং যৌথ ভূমির সময়সূচী জানতে যোগাযোগ করুন।"
                )}
              </h2>
            </div>

            <TransitionLink
              to="/contact"
              className="inline-flex items-center gap-3 px-7 py-4 bg-[var(--bg-obsidian)] text-[var(--ink-light)] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[var(--accent-deep)] transition-colors shrink-0 self-start lg:self-auto"
            >
              <span>{t("Schedule Banani Visit", "বনানী অফিসে সাক্ষাৎ নির্ধারণ")}</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </div>
      </section>
    </div>
  );
}
