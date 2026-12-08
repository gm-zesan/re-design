import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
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
  const heroFrameRef = useRef<HTMLDivElement>(null);
  const [heroIdx, setHeroIdx] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  useMotion(rootRef);

  useEffect(() => {
    if (!heroFrameRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const img = heroFrameRef.current.querySelector("img");
    gsap.fromTo(
      heroFrameRef.current,
      { clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.75, ease: "power4.inOut" }
    );
    if (img) {
      gsap.fromTo(img, { scale: 1.15 }, { scale: 1, duration: 0.9, ease: "expo.out" });
    }
  }, [heroIdx]);

  const heroSlides = projects.slice(0, 3); // Max Adn, Max Sharif, Max Space Studio Apartment
  const activeHero = heroSlides[heroIdx];
  const featuredLead = projects.slice(0, 2);
  const featuredRest = projects.slice(2, 8);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      {/* 1. Full-Bleed Architectural Video Hero */}
      <section className="relative min-h-[calc(100svh-76px)] flex items-end overflow-hidden border-b border-[var(--line)] bg-ground">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://maxbtl.com/assets/images/gallery/ongoing/max_adn_big.jpg"
          className="absolute inset-0 w-full h-full object-cover opacity-55 pointer-events-none"
        >
          <source src="https://maxbtl.com/assets/images/slider1/height_7.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#101113] via-[#101113]/65 to-[#101113]/50"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1500px] w-full px-6 lg:px-12 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
                {t(
                  "MAX Group · Building Technologies Since 2007",
                  "ম্যাক্স গ্রুপ · ২০০৭ সাল থেকে নির্মাণ প্রযুক্তি"
                )}
              </p>

              <h1
                data-hero-split
                className="font-display text-hero font-medium tracking-[-0.03em] text-ink"
              >
                {t(
                  "Precision built. Spaces that endure.",
                  "নিখুঁত প্রকৌশল। দীর্ঘস্থায়ী স্থাপত্য।"
                )}
              </h1>

              <p data-hero-reveal className="text-lead text-ink/85 max-w-xl">
                {t(company.tagline.en, company.tagline.bn)}
              </p>

              <div data-hero-reveal className="pt-2 flex flex-wrap items-center gap-4">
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
                  className="btn h-12 px-6 border border-white/30 bg-[#101113]/60 text-ink text-[14px] font-medium inline-flex items-center gap-2.5 hover:border-accent"
                >
                  <Play className="w-4 h-4 text-accent-ink" aria-hidden="true" />
                  <span>{t("Corporate Film", "কর্পোরেট ভিডিও")}</span>
                </button>
              </div>
            </div>

            {/* Interactive Flagship Switcher */}
            <div data-hero-reveal className="lg:col-span-5 space-y-3">
              <TransitionLink
                to={`/projects/${activeHero.slug}`}
                className="block group border border-white/20 bg-[#101113]/85 backdrop-blur-sm"
              >
                <div ref={heroFrameRef} className="aspect-[16/10] w-full overflow-hidden">
                  <SafeImage
                    src={activeHero.heroImage}
                    alt={activeHero.name}
                    fallbackLabel={activeHero.name}
                    fetchPriority="high"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-4 border-t border-white/15">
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
                    className={`py-2.5 px-3 text-left border backdrop-blur-sm transition-colors ${
                      heroIdx === idx
                        ? "border-accent bg-[#101113]/90 text-ink"
                        : "border-white/20 bg-[#101113]/65 text-mute hover:text-ink"
                    }`}
                  >
                    <span className="block font-mono text-[11px] text-accent-ink">0{idx + 1}</span>
                    <span className="block text-[13px] font-medium truncate">{slide.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Significant Projects (Photographic Category Showcase) */}
      <section className="bg-surface py-section border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
                {t("Projects", "প্রকল্পসমূহ")}
              </p>
              <h2 data-split className="mt-2 font-display text-title font-medium tracking-[-0.03em]">
                {t("Our Significant Projects", "আমাদের উল্লেখযোগ্য প্রকল্পসমূহ")}
              </h2>
            </div>
            <TransitionLink
              to="/jolshiri"
              className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-accent self-start"
            >
              <span>{t("Jolshiri 16-Plot Directory", "জলসিঁড়ি ১৬-প্লট ডিরেক্টরি")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>

          <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                to: "/projects?status=completed",
                count: "05",
                eyebrow: t("Handed Over", "হস্তান্তরিত"),
                title: t("Significant Completed", "সমাপ্ত প্রকল্প"),
                img: "https://maxbtl.com/assets/images/gallery/completed/max_monica_empori_big.jpg",
              },
              {
                to: "/projects?status=ongoing",
                count: "19",
                eyebrow: t("Active Construction", "চলমান নির্মাণ"),
                title: t("Significant Ongoing", "চলমান প্রকল্প"),
                img: "https://maxbtl.com/assets/images/gallery/ongoing/max_adn_big.jpg",
              },
              {
                to: "/projects?status=upcoming",
                count: "NEXT",
                eyebrow: t("Priority Release", "পরবর্তী ঘোষণা"),
                title: t("Upcoming Projects", "আসন্ন প্রকল্প"),
                img: "https://maxbtl.com/assets/images/slider1/slider_3.jpg",
              },
            ].map((cat) => (
              <TransitionLink
                key={cat.title}
                to={cat.to}
                data-stagger-item
                data-img-reveal
                className="group relative aspect-[4/3] overflow-hidden border border-[var(--line)] bg-ground flex items-end"
              >
                <SafeImage
                  src={cat.img}
                  alt={cat.title}
                  fallbackLabel={cat.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#101113] via-[#101113]/50 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative z-10 w-full p-6 flex items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-ink">
                      {cat.eyebrow}
                    </span>
                    <h3 className="mt-1 font-display text-2xl lg:text-3xl font-medium text-ink">
                      {cat.title}
                    </h3>
                  </div>
                  <span className="font-mono text-2xl text-accent-ink tabular-nums">
                    {cat.count}
                  </span>
                </div>
              </TransitionLink>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Atmospheric Video Philosophy Band (view_6mb.mp4) with Scrubbed Aperture Grow */}
      <section
        data-grow
        className="relative py-24 lg:py-32 overflow-hidden border-b border-[var(--line)] bg-ground"
      >
        <div className="frame absolute inset-0 w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="https://maxbtl.com/assets/images/slider1/slider_2.jpg"
            className="w-full h-full object-cover opacity-40 pointer-events-none"
          >
            <source src="https://maxbtl.com/assets/images/slider1/view_6mb.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#101113]/68" aria-hidden="true" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-9 space-y-5">
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
              {t("MAX Group Philosophy · Since 2007", "ম্যাক্স গ্রুপ দর্শন · ২০০৭ থেকে")}
            </p>
            <h2
              data-highlight
              className="font-display text-statement font-medium tracking-[-0.02em] text-ink"
            >
              {t(
                "ISO 9001:2015 certified construction engineering, HSBC Infrastructure Excellence recognition, and Swiss International Hotel partnership in Cox's Bazar.",
                "ISO 9001:2015 সনদপ্রাপ্ত নির্মাণ প্রকৌশল, এইচএসবিসি অবকাঠামো উৎকর্ষ স্বীকৃতি এবং কক্সবাজারে সুইস ইন্টারন্যাশনাল হোটেলের সাথে অংশীদারিত্ব।"
              )}
            </h2>
          </div>
          <div className="lg:col-span-3 flex lg:justify-end">
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="btn h-20 w-20 border border-accent bg-[#101113]/80 text-accent-ink flex flex-col items-center justify-center gap-1 hover:bg-accent hover:text-[#101113] transition-colors"
              aria-label={t("Play Corporate Film", "কর্পোরেট ভিডিও দেখুন")}
            >
              <Play className="w-5 h-5" aria-hidden="true" />
              <span className="font-mono text-[10px] uppercase tracking-[0.1em]">Film</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Top in the Industry — Why Choose Us (All 6 Points) + Specializations */}
      <section className="relative py-section border-b border-[var(--line)] overflow-hidden bg-ground">
        <div data-parallax className="absolute inset-0 w-full h-full pointer-events-none">
          <SafeImage
            src="https://maxbtl.com/assets/images/slider1/slider_4.jpg"
            alt=""
            loading="lazy"
            className="w-full h-full object-cover opacity-15"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-6">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
                  {t("Top in the Industry", "শিল্পখাতে শীর্ষস্থানীয়")}
                </p>
                <h2 data-split className="mt-2 font-display text-4xl font-medium tracking-[-0.02em]">
                  {t("Why Choose Us", "কেন আমাদের বেছে নেবেন")}
                </h2>
                <p data-reveal className="mt-4 text-[16px] text-mute leading-relaxed">
                  {t(company.vision.en, company.vision.bn)}
                </p>
              </div>

              <div data-img-reveal className="hidden lg:block aspect-[4/3] border border-[var(--line)] bg-surface">
                <SafeImage
                  src="https://maxbtl.com/assets/images/interior/gallery_1.jpg"
                  alt="Max Interior architectural craftsmanship"
                  fallbackLabel="Max Interior"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>

              <TransitionLink
                to="/about"
                className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-accent"
              >
                <span>{t("Philosophy & 9 Awards", "দর্শন ও ৯টি পুরস্কার")}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </TransitionLink>
            </div>

            <div data-flip-group className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {company.whyChooseUs.map((item) => (
                <div
                  key={item.index}
                  data-flip-item
                  className="border border-[var(--line)] bg-surface/90 backdrop-blur-sm p-6 space-y-2.5"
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
              data-quote-group
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]"
            >
              {company.specializations.map((sp) => (
                <div key={sp.code} data-quote-item className="bg-surface/95 p-6 space-y-2">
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

      {/* 5. Choose Your Dream — Our Featured Projects (No Tabs, Editorial Bento) */}
      <section className="bg-surface py-section border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[var(--line)]">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
                {t("Choose Your Dream", "আপনার স্বপ্নের ঠিকানা বেছে নিন")}
              </p>
              <h2
                data-split
                className="mt-2 font-display text-title font-medium tracking-[-0.03em] text-ink"
              >
                {t("Our Featured Projects", "আমাদের নির্বাচিত প্রকল্পসমূহ")}
              </h2>
            </div>

            <TransitionLink
              to="/projects"
              className="btn h-11 px-6 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-accent self-start"
            >
              <span>{t("View All 24 Projects", "সকল ২৪টি প্রকল্প দেখুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>

          {/* Lead 2 Flagships */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {featuredLead.map((project) => (
              <ProjectCard key={project.slug} project={project} aspect="landscape" />
            ))}
          </div>

          {/* Remaining 6 Featured Landmarks with Center-Column Counter-Parallax */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {featuredRest.map((project, idx) => (
              <div key={project.slug} data-col-parallax={idx % 3 === 1 ? "32" : "0"}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Location & Embedded Google Map (With Subtle Architectural Backdrop) */}
      <section className="relative py-section overflow-hidden bg-ground">
        <SafeImage
          src="https://maxbtl.com/assets/images/slider1/slider_5.jpg"
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-12 pointer-events-none"
        />
        <div className="relative z-10 mx-auto max-w-[1500px] px-6 lg:px-12">
          <div data-split-panels className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-8">
            <div data-panel-left className="lg:col-span-6 space-y-3">
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent-ink">
                {t("Corporate Location", "কর্পোরেট অবস্থান")}
              </p>
              <h2 className="font-display text-4xl font-medium tracking-[-0.02em]">
                {t("Visit Max Building Technologies Limited", "ম্যাক্স বিল্ডিং টেকনোলজিস লিমিটেড")}
              </h2>
            </div>
            <div data-panel-right className="lg:col-span-6 lg:text-right space-y-2">
              <p className="text-[16px] text-ink">
                {t(company.contact.officeAddress, company.contact.officeAddressBn)}
              </p>
              <p className="font-mono text-[14px] text-mute tabular-nums">
                {company.contact.phoneDisplay} · {company.contact.tntDisplay} · {company.contact.email}
              </p>
            </div>
          </div>

          <div
            data-reveal
            className="w-full h-[420px] lg:h-[480px] border border-[var(--line)] bg-surface overflow-hidden"
          >
            <iframe
              src={company.contact.mapEmbedUrl}
              title="Max Building Technologies Limited Location Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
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
