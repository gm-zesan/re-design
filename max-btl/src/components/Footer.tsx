import { ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-surface text-ink border-t border-[var(--line)]">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[var(--line)]">
          <div className="lg:col-span-5 space-y-5">
            <img
              src="/images/max-logo.png"
              alt="Max Building Technologies Limited"
              width={88}
              height={40}
              className="h-10 w-auto object-contain"
            />
            <p className="font-display text-2xl font-medium tracking-[-0.02em] text-ink">
              {company.name}
            </p>
            <p className="text-mute text-[15px] max-w-md leading-relaxed">
              {t(company.tagline.en, company.tagline.bn)}
            </p>
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-accent-ink">
              {t("A Sister Concern of MAX Group · Since 2007", "ম্যাক্স গ্রুপের একটি অঙ্গপ্রতিষ্ঠান · ২০০৭ থেকে")}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Navigation", "নেভিগেশন")}
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <TransitionLink to="/projects" className="link-underline text-ink/90 hover:text-ink">
                  {t("Completed, Ongoing & Upcoming", "সমাপ্ত, চলমান ও আসন্ন প্রকল্প")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/jolshiri" className="link-underline text-ink/90 hover:text-ink">
                  {t("Jolshiri Abashon (16 Plots)", "জলসিঁড়ি আবাসন (১৬টি প্লট)")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/interior" className="link-underline text-ink/90 hover:text-ink">
                  {t("Max Interior Division", "ম্যাক্স ইন্টেরিয়র বিভাগ")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/about" className="link-underline text-ink/90 hover:text-ink">
                  {t("Philosophy, Vision & Awards", "দর্শন, ভিশন ও পুরস্কার")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/contact" className="link-underline text-ink/90 hover:text-ink">
                  {t("Corporate Office & Contact", "কর্পোরেট অফিস ও যোগাযোগ")}
                </TransitionLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute">
              {t("Corporate Office", "কর্পোরেট অফিস")}
            </h2>
            <p className="text-[14px] text-ink/90 leading-relaxed">
              {t(company.contact.officeAddress, company.contact.officeAddressBn)}
            </p>
            <div className="pt-1 space-y-1 font-mono text-[13px] tabular-nums">
              <p>
                <span className="text-mute mr-2">{t("Mobile:", "মোবাইল:")}</span>
                <a href={company.contact.phoneHref} className="hover:text-accent-ink transition-colors">
                  {company.contact.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-mute mr-2">{t("TNT:", "টিএনটি:")}</span>
                <a href={company.contact.tntHref} className="hover:text-accent-ink transition-colors">
                  {company.contact.tntDisplay}
                </a>
              </p>
              <p>
                <span className="text-mute mr-2">{t("Email:", "ইমেইল:")}</span>
                <a href={`mailto:${company.contact.email}`} className="hover:text-accent-ink transition-colors">
                  {company.contact.email}
                </a>
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-[0.1em]">
              {company.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-mute hover:text-accent-ink transition-colors"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1" />
        </div>

        {/* Original 6-Image Footer Instagram Gallery */}
        <div className="py-8 border-b border-[var(--line)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-mute">
              Instagram · @maxbtlbd
            </p>
            <a
              href="https://www.instagram.com/maxbtlbd/"
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 text-[14px] text-ink hover:text-accent-ink transition-colors"
            >
              <span>{t("Follow Architectural Updates", "ইনস্টাগ্রামে দেখুন")}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
          <div className="grid grid-cols-6 gap-2 max-w-md w-full">
            {company.instagramGallery.map((img, i) => (
              <a
                key={img}
                href="https://www.instagram.com/maxbtlbd/"
                target="_blank"
                rel="noreferrer"
                className="aspect-square overflow-hidden border border-[var(--line)] bg-ground block group"
              >
                <img
                  src={img}
                  alt={`Max BTL Instagram ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[12px] text-mute">
          <p>
            © {new Date().getFullYear()} {company.name}.{" "}
            {t("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।")}
          </p>
          <p>{t("Max Space · Dhaka & Cox's Bazar", "ম্যাক্স স্পেস · ঢাকা ও কক্সবাজার")}</p>
        </div>
      </div>
    </footer>
  );
}
