import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import TransitionLink from "./TransitionLink";

export default function Navbar() {
  const { lang, toggleLang, t } = useLang();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const navItems = [
    { to: "/", en: "Home", bn: "হোম" },
    { to: "/properties", en: "Properties", bn: "প্রপার্টিজ" },
    { to: "/about", en: "About Us", bn: "আমাদের সম্পর্কে" },
    { to: "/blog", en: "Insights", bn: "ব্লগ" },
    { to: "/faq", en: "FAQ", bn: "জিজ্ঞাসা" },
    { to: "/contact", en: "Contact", bn: "যোগাযোগ" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[var(--bg-navy)]/95 backdrop-blur-md border-b border-[var(--border-dark)]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 h-[78px] flex items-center justify-between gap-4">
        {/* Original Brand Logo */}
        <TransitionLink to="/" className="flex items-center gap-3 shrink-0">
          <img
            src={company.assets.headerLogo}
            alt="Saad Realtors"
            className="h-10 w-auto object-contain"
          />
        </TransitionLink>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {navItems.map((item) => {
            const active =
              item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
            return (
              <TransitionLink
                key={item.to}
                to={item.to}
                className={`text-xs uppercase tracking-[0.18em] whitespace-nowrap transition-colors ${
                  active
                    ? "text-[var(--accent-gold)] font-semibold"
                    : "text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
                }`}
              >
                {t(item.en, item.bn)}
              </TransitionLink>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLang}
            className="px-3 py-1.5 border border-[var(--border-dark)] font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-light)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
            aria-label={t("Switch to Bangla", "ইংরেজিতে পরিবর্তন করুন")}
          >
            {lang === "en" ? "বাংলা" : "EN"}
          </button>

          <TransitionLink
            to="/properties"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--accent-gold)] text-[var(--bg-navy)] text-[11px] uppercase tracking-[0.18em] font-semibold hover:bg-[var(--ink-light)] transition-colors"
          >
            <span>{t("All 37 Spaces", "সকল ৩৭টি প্রপার্টি")}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </TransitionLink>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 text-[var(--ink-light)] hover:text-[var(--accent-gold)]"
            aria-label={t("Open menu", "মেনু খুলুন")}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-[var(--bg-navy)] text-[var(--ink-light)] flex flex-col justify-between p-6 min-h-[100svh]">
          <div className="flex items-center justify-between pb-5 border-b border-[var(--border-dark)]">
            <img
              src={company.assets.headerLogo}
              alt="Saad Realtors"
              className="h-9 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 text-[var(--ink-light)] hover:text-[var(--accent-gold)]"
              aria-label={t("Close menu", "মেনু বন্ধ করুন")}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-4 py-8" aria-label="Mobile">
            {navItems.map((item, idx) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between pb-3 border-b border-[var(--border-dark)]"
              >
                <span className="font-serif text-3xl italic">
                  {t(item.en, item.bn)}
                </span>
                <span className="font-mono-tech text-xs text-[var(--accent-gold)]">
                  0{idx + 1}
                </span>
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-5 border-t border-[var(--border-dark)] space-y-4">
            <p className="font-mono-tech text-xs text-[var(--ink-light-muted)]">
              {company.contact.phoneDisplay} · {company.contact.email}
            </p>
            <TransitionLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="w-full py-4 bg-[var(--accent-gold)] text-[var(--bg-navy)] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2"
            >
              <span>{t("Schedule Viewing", "পরিদর্শন নির্ধারণ")}</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </div>
      )}
    </header>
  );
}
