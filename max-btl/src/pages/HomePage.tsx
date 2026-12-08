import { useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { company } from "../data/company";
import { projects } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import SafeImage from "../components/SafeImage";
import TransitionLink from "../components/TransitionLink";
import ProjectCard from "../components/ProjectCard";

export default function HomePage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [heroIdx, setHeroIdx] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  useMotion(rootRef);

  const heroSlides = projects.slice(0, 3); // Max Adn, Max Sharif, Max Space Studio Apartment
  const activeHero = heroSlides[heroIdx];
  const featured = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      {/* 1. Asymmetric Architectural Split Hero */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-12 lg:py-16 border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
              {t(
                "MAX Group · Building Technologies Since 2007",
                "ম্যাক্স গ্রুপ · ২০০৭ সাল থেকে নির্মাণ প্রযুক্তি"
              )}
            </p>

            <h1
              data-split
              className="font-display text-hero font-medium tracking-[-0.03em] text-ink"
            >
              {t(
                "Precision built. Spaces that endure.",
                "নিখুঁত প্রকৌশল। দীর্ঘস্থায়ী স্থাপত্য।"
              )}
            </h1>

            <p data-reveal className="text-lead text-mute max-w-xl">
              {t(company.tagline.en, company.tagline.bn)}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <TransitionLink
                to="/projects"
                className="btn h-12 px-7 bg-accent text-[#101113] text-[15px] font-semibold inline-flex items-center gap-2 hover:bg-accent/90"
              >
                <span>{t("Explore Projects", "প্রকল্পসমূহ দেখুন")}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </TransitionLink>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="btn h-12 px-6 border border-[var(--line)] text-ink text-[14px] font-medium inline-flex items-center gap-2.5 hover:border-accent"
              >
                <Play className="w-4 h-4 text-accent-ink" aria-hidden="true" />
                <span>{t("Corporate Film", "কর্পোরেট ভিডিও")}</span>
              </button>
            </div>
          </div>

          {/* Interactive Flagship Switcher */}
          <div data-reveal className="lg:col-span-5 space-y-4">
            <TransitionLink
              to={`/projects/${activeHero.slug}`}
              className="block group border border-[var(--line)] bg-surface"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={activeHero.heroImage}
                  alt={activeHero.name}
                  fallbackLabel={activeHero.name}
                  fetchPriority="high"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4 border-t border-[var(--line)]">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent-ink">
                    {activeHero.area}
                  </span>
                  <h2 className="font-display text-2xl font-medium text-ink">
                    {t(activeHero.name, activeHero.nameBn)}
                  </h2>
                </div>
                <span className="font-mono text-[13px] text-mute tabular-nums">
                  {activeHero.unitSizeRange}
                </span>
              </div>
            </TransitionLink>

            <div className="grid grid-cols-3 gap-2">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.slug}
                  type="button"
                  onClick={() => setHeroIdx(idx)}
                  className={`py-2.5 px-3 text-left border transition-colors ${
                    heroIdx === idx
                      ? "border-accent bg-surface text-ink"
                      : "border-[var(--line)] text-mute hover:text-ink"
                  }`}
                >
                  <span className="block font-mono text-[11px] text-accent-ink">0{idx + 1}</span>
                  <span className="block text-[13px] font-medium truncate">{slide.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Significant Project Categories Index (Completed · Ongoing · Upcoming) */}
      <section className="bg-surface border-b border-[var(--line)]">
        <div
          data-stagger
          className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]"
        >
          <TransitionLink
            to="/projects?status=completed"
            data-stagger-item
            className="py-8 md:pr-8 flex items-baseline justify-between group"
          >
            <div>
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-mute">
                {t("Handed Over", "হস্তান্তরিত")}
              </span>
              <h2 className="mt-1 font-display text-3xl font-medium group-hover:text-accent-ink transition-colors">
                {t("Completed Projects", "সমাপ্ত প্রকল্প")}
              </h2>
            </div>
            <span className="font-mono text-2xl text-accent-ink tabular-nums">05</span>
          </TransitionLink>

          <TransitionLink
            to="/projects?status=ongoing"
            data-stagger-item
            className="py-8 md:px-8 flex items-baseline justify-between group"
          >
            <div>
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-mute">
                {t("Active Construction", "চলমান নির্মাণ")}
              </span>
              <h2 className="mt-1 font-display text-3xl font-medium group-hover:text-accent-ink transition-colors">
                {t("Ongoing Projects", "চলমান প্রকল্প")}
              </h2>
            </div>
            <span className="font-mono text-2xl text-accent-ink tabular-nums">19</span>
          </TransitionLink>

          <TransitionLink
            to="/contact"
            data-stagger-item
            className="py-8 md:pl-8 flex items-baseline justify-between group"
          >
            <div>
              <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-mute">
                {t("Next Release", "পরবর্তী ঘোষণা")}
              </span>
              <h2 className="mt-1 font-display text-3xl font-medium group-hover:text-accent-ink transition-colors">
                {t("Upcoming Projects", "আসন্ন প্রকল্প")}
              </h2>
            </div>
            <span className="font-mono text-[12px] uppercase tracking-[0.1em] text-mute">
              {t("Register", "নিবন্ধন")}
            </span>
          </TransitionLink>
        </div>
      </section>

      {/* 3. Signature Moment A: Aperture-to-Full-Bleed Coastal & Hospitality Landmark */}
      <section data-grow className="py-14 lg:py-20 border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
            {t("Coastal Hospitality · Cox's Bazar", "উপকূলীয় হসপিটালিটি · কক্সবাজার")}
          </span>
          <span className="text-[14px] text-mute">
            {t(company.hospitalityPartner.en, company.hospitalityPartner.bn)}
          </span>
        </div>
        <div className="frame h-[68svh] lg:h-[82svh] w-full bg-surface">
          <SafeImage
            src="https://maxbtl.com/assets/images/gallery/ongoing/max_studio_apartment_big.jpg"
            alt="Max Space Studio Apartment on 100 ft Marine Drive Road, Cox's Bazar"
            fallbackLabel="Max Space Studio — Marine Drive"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 4. Featured Residences Grid */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--line)]">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
              {t("Featured Portfolio", "নির্বাচিত পোর্টফোলিও")}
            </p>
            <h2
              data-split
              className="mt-2 font-display text-title font-medium tracking-[-0.03em] text-ink"
            >
              {t("Dhaka, Jolshiri & Marine Drive", "ঢাকা, জলসিঁড়ি ও মেরিন ড্রাইভ")}
            </h2>
          </div>
          <TransitionLink
            to="/projects"
            className="btn h-11 px-6 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-accent"
          >
            <span>{t("All 24 Projects", "সকল ২৪টি প্রকল্প")}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* 5. Why Choose Us (All 6 Original Pillars) + Specializations */}
      <section className="bg-surface py-section border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-5">
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
                {t("Why Choose Max BTL", "কেন ম্যাক্স বিটিএল")}
              </p>
              <h2 data-split className="font-display text-4xl font-medium tracking-[-0.02em]">
                {t("Top in the industry since 2007.", "২০০৭ সাল থেকে শীর্ষ মানের নিশ্চয়তা।")}
              </h2>
              <p data-reveal className="text-[16px] text-mute leading-relaxed">
                {t(company.vision.en, company.vision.bn)}
              </p>
              <TransitionLink
                to="/about"
                className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-accent"
              >
                <span>{t("Philosophy & 9 Awards", "দর্শন ও ৯টি পুরস্কার")}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </TransitionLink>
            </div>

            <div data-stagger className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {company.whyChooseUs.map((item) => (
                <div
                  key={item.index}
                  data-stagger-item
                  className="border border-[var(--line)] bg-ground p-6 space-y-2.5"
                >
                  <span className="font-mono text-[12px] text-accent-ink tabular-nums">
                    {item.index}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-ink">
                    {t(item.title, item.titleBn)}
                  </h3>
                  <p className="text-[15px] text-mute leading-relaxed">
                    {t(item.detail, item.detailBn)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 6 Original Specializations */}
          <div className="mt-16 pt-12 border-t border-[var(--line)]">
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute mb-6">
              {t("Our Specializations", "আমাদের বিশেষায়িত ক্ষেত্রসমূহ")}
            </p>
            <div
              data-stagger
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]"
            >
              {company.specializations.map((sp) => (
                <div key={sp.code} data-stagger-item className="bg-ground p-6 space-y-2">
                  <span className="font-mono text-[11px] text-accent-ink">{sp.code}</span>
                  <h3 className="font-display text-xl font-medium text-ink">
                    {t(sp.title, sp.titleBn)}
                  </h3>
                  <p className="text-[14px] text-mute leading-relaxed">
                    {t(sp.detail, sp.detailBn)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Verified Thesis Statement + Advisory CTA */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <h2
              data-highlight
              className="font-display text-statement font-medium tracking-[-0.02em] text-ink"
            >
              {t(
                "ISO 9001:2015 certified quality, HSBC Infrastructure Excellence recognition, and 16 ongoing residences across Jolshiri Abashon.",
                "ISO 9001:2015 সনদপ্রাপ্ত মান, এইচএসবিসি অবকাঠামো উৎকর্ষ স্বীকৃতি এবং জলসিঁড়ি আবাসনে ১৬টি চলমান আবাসিক প্রকল্প।"
              )}
            </h2>
          </div>
          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <TransitionLink
              to="/contact"
              className="btn h-12 px-7 bg-accent text-[#101113] text-[15px] font-semibold inline-flex items-center gap-2 hover:bg-accent/90"
            >
              <span>{t("Schedule Site Visit", "সাইট পরিদর্শন করুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* Corporate Film Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Max Building Technologies Corporate Film"
          className="fixed inset-0 z-[110] bg-ground/95 flex flex-col items-center justify-center p-6"
        >
          <div className="w-full max-w-4xl flex justify-end mb-3">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
              className="h-11 w-11 inline-flex items-center justify-center border border-[var(--line)] text-ink hover:border-accent"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="w-full max-w-4xl aspect-video border border-[var(--line)] bg-surface">
            <iframe
              src={`${company.videoEmbedUrl}?autoplay=1`}
              title="Max Building Technologies Limited Corporate Film"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </main>
  );
}
