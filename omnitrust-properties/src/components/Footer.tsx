import { ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-ink text-surface border-t border-white/15">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-3 bg-surface px-3 py-2">
              <img
                src="/images/omnitrust-logo.png"
                alt="Omnitrust Properties Ltd."
                width={44}
                height={44}
                className="h-10 w-auto object-contain"
              />
              <span className="font-display text-xl font-medium text-ink">
                {company.name}
              </span>
            </div>
            <p className="text-white/80 text-[15px] max-w-sm leading-relaxed">
              {t(company.tagline.en, company.tagline.bn)}
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-[13px] uppercase tracking-[0.1em]">
              {company.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-white/75 hover:text-white transition-colors"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("Pages", "পৃষ্ঠাসমূহ")}
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <TransitionLink to="/" className="link-underline text-white/90 hover:text-white">
                  {t("Home", "হোম")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/service" className="link-underline text-white/90 hover:text-white">
                  {t("Services & Projects", "সেবা ও প্রকল্প")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/about" className="link-underline text-white/90 hover:text-white">
                  {t("About & Leadership", "পরিচিতি ও নেতৃত্ব")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/contact" className="link-underline text-white/90 hover:text-white">
                  {t("Contact", "যোগাযোগ")}
                </TransitionLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("Corporate Office", "কর্পোরেট অফিস")}
            </h2>
            <p className="text-[15px] text-white/85 leading-relaxed">
              {t(company.contact.corporateOffice, company.contact.corporateOfficeBn)}
            </p>
            <p className="pt-2 text-[14px] tabular-nums text-white/90">
              <a href={company.contact.phoneHref} className="hover:underline">
                {company.contact.phoneDisplay}
              </a>
            </p>
            <p className="text-[14px] text-white/80">
              <a href={`mailto:${company.contact.email}`} className="hover:underline">
                {company.contact.email}
              </a>
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("Bashundhara Office", "বসুন্ধরা অফিস")}
            </h2>
            <p className="text-[15px] text-white/85 leading-relaxed">
              {t(company.contact.bashundharaOffice, company.contact.bashundharaOfficeBn)}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/65">
          <p>© {new Date().getFullYear()} Omnitrust properties. {t("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।")}</p>
          <p>{t("Dhaka, Bangladesh", "ঢাকা, বাংলাদেশ")}</p>
        </div>
      </div>
    </footer>
  );
}
