import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import { useLang } from "../i18n/LanguageContext";

export default function Navbar() {
  const { pathname } = useLocation();
  const { lang, toggleLang, t } = useLang();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const navLinks = [
    { to: "/explore", en: "Tours & Deals", bn: "ট্যুর ও অফার" },
    { to: "/destinations", en: "Destinations", bn: "গন্তব্যসমূহ" },
    { to: "/trip-plans", en: "Trip Planner", bn: "ট্রিপ প্ল্যানার" },
    { to: "/explore?category=Activities", en: "Activities", bn: "অ্যাক্টিভিটি" },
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
            aria-label="Tourgull — Home"
          >
            <img
              src="/images/tourgull-logo.png"
              alt="Tourgull"
              width={139}
              height={40}
              className="h-9 w-auto object-contain"
            />
          </TransitionLink>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            {navLinks.map((item) => {
              const active = pathname === item.to;
              return (
                <TransitionLink
                  key={item.en}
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
            <button
              type="button"
              onClick={toggleLang}
              className="h-9 px-3 text-[12px] font-medium uppercase tracking-[0.1em] border border-[var(--line)] text-ink hover:border-ink transition-colors"
              aria-label={lang === "en" ? "Switch to Bangla" : "Switch to English"}
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>

            <TransitionLink
              to="/trip-plans"
              className="btn h-11 px-5 bg-ink text-surface inline-flex items-center gap-2 text-[14px] font-medium hover:bg-ink/90"
            >
              <span>{t("Plan Your Trip", "ট্রিপ প্ল্যান করুন")}</span>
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
                key={item.en}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-4 font-display text-3xl font-light tracking-[-0.02em] flex items-center justify-between"
              >
                <span>{lang === "bn" ? item.bn : item.en}</span>
                <ArrowUpRight className="w-5 h-5 text-accent" aria-hidden="true" />
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-8 border-t border-[var(--line)]">
            <TransitionLink
              to="/trip-plans"
              onClick={() => setOpen(false)}
              className="btn w-full h-12 bg-ink text-surface flex items-center justify-center gap-2 text-[15px] font-medium"
            >
              <span>{t("Plan Your Trip", "ট্রিপ প্ল্যান করুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      )}
    </>
  );
}
