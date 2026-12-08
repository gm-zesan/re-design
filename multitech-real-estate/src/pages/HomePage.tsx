import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { company } from "../data/company";
import { projects } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

const HERO_BANNER =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80";

const chapterImages = [
  "/images/rowshan-sharifa.jpg",
  "/images/aftabnagar-garden.jpg",
  "/images/monowara-garden.jpg",
  "/images/rose-surya-garden.jpg",
];

export default function HomePage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useMotion(rootRef);

  const ongoing = projects.filter((p) => p.status === "ongoing");
  const handover = projects.filter((p) => p.status === "handover");

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px] bg-surface">
      {/* 1. Minimal Awwwards Full-Bleed Hero */}
      <section className="relative h-[calc(100svh-76px)] min-h-[560px] flex items-end overflow-hidden bg-ink text-surface">
        <img
          src={HERO_BANNER}
          alt="Contemporary residential architecture"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#111111]/88 via-[#111111]/30 to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-[1500px] w-full px-6 lg:px-12 pb-14 lg:pb-20">
          <h1
            data-hero-split
            className="font-display text-[clamp(2.75rem,2rem+4.8vw,6.25rem)] leading-[0.98] font-normal tracking-[-0.03em] text-white max-w-4xl"
          >
            {t(
              "Architectural homes in Dhaka.",
              "ঢাকায় স্থাপত্যিক মানের আবাসন।"
            )}
          </h1>

          <div
            data-hero-reveal
            className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 max-w-4xl"
          >
            <p className="text-[16px] lg:text-[18px] text-white/85">
              {t(
                `Multi-Tech Real Estate Limited · REHAB ${company.rehabMembership}`,
                `মাল্টি-টেক রিয়েল এস্টেট লিমিটেড · রিহ্যাব ${company.rehabMembership}`
              )}
            </p>
            <TransitionLink
              to="/projects"
              className="btn h-12 px-7 bg-surface text-ink text-[15px] font-medium inline-flex items-center gap-2 hover:bg-ground self-start"
            >
              <span>{t("Explore Projects", "প্রকল্পসমূহ দেখুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* 2. Verified Corporate Credential Strip */}
      <section className="bg-ground border-b border-[var(--line)]">
        <div
          data-stagger
          className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[var(--line)]"
        >
          <div data-stagger-item className="py-10 pr-6">
            <span className="block text-[12px] uppercase tracking-[0.12em] text-mute">
              {t("Established", "প্রতিষ্ঠাকাল")}
            </span>
            <span className="mt-2 block font-display text-5xl text-ink tabular-nums">
              {company.established}
            </span>
          </div>
          <div data-stagger-item className="py-10 px-6">
            <span className="block text-[12px] uppercase tracking-[0.12em] text-mute">
              {t("REHAB Registration", "রিহ্যাব নিবন্ধন")}
            </span>
            <span className="mt-2 block font-display text-5xl text-accent tabular-nums">
              {company.rehabMembership}
            </span>
          </div>
          <div data-stagger-item className="py-10 px-6">
            <span className="block text-[12px] uppercase tracking-[0.12em] text-mute">
              {t("Managing Director", "ব্যবস্থাপনা পরিচালক")}
            </span>
            <span className="mt-2 block font-display text-2xl text-ink">
              {company.managingDirector.name}
            </span>
          </div>
          <div data-stagger-item className="py-10 pl-6">
            <span className="block text-[12px] uppercase tracking-[0.12em] text-mute">
              {t("Office Hours", "অফিস সময়")}
            </span>
            <span className="mt-2 block text-[15px] text-ink font-medium">
              Sat – Thu · 10:00 – 18:00
            </span>
          </div>
        </div>
      </section>

      {/* 3. Signature Aperture-to-Full-Bleed (Multi-Tech Garden, Aftabnagar) */}
      <section data-grow className="py-20 lg:py-28 bg-surface border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 mb-6 flex flex-wrap items-center justify-between gap-4 text-[12px] uppercase tracking-[0.14em] text-mute">
          <span>{t("Ongoing · Multi-Tech Garden, Aftabnagar (1,510 Sft Single Unit)", "চলমান · মাল্টি-টেক গার্ডেন, আফতাবনগর")}</span>
          <TransitionLink to="/projects/multitech-garden-aftabnagar" className="text-ink hover:text-accent">
            {t("View Project →", "বিস্তারিত →")}
          </TransitionLink>
        </div>
        <div className="frame h-[68svh] lg:h-[82svh] w-full overflow-hidden bg-ground">
          <img
            src="/images/aftabnagar-garden.jpg"
            alt="Multi-Tech Garden 8-storied residence in Aftabnagar"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 4. Ongoing & Handover Projects Showcase */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-24 lg:py-32 border-b border-[var(--line)]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[var(--line)]">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Real Portfolio", "আমাদের প্রকল্পসমূহ")}
            </p>
            <h2 data-split className="mt-2 font-display text-title font-normal tracking-[-0.03em]">
              {t("Ongoing & Handover Landmarks", "চলমান ও হস্তান্তরিত প্রকল্প")}
            </h2>
          </div>
          <TransitionLink
            to="/projects"
            className="btn h-11 px-6 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink self-start"
          >
            <span>{t("All 5 Projects", "সকল ৫টি প্রকল্প")}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        {/* Ongoing (2) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {ongoing.map((project) => (
            <article key={project.slug} className="group border-b border-[var(--line)] pb-8">
              <TransitionLink to={`/projects/${project.slug}`} className="block">
                <div data-img-reveal className="aspect-[16/10] w-full overflow-hidden bg-ground">
                  <img
                    src={project.heroImage}
                    alt={project.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium">
                      {project.area} · {t("Ongoing", "চলমান")}
                    </span>
                    <h3 className="mt-1 font-display text-3xl font-normal text-ink">
                      {t(project.name, project.nameBn)}
                    </h3>
                    <p className="mt-1 text-[15px] text-mute tabular-nums">
                      {project.unitSizes} · {project.floors}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-ink shrink-0 mt-1" aria-hidden="true" />
                </div>
              </TransitionLink>
            </article>
          ))}
        </div>

        {/* Handover (3) */}
        <div className="mt-16 pt-12 border-t border-[var(--line)]">
          <p className="text-[12px] uppercase tracking-[0.14em] text-mute mb-8">
            {t("Delivered Handover Projects (3)", "হস্তান্তরিত প্রকল্পসমূহ (৩)")}
          </p>
          <div data-stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {handover.map((project) => (
              <article key={project.slug} data-stagger-item className="group border-b border-[var(--line)] pb-6">
                <TransitionLink to={`/projects/${project.slug}`} className="block">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-ground">
                    <img
                      src={project.heroImage}
                      alt={project.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-4 block text-[11px] uppercase tracking-[0.12em] text-accent font-medium">
                    {project.area} · {t("Handed Over", "হস্তান্তরিত")}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-normal text-ink">
                    {t(project.name, project.nameBn)}
                  </h3>
                </TransitionLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Unpinned 4-Chapter Interactive Architectural Dossier */}
      <section className="bg-ink text-surface py-24 lg:py-32 border-b border-white/10">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
            {company.chapters.map((ch, idx) => {
              const active = activeChapter === idx;
              return (
                <button
                  key={ch.index}
                  type="button"
                  onMouseEnter={() => setActiveChapter(idx)}
                  onClick={() => setActiveChapter(idx)}
                  className={`w-full text-left py-8 px-2 transition-colors ${
                    active ? "opacity-100" : "opacity-55 hover:opacity-85"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
                      {ch.index} · {t(ch.eyebrow, ch.eyebrowBn)}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/60 shrink-0" aria-hidden="true" />
                  </div>
                  <h2 className="mt-2 font-display text-3xl lg:text-4xl font-normal text-white">
                    {t(ch.title, ch.titleBn)}
                  </h2>
                  <p className="mt-3 text-[16px] text-white/75 max-w-2xl leading-relaxed">
                    {t(ch.body, ch.bodyBn)}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="aspect-[4/5] w-full overflow-hidden bg-ground/10 border border-white/15">
              <img
                src={chapterImages[activeChapter]}
                alt={company.chapters[activeChapter].title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Line-by-Line Leadership Thesis & Managing Director */}
      <section className="bg-surface py-24 lg:py-32">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 space-y-14">
          <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
            {t("Leadership & Pedigree", "নেতৃত্ব ও প্রাতিষ্ঠানিক ভিত্তি")}
          </p>
          <h2
            data-highlight
            className="font-display text-statement font-normal tracking-[-0.02em] text-ink max-w-5xl"
          >
            {t(
              "Led by Managing Director Mr. Muhammad Abdur Razzak, pairing REHAB-registered real estate development with Multitec Design & Development architectural governance.",
              "ব্যবস্থাপনা পরিচালক জনাব মুহাম্মদ আব্দুর রাজ্জাকের নেতৃত্বে রিহ্যাব-নিবন্ধিত আবাসন উন্নয়ন ও মাল্টিটেক ডিজাইনের সমন্বিত স্থাপত্য পরিচালনা।"
            )}
          </h2>

          <div
            data-split-panels
            className="pt-10 border-t border-[var(--line)] grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div data-panel-left className="lg:col-span-6 space-y-2">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                {t("Managing Director", "ব্যবস্থাপনা পরিচালক")}
              </p>
              <p className="font-display text-3xl text-ink">{company.managingDirector.name}</p>
              <p className="text-[15px] text-mute">
                {t(company.managingDirector.sisterEntity, company.managingDirector.sisterEntityBn)}
              </p>
            </div>
            <div data-panel-right className="lg:col-span-6 space-y-2">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                {t("Direct Sales & Advisory", "বিক্রয় ও পরামর্শ ডেস্ক")}
              </p>
              <p className="text-[16px] text-ink leading-relaxed tabular-nums">
                {company.contact.salesDisplay} · {company.contact.mobileDisplay} ·{" "}
                {company.contact.email}
              </p>
              <p className="text-[14px] text-mute">
                {t(company.contact.officeHours.en, company.contact.officeHours.bn)}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
