import { useRef } from "react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import SafeImage from "../components/SafeImage";

export default function AboutPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      {/* Chairman Full Message */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-section border-b border-[var(--line)]">
        <div data-split-panels className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div data-panel-left className="lg:col-span-4 space-y-4">
            <div className="aspect-[4/5] bg-surface border border-[var(--line)] overflow-hidden">
              <SafeImage
                src={company.chairman.photo}
                alt={company.chairman.name}
                fallbackLabel={company.chairman.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="border-t border-[var(--line)] pt-4 space-y-1">
              <h2 className="font-display text-2xl font-normal text-ink">
                {company.chairman.name}
              </h2>
              <p className="text-[13px] text-accent font-medium">{company.chairman.credentials}</p>
              <p className="text-[14px] text-mute">{company.chairman.role}</p>
              <p className="text-[14px] text-mute">{company.chairman.affiliation}</p>
            </div>
          </div>

          <div data-panel-right className="lg:col-span-8 space-y-6">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Chairman Message", "চেয়ারম্যানের বার্তা")}
            </p>
            <h1 data-split className="font-display text-title font-normal tracking-[-0.03em]">
              {t("Real estate is a people-first business.", "রিয়েল এস্টেট একটি মানুষ-কেন্দ্রিক সেবা।")}
            </h1>
            <div className="space-y-5 text-[17px] text-mute leading-relaxed">
              {company.chairman.message.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-surface py-section border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="border-t border-[var(--line)] pt-6 space-y-3">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Our Vision", "আমাদের ভিশন")}
            </p>
            <p className="font-display text-3xl font-normal text-ink leading-snug">
              {t(company.vision.en, company.vision.bn)}
            </p>
          </div>
          <div className="border-t border-[var(--line)] pt-6 space-y-3">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Our Mission", "আমাদের মিশন")}
            </p>
            <p className="text-[17px] text-mute leading-relaxed">
              {t(company.mission.en, company.mission.bn)}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values (6) */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-3">
          {t("Core Values", "মূল্যবোধ")}
        </p>
        <h2 data-split className="font-display text-4xl font-normal tracking-[-0.02em] mb-10">
          {t("Principles that guide every structure", "আমাদের প্রতিটি কাজের মূলনীতি")}
        </h2>
        <div
          data-quote-group
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--line)] border border-[var(--line)]"
        >
          {company.coreValues.map((cv) => (
            <div key={cv.code} data-quote-item className="bg-surface p-7 space-y-2.5">
              <span className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium">
                {cv.code}
              </span>
              <h3 className="font-display text-2xl font-normal text-ink">
                {t(cv.title, cv.titleBn)}
              </h3>
              <p className="text-[15px] text-mute leading-relaxed">
                {t(cv.detail, cv.detailBn)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Board of Directors (10 Members) */}
      <section className="bg-surface py-section">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium mb-3">
            {t("Leadership", "পরিচালনা পর্ষদ")}
          </p>
          <h2 data-split className="font-display text-4xl font-normal tracking-[-0.02em] mb-10">
            {t("Board of Directors", "পরিচালনা পর্ষদের সদস্যবৃন্দ")}
          </h2>

          <div data-stagger className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {company.boardOfDirectors.map((member, idx) => (
              <div
                key={member.name}
                data-stagger-item
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
              >
                <span className="sm:col-span-2 text-[13px] text-mute tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="sm:col-span-6 font-display text-2xl font-normal text-ink">
                  {member.name}
                </span>
                <span className="sm:col-span-4 text-[13px] uppercase tracking-[0.12em] text-accent font-medium sm:text-right">
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
