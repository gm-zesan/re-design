import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function AboutPage() {
  const { t } = useLang();
  const scope = useRef<HTMLDivElement>(null);
  useMotion(scope);

  return (
    <div ref={scope} className="pt-[78px] bg-[var(--bg-paper)] text-[var(--ink-navy)]">
      <section className="bg-[var(--bg-navy)] text-[var(--ink-light)] pt-14 pb-16 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <p
            data-hero-reveal
            className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4"
          >
            {t(company.about.eyebrowEn, company.about.eyebrowBn)}
          </p>
          <h1
            data-hero-split
            className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] max-w-4xl"
          >
            {t(company.about.titleEn, company.about.titleBn)}
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5">
            <div data-img-reveal className="aspect-[4/5] bg-[var(--bg-navy)] border border-[var(--border-light)] overflow-hidden">
              <img
                src={company.assets.aboutImage}
                alt="Saad Realtors"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg text-[var(--ink-muted)] leading-relaxed">
              {t(company.about.paragraphsEn[0], company.about.paragraphsBn[0])}
            </p>
            <p className="text-lg text-[var(--ink-muted)] leading-relaxed">
              {t(company.about.paragraphsEn[1], company.about.paragraphsBn[1])}
            </p>
            <div className="pt-4">
              <TransitionLink
                to="/properties"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[var(--bg-navy)] text-[var(--ink-light)] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[var(--accent-gold)] hover:text-[var(--bg-navy)] transition-colors"
              >
                <span>{t("Explore All 37 Properties", "সকল ৩৭টি প্রপার্টি দেখুন")}</span>
                <ArrowUpRight className="w-4 h-4" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>

      {/* All 6 Testimonials */}
      <section className="py-20 bg-white border-t border-[var(--border-light)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold-deep)] mb-3">
            {t("Client Reviews", "ক্লায়েন্ট মতামত")}
          </p>
          <h2 className="font-serif text-3xl lg:text-4xl mb-12">
            {t("What Our Clients Say", "আমাদের ক্লায়েন্টদের অভিজ্ঞতা")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {company.testimonials.map((item) => (
              <article
                key={item.name}
                data-reveal
                className="p-7 bg-[var(--bg-paper)] border border-[var(--border-light)] flex flex-col justify-between gap-6"
              >
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  “{item.quote}”
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-light)]">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-11 h-11 object-cover border border-[var(--border-light)]"
                  />
                  <div>
                    <p className="font-serif text-lg leading-tight">{item.name}</p>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold-deep)]">
                      {item.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
