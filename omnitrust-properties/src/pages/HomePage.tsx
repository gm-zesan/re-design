import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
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
  const [activeSlide, setActiveSlide] = useState(0);

  useMotion(rootRef);

  const ongoing = projects.filter((p) => p.status === "ongoing");
  const handover = projects.filter((p) => p.status === "handover");

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      {/* 1. Omnitrust Signature 4-Panel Expanding Architectural Accordion Hero */}
      <section className="bg-surface border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-8 lg:pt-12 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-8">
              <p className="text-[12px] uppercase tracking-[0.16em] text-accent font-medium mb-3">
                {t(company.tagline.en, company.tagline.bn)}
              </p>
              <h1
                data-hero-split
                className="font-display text-hero font-normal tracking-[-0.03em] text-ink"
              >
                {t(
                  "Trusted communities built for lasting value.",
                  "দীর্ঘস্থায়ী মূল্যের জন্য বিশ্বস্ত আবাসন।"
                )}
              </h1>
            </div>
            <div data-hero-reveal className="lg:col-span-4 lg:pb-2 space-y-4">
              <p className="text-[15px] text-mute leading-relaxed">
                {t(company.homeSubcopy.en, company.homeSubcopy.bn)}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <TransitionLink
                  to="/service"
                  className="btn h-11 px-6 bg-ink text-surface text-[14px] font-medium inline-flex items-center gap-2 hover:bg-ink/90"
                >
                  <span>{t("Explore Projects", "প্রকল্পসমূহ দেখুন")}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </TransitionLink>
                <TransitionLink
                  to="/contact"
                  className="btn h-11 px-5 border border-[var(--line)] text-ink text-[14px] font-medium inline-flex items-center gap-2 hover:border-ink"
                >
                  <span>{t("Contact Desk", "যোগাযোগ")}</span>
                </TransitionLink>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Architectural 4-Panel Gallery Spine */}
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 pb-10">
          <div
            data-hero-reveal
            className="hidden md:flex h-[560px] lg:h-[64svh] gap-1.5 overflow-hidden border border-[var(--line)] bg-ground p-1.5"
          >
            {company.heroSlides.map((slide, idx) => {
              const expanded = activeSlide === idx;
              return (
                <div
                  key={slide.slug}
                  onMouseEnter={() => setActiveSlide(idx)}
                  onClick={() => setActiveSlide(idx)}
                  className="relative h-full overflow-hidden cursor-pointer transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ flexGrow: expanded ? 5 : 0.85, flexBasis: 0 }}
                >
                  <SafeImage
                    src={slide.image}
                    alt={slide.title}
                    fallbackLabel={slide.title}
                    fetchPriority={idx === 0 ? "high" : undefined}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      expanded ? "scale-100" : "scale-110"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      expanded
                        ? "bg-gradient-to-t from-[#132B4F]/90 via-[#132B4F]/25 to-[#132B4F]/20"
                        : "bg-[#132B4F]/65 hover:bg-[#132B4F]/50"
                    }`}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 h-full flex flex-col justify-between p-5 text-surface">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] uppercase tracking-[0.14em] text-white/90 tabular-nums">
                        0{idx + 1}
                      </span>
                      {expanded && (
                        <span className="text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 border border-white/30 text-white">
                          {t(slide.label, slide.labelBn)}
                        </span>
                      )}
                    </div>

                    {expanded ? (
                      <div className="flex items-end justify-between gap-4 border-t border-white/20 pt-4">
                        <div>
                          <p className="text-[12px] uppercase tracking-[0.14em] text-white/80">
                            {slide.area}
                          </p>
                          <h2 className="mt-1 font-display text-3xl lg:text-4xl font-normal text-white">
                            {slide.title}
                          </h2>
                        </div>
                        <TransitionLink
                          to={`/projects/${slide.slug}`}
                          className="btn h-11 px-5 bg-surface text-ink text-[13px] font-medium inline-flex items-center gap-1.5 shrink-0 hover:bg-ground"
                        >
                          <span>{t("View Project", "প্রকল্প দেখুন")}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </TransitionLink>
                      </div>
                    ) : (
                      <div className="flex items-end justify-center pb-2">
                        <span
                          className="font-display text-xl tracking-[0.04em] text-white/90 whitespace-nowrap"
                          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                        >
                          {t(slide.label, slide.labelBn)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Lead Hero Image */}
          <div className="md:hidden">
            <TransitionLink
              to={`/projects/${company.heroSlides[0].slug}`}
              className="block relative aspect-[4/3] border border-[var(--line)] overflow-hidden"
            >
              <SafeImage
                src={company.heroSlides[0].image}
                alt={company.heroSlides[0].title}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#132B4F]/90 to-transparent text-white">
                <p className="text-[11px] uppercase tracking-[0.12em] text-white/80">
                  {company.heroSlides[0].area}
                </p>
                <p className="font-display text-2xl">{company.heroSlides[0].title}</p>
              </div>
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* 2. Brand Quote (Line-by-Line Illumination) + Who We Are */}
      <section className="bg-surface py-section border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Who We Are", "আমাদের পরিচিতি")}
            </p>
            <h2
              data-highlight
              className="font-display text-statement font-normal tracking-[-0.02em] text-ink"
            >
              {t(company.brandQuote.en, company.brandQuote.bn)}
            </h2>
            <p data-reveal className="text-[17px] text-mute leading-relaxed max-w-2xl">
              {t(company.whoWeAre.en, company.whoWeAre.bn)}
            </p>
            <TransitionLink
              to="/about"
              className="btn h-11 px-6 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink"
            >
              <span>{t("Vision, Mission & Board", "ভিশন, মিশন ও পরিচালনা পর্ষদ")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>

          <div className="lg:col-span-5">
            <div data-img-reveal className="aspect-[4/5] bg-ground border border-[var(--line)]">
              <SafeImage
                src={company.homeFeatureImage}
                alt="Omnitrust Properties architectural showcase"
                fallbackLabel="Omnitrust Properties Ltd."
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Sticky Split-Screen Services (Award Playbook §1.2) */}
      <section className="relative py-section border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Our Expertise", "আমাদের দক্ষতা")}
            </p>
            <h2 data-split className="font-display text-title font-normal tracking-[-0.03em]">
              {t(
                "Real Estate & Development Services",
                "রিয়েল এস্টেট ও উন্নয়ন সেবাসমূহ"
              )}
            </h2>
            <p data-reveal className="text-[16px] text-mute leading-relaxed max-w-md">
              {t(
                "Five integrated disciplines—from residential and commercial development to long-term asset management and investment advisory.",
                "আবাসিক ও বাণিজ্যিক উন্নয়ন থেকে শুরু করে দীর্ঘমেয়াদী প্রপার্টি ম্যানেজমেন্ট ও বিনিয়োগ পরামর্শ—এক ছাতার নিচে পাঁচটি সমন্বিত সেবা।"
              )}
            </p>
            <TransitionLink
              to="/service"
              className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink"
            >
              <span>{t("All Services", "সকল সেবা")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>

          <div data-flip-group className="lg:col-span-7 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {company.services.map((srv) => (
              <div
                key={srv.index}
                data-flip-item
                className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline bg-ground/40 px-4 hover:bg-surface transition-colors duration-300"
              >
                <span className="sm:col-span-2 text-[13px] uppercase tracking-[0.12em] text-accent font-medium tabular-nums">
                  {srv.index}
                </span>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display text-3xl font-normal text-ink">
                    {t(srv.title, srv.titleBn)}
                  </h3>
                  <p className="text-[16px] text-mute leading-relaxed">
                    {t(srv.detail, srv.detailBn)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3b. Signature Pinned Split-Word Aperture: Shipu Omnitrust */}
      <section
        data-grow
        className="relative min-h-[100svh] flex flex-col justify-center py-12 border-b border-[var(--line)] overflow-hidden bg-surface"
      >
        <div className="mx-auto max-w-[1500px] w-full px-6 lg:px-12 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 relative z-10">
          <span className="text-[12px] uppercase tracking-[0.14em] text-emerald font-medium">
            {t("Flagship Ongoing · Mirpur Sagufta", "ফ্ল্যাগশিপ চলমান · মিরপুর সাগুফতা")}
          </span>
          <TransitionLink
            to="/projects/shipu-omnitrust"
            className="text-[13px] uppercase tracking-[0.12em] text-ink hover:text-accent inline-flex items-center gap-1"
          >
            <span>{t("View Decision Sheet", "বিস্তারিত দেখুন")}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </TransitionLink>
        </div>

        <div className="relative w-full h-[68svh] lg:h-[78svh] flex items-center justify-center">
          <span
            data-grow-left
            aria-hidden="true"
            className="hidden md:block pointer-events-none select-none absolute left-6 lg:left-12 z-20 font-display text-[clamp(2.25rem,4vw,4.25rem)] font-normal tracking-[-0.02em] text-ink"
          >
            OMNI
          </span>
          <div className="frame h-full w-full bg-ground">
            <SafeImage
              src="https://www.omnitrust.com.bd/ShipuOmnitrust.png"
              alt="Shipu Omnitrust in Sagufta NM Housing, Mirpur"
              fallbackLabel="Shipu Omnitrust"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <span
            data-grow-right
            aria-hidden="true"
            className="hidden md:block pointer-events-none select-none absolute right-6 lg:right-12 z-20 font-display text-[clamp(2.25rem,4vw,4.25rem)] font-normal tracking-[-0.02em] text-accent"
          >
            TRUST
          </span>
        </div>
      </section>

      {/* 4. Ongoing & Handover Projects Showcase (No Home Tabs) */}
      <section className="bg-surface py-section border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <div className="pb-8 border-b border-[var(--line)] flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-emerald font-medium">
                {t("Ongoing Developments", "চলমান প্রকল্পসমূহ")}
              </p>
              <h2 data-split className="mt-2 font-display text-title font-normal tracking-[-0.03em]">
                {t("Mirpur & Bashundhara R/A", "মিরপুর ও বসুন্ধরা আবাসিক এলাকা")}
              </h2>
            </div>
            <p className="text-[15px] text-mute">
              {t("2 Active Developments", "২টি চলমান প্রকল্প")}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {ongoing.map((project) => (
              <ProjectCard key={project.slug} project={project} aspect="landscape" />
            ))}
          </div>

          {/* 5 Handover Projects */}
          <div className="mt-20 pt-12 border-t border-[var(--line)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
                  {t("Delivered Portfolio", "হস্তান্তরিত প্রকল্পসমূহ")}
                </p>
                <h2 data-split className="mt-2 font-display text-4xl font-normal tracking-[-0.02em]">
                  {t("Handover Projects", "হস্তান্তরিত স্থাপনাসমূহ")}
                </h2>
              </div>
              <span className="text-[14px] text-mute tabular-nums">
                {t("5 Completed Landmarks", "৫টি সমাপ্ত প্রকল্প")}
              </span>
            </div>

            {/* Uniform Landscape Prospectus Grid (no cropping of prospectus sheets) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {handover.map((project, idx) => (
                <div key={project.slug} data-col-parallax={idx % 3 === 1 ? "24" : "0"}>
                  <ProjectCard project={project} aspect="prospectus" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Chairman Message Editorial Split */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div data-split-panels className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div data-panel-left className="lg:col-span-5">
            <div className="aspect-[4/5] bg-surface border border-[var(--line)] overflow-hidden">
              <SafeImage
                src={company.chairman.photo}
                alt={company.chairman.name}
                fallbackLabel={company.chairman.name}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
          <div data-panel-right className="lg:col-span-7 space-y-5">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Chairman Message", "চেয়ারম্যানের বার্তা")}
            </p>
            <h2 className="font-display text-4xl font-normal tracking-[-0.02em] text-ink">
              {company.chairman.name}
            </h2>
            <p className="text-[14px] text-mute">
              {company.chairman.credentials} · {company.chairman.affiliation}
            </p>
            <blockquote className="text-[17px] text-ink/85 leading-relaxed border-l-2 border-accent pl-5">
              “{company.chairman.message[0]}”
            </blockquote>
            <TransitionLink
              to="/about"
              className="btn h-11 px-6 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink"
            >
              <span>{t("Read Full Message & Board", "সম্পূর্ণ বার্তা ও পরিচালনা পর্ষদ")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* 6. Dual Offices & Embedded Google Map */}
      <section className="bg-surface py-section">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <div data-split-panels className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-10">
            <div data-panel-left className="lg:col-span-5 space-y-4">
              <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
                {t("Visit Our Offices", "আমাদের অফিসসমূহ")}
              </p>
              <h2 className="font-display text-4xl font-normal tracking-[-0.02em]">
                {t("Let’s Find Your Dream Property", "আপনার স্বপ্নের প্রপার্টি খুঁজে নিন")}
              </h2>
            </div>

            <div data-panel-right className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="border border-[var(--line)] bg-ground p-5 space-y-1.5">
                <span className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium">
                  {t("Corporate Office", "কর্পোরেট অফিস")}
                </span>
                <p className="text-[15px] text-ink leading-relaxed">
                  {t(company.contact.corporateOffice, company.contact.corporateOfficeBn)}
                </p>
              </div>
              <div className="border border-[var(--line)] bg-ground p-5 space-y-1.5">
                <span className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium">
                  {t("Bashundhara Office", "বসুন্ধরা অফিস")}
                </span>
                <p className="text-[15px] text-ink leading-relaxed">
                  {t(company.contact.bashundharaOffice, company.contact.bashundharaOfficeBn)}
                </p>
              </div>
            </div>
          </div>

          <div
            data-reveal
            className="w-full h-[420px] border border-[var(--line)] bg-ground overflow-hidden"
          >
            <iframe
              src={company.contact.mapEmbedUrl}
              title="Omnitrust Properties Ltd. Location Map"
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
    </main>
  );
}
