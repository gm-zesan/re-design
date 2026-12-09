import { ArrowUpRight } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import TransitionLink from "./TransitionLink";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-[var(--bg-navy)] text-[var(--ink-light)] border-t border-[var(--border-dark)]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--border-dark)]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <img
              src={company.assets.footerLogo}
              alt="Saad Realtors"
              className="h-11 w-auto object-contain"
            />
            <p className="font-serif text-2xl leading-snug max-w-sm">
              {t(company.tagline.en, company.tagline.bn)}
            </p>
            <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed max-w-sm">
              {t(
                "Property management and consulting across Banani, Gulshan, Baridhara, and Tejgaon.",
                "বনানী, গুলশান, বারিধারা এবং তেজগাঁওয়ে প্রপার্টি ম্যানেজমেন্ট ও কনসাল্টিং সেবা।"
              )}
            </p>
          </div>

          {/* Short Links */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              {t("Short Links", "সংক্ষিপ্ত লিংক")}
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--ink-light-muted)]">
              <li>
                <TransitionLink to="/about" className="hover:text-[var(--ink-light)]">
                  {t("About Us", "আমাদের সম্পর্কে")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/properties" className="hover:text-[var(--ink-light)]">
                  {t("All Properties", "সকল প্রপার্টি")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/blog" className="hover:text-[var(--ink-light)]">
                  {t("Insights & Blog", "ব্লগ ও সংবাদ")}
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* Help Links */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              {t("Help & Legal", "সহায়তা ও নীতি")}
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--ink-light-muted)]">
              <li>
                <TransitionLink to="/faq" className="hover:text-[var(--ink-light)]">
                  {t("FAQ", "সাধারণ জিজ্ঞাসা")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/terms" className="hover:text-[var(--ink-light)]">
                  {t("Terms & Conditions", "শর্তাবলী")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/privacy" className="hover:text-[var(--ink-light)]">
                  {t("Privacy Policy", "গোপনীয়তা নীতি")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/contact" className="hover:text-[var(--ink-light)]">
                  {t("Contact", "যোগাযোগ")}
                </TransitionLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              {t("Have a Question?", "প্রশ্ন আছে?")}
            </p>
            <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed">
              {t(company.contact.address, company.contact.addressBn)}
            </p>
            <a
              href={company.contact.phoneHref}
              className="block font-serif text-2xl hover:text-[var(--accent-gold)] transition-colors"
            >
              {company.contact.phoneDisplay}
            </a>
            <a
              href={company.contact.emailHref}
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-[var(--ink-light-muted)] hover:text-[var(--accent-gold)]"
            >
              <span>{company.contact.email}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-serif text-3xl text-[var(--ink-light)]/90">
            Saad <span className="italic text-[var(--accent-gold)]">Realtors</span>
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-light-muted)]">
            Copyright © {new Date().getFullYear()} Saad Realtors. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
