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
    { to: "/", en: "Overview", bn: "পরিচিতি" },
    { to: "/portfolio", en: "Dossier", bn: "ডসিয়ার" },
    { to: "/contact", en: "Advisory", bn: "পরামর্শ" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0B0B0A]/88 backdrop-blur-md border-b border-[var(--border-dark)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 h-[76px] grid grid-cols-2 lg:grid-cols-3 items-center">
        {/* Left: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {navItems.map((item) => {
            const active = pathname === item.to;
            return (
              <TransitionLink
                key={item.to}
                to={item.to}
                className={`text-xs uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? "text-[var(--accent)] font-medium"
                    : "text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
                }`}
              >
                {t(item.en, item.bn)}
              </TransitionLink>
            );
          })}
        </nav>

        {/* Center / Left-on-mobile: Brand Monogram */}
        <TransitionLink
          to="/"
          className="flex items-center gap-3 lg:justify-center justify-self-start lg:justify-self-center group"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1"
              y="1"
              width="30"
              height="30"
              stroke="#C5A46D"
              strokeWidth="1.25"
            />
            <path
              d="M7 10h4M7 16h3.5M7 22h4M7 10v12M14 10v12M19 10v12M14 16h5M22.5 10v12h3.5"
              stroke="#F2EFE9"
              strokeWidth="1.4"
              strokeLinecap="square"
            />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg sm:text-xl tracking-[0.04em] whitespace-nowrap text-[var(--ink-light)] group-hover:text-[var(--accent)] transition-colors">
              Executive Homes
            </span>
            <span className="font-mono-tech text-[9px] uppercase tracking-[0.22em] whitespace-nowrap text-[var(--ink-light-muted)] mt-1">
              EHL · Banani Block-G
            </span>
          </div>
        </TransitionLink>

        {/* Right: Language & CTA / Mobile Trigger */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={toggleLang}
            className="px-3 py-1.5 border border-[var(--border-dark)] font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-light)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            aria-label={t("Switch language to Bangla", "ইংরেজিতে পরিবর্তন করুন")}
          >
            {lang === "en" ? "বাংলা" : "EN"}
          </button>

          <TransitionLink
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent)] text-[var(--bg-obsidian)] text-[11px] uppercase tracking-[0.18em] font-semibold hover:bg-[var(--ink-light)] transition-colors"
          >
            <span>{t("Banani Desk", "বনানী ডেস্ক")}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </TransitionLink>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 text-[var(--ink-light)] hover:text-[var(--accent)] transition-colors"
            aria-label={t("Open menu", "মেনু খুলুন")}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Obsidian Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-[var(--bg-obsidian)] text-[var(--ink-light)] flex flex-col justify-between p-6 min-h-[100svh]">
          <div className="flex items-center justify-between pb-6 border-b border-[var(--border-dark)]">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
              EHL — Executive Homes
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 text-[var(--ink-light)] hover:text-[var(--accent)]"
              aria-label={t("Close menu", "মেনু বন্ধ করুন")}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 py-10" aria-label="Mobile">
            {navItems.map((item, idx) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between pb-4 border-b border-[var(--border-dark)]"
              >
                <span className="font-serif text-4xl italic">
                  {t(item.en, item.bn)}
                </span>
                <span className="font-mono-tech text-xs text-[var(--accent)]">
                  0{idx + 1}
                </span>
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-[var(--border-dark)] space-y-4">
            <p className="font-mono-tech text-xs text-[var(--ink-light-muted)]">
              {t("Direct Hotline", "সরাসরি হটলাইন")}: {company.contact.phoneDisplay}
            </p>
            <TransitionLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="w-full py-4 bg-[var(--accent)] text-[var(--bg-obsidian)] text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2"
            >
              <span>{t("Book Consultation", "পরামর্শ নিন")}</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </div>
      )}
    </header>
  );
}
