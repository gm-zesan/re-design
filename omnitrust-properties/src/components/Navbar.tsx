import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import { useLang } from "../i18n/LanguageContext";
import { company } from "../data/company";

export default function Navbar() {
  const { pathname } = useLocation();
  const { lang, toggleLang, t } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const navLinks = [
    { to: "/", en: "Home", bn: "হোম" },
    { to: "/service", en: "Services & Projects", bn: "সেবা ও প্রকল্প" },
    { to: "/about", en: "About & Leadership", bn: "পরিচিতি ও নেতৃত্ব" },
    { to: "/contact", en: "Contact", bn: "যোগাযোগ" },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[120] focus:bg-ink focus:text-surface focus:px-4 focus:py-2 focus:text-sm"
      >
        {t("Skip to content", "মূল অংশে যান")}
      </a>

      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm text-ink border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 h-[76px] flex items-center justify-between gap-6">
          <TransitionLink
            to="/"
            className="flex items-center gap-3 shrink-0"
            aria-label="Omnitrust Properties Ltd. — Home"
          >
            <img
              src="/images/omnitrust-logo.png"
              alt="Omnitrust Properties Ltd."
              width={48}
              height={48}
              className="h-12 w-auto object-contain"
            />
            <div className="hidden sm:block pl-3 border-l border-[var(--line)]">
              <span className="block font-display text-xl font-medium tracking-[-0.02em] leading-none text-ink">
                Omnitrust
              </span>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-mute mt-1">
                Properties Ltd.
              </span>
            </div>
          </TransitionLink>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {navLinks.map((item) => {
              const active =
                item.to === "/"
                  ? pathname === "/"
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <TransitionLink
                  key={item.to}
                  to={item.to}
                  className={`text-[14px] font-medium tracking-[0.01em] link-underline py-1 ${
                    active ? "text-accent" : "text-ink/85 hover:text-ink"
                  }`}
                >
                  {lang === "bn" ? item.bn : item.en}
                </TransitionLink>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={company.contact.phoneHref}
              className="inline-flex items-center gap-1.5 text-[14px] text-mute hover:text-ink tabular-nums transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
              <span>{company.contact.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={toggleLang}
              className="h-9 px-3 text-[12px] font-medium uppercase tracking-[0.1em] border border-[var(--line)] text-ink hover:border-ink transition-colors"
              aria-label={lang === "en" ? "Switch to Bangla" : "Switch to English"}
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>

            <TransitionLink
              to="/contact"
              className="btn h-11 px-5 bg-ink text-surface inline-flex items-center gap-2 text-[14px] font-medium hover:bg-ink/90"
            >
              <span>{t("Schedule Consultation", "পরামর্শ নিন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="h-11 px-3 text-[12px] font-medium uppercase tracking-[0.1em] border border-[var(--line)] text-ink"
            >
              {lang === "en" ? "বাং" : "EN"}
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="h-11 w-11 inline-flex items-center justify-center border border-[var(--line)] text-ink"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Sibling mobile drawer outside <header> */}
      {open && (
        <div
          className="fixed inset-0 top-[76px] z-40 bg-surface text-ink flex flex-col justify-between px-6 py-8 overflow-y-auto lg:hidden border-t border-[var(--line)]"
          role="dialog"
          aria-label="Mobile Navigation"
        >
          <nav className="flex flex-col divide-y divide-[var(--line)]">
            {navLinks.map((item) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-4 font-display text-3xl font-light tracking-[-0.02em] flex items-center justify-between"
              >
                <span>{lang === "bn" ? item.bn : item.en}</span>
                <ArrowUpRight className="w-5 h-5 text-accent" aria-hidden="true" />
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-8 border-t border-[var(--line)] space-y-4">
            <a
              href={company.contact.phoneHref}
              className="flex items-center justify-between h-12 px-4 border border-[var(--line)] text-base tabular-nums"
            >
              <span>{t("Call Us", "কল করুন")}</span>
              <span>{company.contact.phoneDisplay}</span>
            </a>
            <TransitionLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn w-full h-12 bg-ink text-surface flex items-center justify-center gap-2 text-[15px] font-medium"
            >
              <span>{t("Schedule Consultation", "পরামর্শ নিন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      )}
    </>
  );
}
