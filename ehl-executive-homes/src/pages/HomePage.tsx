import { useRef, useState } from "react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const STUDIES = {
  heroVertical:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
  capImages: [
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85",
  ],
  diptychTall:
    "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85",
  diptychWide:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
};

export default function HomePage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useMotion(rootRef);

  return (
    <main
      id="main-content"
      ref={rootRef}
      className="pt-[76px] bg-[var(--bg-obsidian)] text-[var(--ink-light)]"
    >
      {/* 1. Asymmetric 12-Col Architectural Split Hero */}
      <section className="relative border-b border-[var(--border-dark)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 w-[520px] h-[520px] bg-[radial-gradient(circle,rgba(197,164,109,0.12)_0%,transparent_70%)]"
        />
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-6 pb-14 lg:pt-8 lg:pb-20 relative">
          {/* Architectural Coordinate Strip */}
          <div
            data-hero-reveal
            className="pb-5 mb-8 lg:mb-10 border-b border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--ink-light-muted)]"
          >
            <span>{t("Banani Block-G · Dhaka 1213", "বনানী ব্লক-জি · ঢাকা ১২১৩")}</span>
            <span className="hidden sm:inline text-[var(--accent)]">
              23.7937° N · 90.4066° E
            </span>
            <span>{t("Representative Study", "প্রতিনিধিত্বমূলক স্টাডি")}</span>
          </div>

          {/* Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-7">
              <p
                data-hero-reveal
                className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[var(--accent)]"
              >
                {t("EHL — Executive Homes Limited", "ইএইচএল — এক্সিকিউটিভ হোমস লিমিটেড")}
              </p>

              <h1
                data-hero-split
                className="font-serif text-[clamp(2.9rem,6.2vw,5.6rem)] leading-[0.95] tracking-[-0.025em] font-normal"
              >
                {t(
                  <>
                    Tailored <span className="italic text-[var(--accent)]">Living</span> &amp;{" "}
                    <span className="italic">Shared</span> Land in Dhaka.
                  </>,
                  <>
                    ঢাকায় পরিমিত <span className="italic text-[var(--accent)]">আবাসন</span> ও{" "}
                    <span className="italic">যৌথ</span> ভূমি উন্নয়ন।
                  </>
                )}
              </h1>

              <p
                data-hero-reveal
                className="max-w-xl text-base md:text-lg text-[var(--ink-light-muted)] leading-relaxed"
              >
                {t(
                  "Private residential development and shared plot ownership guided personally from House-35/E (Khaja Mahal), Road-7, Block-G, Banani.",
                  "বনানীর ব্লক-জি, রোড-৭, বাড়ি-৩৫/ই (খাজা মহল) থেকে পরিচালিত ব্যক্তিগত আবাসিক ভবন ও যৌথ ভূমি মালিকানা সমাধান।"
                )}
              </p>

              <div
                data-hero-reveal
                className="pt-1 flex flex-wrap items-center gap-4"
              >
                <TransitionLink
                  to="/portfolio"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[var(--accent)] text-[var(--bg-obsidian)] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[var(--ink-light)] transition-colors"
                >
                  <span>{t("Explore Dossier", "ডসিয়ার দেখুন")}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </TransitionLink>

                <TransitionLink
                  to="/contact"
                  className="inline-flex items-center gap-3 px-7 py-4 border border-[var(--border-dark)] text-[var(--ink-light)] text-xs uppercase tracking-[0.2em] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>{t("Banani Consultation", "বনানী পরামর্শ")}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </TransitionLink>
              </div>

              {/* Architectural Discipline Strip */}
              <div
                data-hero-reveal
                className="pt-6 border-t border-[var(--border-dark)] grid grid-cols-3 gap-4 max-w-xl"
              >
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    01
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink-light)] mt-1">
                    {t("Urban Residences", "আবাসিক ভবন")}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    02
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink-light)] mt-1">
                    {t("Shared Land", "যৌথ ভূমি")}
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    03
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--ink-light)] mt-1">
                    {t("Banani Advisory", "বনানী পরামর্শ")}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Dual-Layer Architectural Window */}
            <div className="lg:col-span-5 relative pb-4 md:pb-8">
              <div
                data-img-reveal
                className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-charcoal)] border border-[var(--border-dark)]"
              >
                <img
                  src={STUDIES.heroVertical}
                  alt={t(
                    "Representative modern residential facade in Dhaka",
                    "ঢাকার আধুনিক আবাসিক স্থাপত্যের প্রতিনিধিত্বমূলক দৃশ্য"
                  )}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 border-t border-[var(--border-dark)] pt-4 md:pl-44">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent)]">
                      {t("Advisory Seat", "প্রধান কার্যালয়")}
                    </p>
                    <p className="font-serif text-lg text-[var(--ink-light)]">
                      House-35/E · Khaja Mahal
                    </p>
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-light-muted)]">
                    Lift-3
                  </span>
                </div>
              </div>

              {/* Floating Inset Detail Plate */}
              <div
                data-hero-reveal
                className="hidden md:block absolute -left-8 bottom-0 w-44 aspect-[4/3] bg-[var(--bg-obsidian)] p-1.5 border border-[var(--accent)]/60 shadow-2xl"
              >
                <img
                  src={STUDIES.diptychWide}
                  alt={t("Representative interior detail", "প্রতিনিধিত্বমূলক অভ্যন্তরীণ নকশা")}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kinetic Architectural Ribbon */}
      <section
        aria-label="Architectural disciplines ticker"
        className="border-b border-[var(--border-dark)] bg-[var(--bg-charcoal)] py-5 overflow-hidden select-none"
      >
        <div className="animate-ehl-marquee items-center gap-10">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 pr-10">
              <span className="font-serif italic text-2xl md:text-3xl text-[var(--ink-light)]">
                Executive Homes Limited
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                // Banani Block-G
              </span>
              <span className="font-serif italic text-2xl md:text-3xl text-[var(--ink-light-muted)]">
                Residential Architecture
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                // Shared Land Equity
              </span>
              <span className="font-serif italic text-2xl md:text-3xl text-[var(--ink-light)]">
                Mirpur DOHS
              </span>
              <span className="font-mono-tech text-xs uppercase tracking-[0.25em] text-[var(--accent)]">
                // Dhaka 1213
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive Hover-Reveal Architectural Index */}
      <section className="py-24 lg:py-32 border-b border-[var(--border-dark)] bg-[var(--bg-obsidian)]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent)] mb-3">
                {t("01 — Practice Index", "০১ — কার্যক্ষেত্র সূচী")}
              </p>
              <h2
                data-split
                className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-[-0.02em]"
              >
                {t(
                  "Four pillars of private ownership.",
                  "ব্যক্তিগত মালিকানার চারটি ভিত্তি।"
                )}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[var(--ink-light-muted)]">
              {t(
                "Hover or select any discipline to preview its architectural direction.",
                "স্থাপত্যিক দিকনির্দেশনা দেখতে যেকোনো ক্ষেত্র নির্বাচন করুন।"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Sticky Preview Frame */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-charcoal)] border border-[var(--border-dark)]">
                {STUDIES.capImages.map((src, idx) => (
                  <img
                    key={src}
                    src={src}
                    alt={t(
                      company.capabilities[idx].title,
                      company.capabilities[idx].titleBn
                    )}
                    loading="lazy"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                      activeIndex === idx
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)] mb-1">
                    {company.capabilities[activeIndex].index} ·{" "}
                    {t("Representative Study", "প্রতিনিধিত্বমূলক স্টাডি")}
                  </p>
                  <p className="font-serif text-2xl text-[var(--ink-light)]">
                    {t(
                      company.capabilities[activeIndex].title,
                      company.capabilities[activeIndex].titleBn
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Index Rows */}
            <div className="lg:col-span-7 divide-y divide-[var(--border-dark)] border-t border-b border-[var(--border-dark)]">
              {company.capabilities.map((cap, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={cap.index}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className="w-full text-left py-8 lg:py-10 group transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-6"
                  >
                    <div className="flex items-baseline gap-6">
                      <span
                        className={`font-mono-tech text-xs tracking-[0.2em] transition-colors ${
                          isActive
                            ? "text-[var(--accent)]"
                            : "text-[var(--ink-light-muted)]"
                        }`}
                      >
                        {cap.index}
                      </span>
                      <div className="space-y-3">
                        <h3
                          className={`font-serif text-3xl lg:text-4xl transition-colors ${
                            isActive
                              ? "text-[var(--ink-light)] italic"
                              : "text-[var(--ink-light-muted)] group-hover:text-[var(--ink-light)]"
                          }`}
                        >
                          {t(cap.title, cap.titleBn)}
                        </h3>
                        <p className="text-sm md:text-base text-[var(--ink-light-muted)] leading-relaxed max-w-lg">
                          {t(cap.detail, cap.detailBn)}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? "text-[var(--accent)] translate-x-0.5 -translate-y-0.5"
                          : "text-[var(--ink-light-muted)]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. High-Contrast Warm Limestone Manifesto & Diptych */}
      <section className="py-24 lg:py-32 bg-[var(--bg-limestone)] text-[var(--ink-dark)] border-b border-[var(--border-light)]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 space-y-7">
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-deep)]">
              {t("02 — Advisory Standard", "০২ — পরামর্শ মানদণ্ড")}
            </p>

            <h2
              data-split
              className="font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] tracking-[-0.02em]"
            >
              {t(
                "“Quiet proportions, verified paperwork, and direct accountability from Banani.”",
                "“শান্ত স্থাপত্যিক অনুপাত, যাচাইকৃত নথিপত্র এবং বনানী থেকে সরাসরি জবাবদিহিতা।”"
              )}
            </h2>

            <p
              data-reveal
              className="text-base md:text-lg text-[var(--ink-dark-muted)] leading-relaxed max-w-xl"
            >
              {t(
                "Rather than publishing inflated claims, EHL reviews active residential apartments and shared-land schedules privately with each family at Khaja Mahal, Road-7, Block-G.",
                "অতিরঞ্জিত দাবির পরিবর্তে, ইএইচএল বনানীর রোড-৭, ব্লক-জি-এর খাজা মহলে প্রতিটি পরিবারের সাথে সরাসরি চলমান অ্যাপার্টমেন্ট ও যৌথ ভূমির বিবরণ পর্যালোচনা করে।"
              )}
            </p>

            <div data-reveal className="pt-2">
              <TransitionLink
                to="/contact"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[var(--bg-obsidian)] text-[var(--ink-light)] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[var(--accent-deep)] transition-colors"
              >
                <span>{t("Request Private Dossier", "ব্যক্তিগত ডসিয়ার অনুরোধ")}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </TransitionLink>
            </div>
          </div>

          {/* Right: Offset Photographic Diptych */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-6 items-end">
            <div
              data-img-reveal
              className="col-span-7 aspect-[3/4] overflow-hidden bg-[var(--bg-sand)] border border-[var(--border-light)]"
            >
              <img
                src={STUDIES.diptychTall}
                alt={t(
                  "Representative residential daylight courtyard study",
                  "প্রাকৃতিক আলোসমৃদ্ধ আবাসিক স্থাপত্য স্টাডি"
                )}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              data-img-reveal
              className="col-span-5 aspect-[4/5] overflow-hidden bg-[var(--bg-sand)] border border-[var(--border-light)] mb-10"
            >
              <img
                src={STUDIES.diptychWide}
                alt={t(
                  "Representative quiet living interior study",
                  "শান্ত অভ্যন্তরীণ আবাসিক পরিসর স্টাডি"
                )}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Atmospheric Private Desk Invitation (Distinct from Obsidian Footer) */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-[var(--bg-charcoal)] border-b border-[var(--border-dark)]">
        <img
          src={STUDIES.capImages[1]}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0B0B0A]/80 via-[#0B0B0A]/65 to-[#0B0B0A]/85"
        />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div
            data-reveal
            className="bg-[var(--bg-limestone)] text-[var(--ink-dark)] border border-[var(--border-light)] p-8 md:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start shadow-2xl"
          >
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-deep)]">
                {t("03 — Private Desk", "০৩ — সরাসরি যোগাযোগ")}
              </p>
              <h2
                data-split
                className="font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.06]"
              >
                {t("Visit us in Banani or Mirpur DOHS.", "বনানী বা মিরপুর ডিওএইচএস-এ সাক্ষাৎ করুন।")}
              </h2>
              <p className="text-sm md:text-base text-[var(--ink-dark-muted)] leading-relaxed">
                {t(
                  "Arrange a private consultation to inspect current unit availability, shared land documents, and site timelines.",
                  "চলমান ইউনিট প্রাপ্যতা, যৌথ জমির নথিপত্র এবং প্রকল্পের সময়সূচী পর্যালোচনার জন্য সরাসরি সাক্ষাতের সময় নির্ধারণ করুন।"
                )}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-7 bg-white border border-[var(--border-light)] space-y-3">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{t("Banani Office", "বনানী কার্যালয়")}</span>
                </div>
                <p className="text-sm text-[var(--ink-dark-muted)] leading-relaxed">
                  {t(company.contact.bananiAddress, company.contact.bananiAddressBn)}
                </p>
              </div>

              <div className="p-7 bg-white border border-[var(--border-light)] space-y-3">
                <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent-deep)]">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  <span>{t("Mirpur DOHS Branch", "মিরপুর ডিওএইচএস শাখা")}</span>
                </div>
                <p className="text-sm text-[var(--ink-dark-muted)] leading-relaxed">
                  {t(company.contact.mirpurAddress, company.contact.mirpurAddressBn)}
                </p>
              </div>

              <div className="md:col-span-2 p-7 bg-[var(--bg-obsidian)] text-[var(--ink-light)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-1">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]">
                    {t("Direct Hotline", "সরাসরি হটলাইন")}
                  </p>
                  <a
                    href={company.contact.phoneHref}
                    className="inline-flex items-center gap-2.5 font-serif text-2xl lg:text-3xl hover:text-[var(--accent)] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                    <span>{company.contact.phoneDisplay}</span>
                  </a>
                </div>

                <TransitionLink
                  to="/contact"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[var(--accent)] text-[var(--bg-obsidian)] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[var(--ink-light)] transition-colors self-start sm:self-auto"
                >
                  <span>{t("Schedule Visit", "সাক্ষাৎ নির্ধারণ")}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
