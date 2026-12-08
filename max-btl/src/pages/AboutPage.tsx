import { useRef } from "react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";

export default function AboutPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="pt-[72px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-14 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          {t("MAX Group · Est. 2007", "ম্যাক্স গ্রুপ · প্রতিষ্ঠা ২০০৭")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-light tracking-[-0.03em] max-w-4xl">
          {t(
            "Built on MAX Group engineering & enduring client trust.",
            "ম্যাক্স গ্রুপের প্রকৌশলগত ভিত্তি ও গ্রাহকদের আস্থার ওপর নির্মিত।"
          )}
        </h1>
        <p data-reveal className="mt-6 text-lead text-mute max-w-3xl leading-relaxed">
          {t(company.philosophy.en, company.philosophy.bn)}
        </p>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-3 border-t border-[var(--line)] pt-6">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Our Vision", "আমাদের ভিশন")}
            </p>
            <p className="font-display text-3xl font-light text-ink leading-snug">
              {t(company.vision.en, company.vision.bn)}
            </p>
          </div>
          <div className="space-y-3 border-t border-[var(--line)] pt-6">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Our Mission", "আমাদের মিশন")}
            </p>
            <p className="text-[17px] text-mute leading-relaxed">
              {t(company.mission.en, company.mission.bn)}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface border-b border-[var(--line)] py-section">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Hospitality Venture", "হসপিটালিটি উদ্যোগ")}
            </p>
            <h2 className="font-display text-3xl font-light">Swiss International Hotel</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-[18px] text-ink leading-relaxed">
              {t(company.hospitalityPartner.en, company.hospitalityPartner.bn)}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="mb-10">
          <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
            {t("Verified Accolades & Certifications", "স্বীকৃতি ও সনদসমূহ")}
          </p>
          <h2 className="mt-2 font-display text-4xl font-light tracking-[-0.02em]">
            {t("Awards & Compliance", "পুরস্কার ও মানদণ্ড")}
          </h2>
        </div>

        <div data-stagger className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {company.awards.map((award) => (
            <div
              key={`${award.year}-${award.title}`}
              data-stagger-item
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
            >
              <span className="md:col-span-2 text-[14px] tabular-nums text-accent-ink font-medium">
                {award.year}
              </span>
              <span className="md:col-span-7 text-[17px] text-ink">
                {t(award.title, award.titleBn)}
              </span>
              <span className="md:col-span-3 text-[13px] uppercase tracking-[0.1em] text-mute md:text-right">
                {t(award.category, award.categoryBn)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
