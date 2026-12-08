import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import SafeImage from "../components/SafeImage";
import TransitionLink from "../components/TransitionLink";

export default function InteriorPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="pt-[72px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-12 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          {t("Interior Architecture Division", "অভ্যন্তরীণ স্থাপত্য বিভাগ")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-light tracking-[-0.03em] max-w-4xl">
          {t(company.interior.headline.en, company.interior.headline.bn)}
        </h1>
        <p data-reveal className="mt-6 text-lead text-mute max-w-2xl">
          {t(company.interior.description.en, company.interior.description.bn)}
        </p>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl font-light">
              {t("Capabilities", "সেবাসমূহ")}
            </h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {company.interior.services.map((srv, idx) => (
              <div key={srv.en} className="py-5 flex items-center justify-between gap-4">
                <span className="text-[18px] text-ink">{t(srv.en, srv.bn)}</span>
                <span className="text-[13px] tabular-nums text-mute">0{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {company.interior.gallery.map((img, i) => (
            <div key={img} data-img-reveal className="aspect-[4/3] bg-surface">
              <SafeImage
                src={img}
                alt={`Max Interior completed space ${i + 1}`}
                fallbackLabel={`Max Interior — 0${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-14 pt-10 border-t border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="font-display text-3xl font-light">
            {t("Commission an interior consultation.", "ইন্টেরিয়র পরামর্শের জন্য যোগাযোগ করুন।")}
          </p>
          <TransitionLink
            to="/contact"
            className="btn h-12 px-7 bg-accent text-[#101113] text-[15px] font-semibold inline-flex items-center gap-2 shrink-0 hover:bg-accent/90"
          >
            <span>{t("Book Consultation", "পরামর্শ বুক করুন")}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>
      </section>
    </main>
  );
}
