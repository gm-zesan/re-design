import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { amana } from "../data/amana";
import TransitionLink from "./TransitionLink";
import AmanaLogo from "./AmanaLogo";

const NAV_LINKS = [
  { to: "/", code: "01", label: "Home" },
  { to: "/projects", code: "02", label: "Projects" },
  { to: "/about", code: "03", label: "About" },
  { to: "/management", code: "04", label: "Management" },
  { to: "/media", code: "05", label: "Media" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[76px] bg-white/95 backdrop-blur-xl border-b border-[#dde3ea] text-[#132538]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-full flex items-center justify-between gap-4">
        {/* Crisp Vector Amana Consortium Logo */}
        <TransitionLink to="/" className="flex items-center shrink-0">
          <AmanaLogo className="h-9 sm:h-10" />
        </TransitionLink>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <TransitionLink
                key={item.to}
                to={item.to}
                className={`text-xs uppercase tracking-[0.14em] font-semibold transition-colors ${
                  active ? "text-[#dd1818]" : "text-[#4a5a6a] hover:text-[#132538]"
                }`}
              >
                {item.label}
              </TransitionLink>
            );
          })}
        </nav>

        {/* Right Hotline + Contact CTA + Drawer Trigger */}
        <div className="flex items-center gap-4">
          <a
            href={amana.hotlineHref}
            className="hidden xl:inline-flex items-center gap-2 text-xs font-mono-spec text-[#4a5a6a] hover:text-[#132538]"
          >
            <Phone className="w-3.5 h-3.5 text-[#dd1818]" />
            <span>{amana.hotline}</span>
          </a>

          <TransitionLink
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 h-[40px] px-5 rounded-[99px] bg-[#dd1818] hover:bg-[#b81212] text-white text-xs uppercase tracking-[0.12em] font-semibold transition-colors"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </TransitionLink>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden w-10 h-10 flex flex-col items-end justify-center gap-2 cursor-pointer"
          >
            <span className="block h-[1.5px] w-7 bg-[#132538]" />
            <span className="block h-[1.5px] w-5 bg-[#132538]" />
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Architectural Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-[#132538] text-white flex flex-col justify-between p-6 md:p-12 min-h-[100svh]">
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <span className="font-display text-lg font-semibold tracking-tight">
              Amana Consortium Ltd.
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 flex items-center justify-center border border-white/25 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-4 my-auto" aria-label="Mobile">
            {[...NAV_LINKS, { to: "/contact", code: "06", label: "Contact Us" }].map((item) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-2 border-b border-white/10"
              >
                <span className="font-mono-spec text-xs text-[#dd1818]">{item.code}</span>
                <span className="font-display text-3xl font-medium">{item.label}</span>
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/15 text-xs text-white/75 space-y-1">
            <p>{amana.offices[0].address}</p>
            <p className="font-mono-spec text-white">
              {amana.hotline} · {amana.workingHours}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
