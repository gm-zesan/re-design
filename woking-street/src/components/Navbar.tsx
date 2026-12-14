import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { wokingStreet } from "../data/wokingstreet";
import TransitionLink from "./TransitionLink";
import WokingStreetLogo from "./WokingStreetLogo";

const NAV_LINKS = [
  { to: "/", code: "01", label: "Home" },
  { to: "/menu", code: "02", label: "Menu" },
  { to: "/about", code: "03", label: "Story" },
  { to: "/contact", code: "04", label: "Contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[76px] bg-white/95 backdrop-blur-xl border-b border-[#e2e4e7] text-[#1a1816]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-full flex items-center justify-between gap-4">
        <TransitionLink to="/" className="flex items-center shrink-0">
          <WokingStreetLogo className="h-9 sm:h-10" />
        </TransitionLink>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <TransitionLink
                key={item.to}
                to={item.to}
                className={`text-xs uppercase tracking-[0.14em] font-semibold transition-colors ${
                  active ? "text-[#b8441e]" : "text-[#5a554f] hover:text-[#1a1816]"
                }`}
              >
                {item.label}
              </TransitionLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={wokingStreet.location.phoneHref}
            className="hidden xl:inline-flex items-center gap-2 text-xs font-mono-spec text-[#5a554f] hover:text-[#1a1816]"
          >
            <Phone className="w-3.5 h-3.5 text-[#b8441e]" />
            <span>{wokingStreet.location.phone}</span>
          </a>

          <TransitionLink
            to="/reserve"
            className="hidden sm:inline-flex items-center gap-1.5 h-[44px] px-6 rounded-[99px] bg-[#b8441e] hover:bg-[#963414] text-white text-xs uppercase tracking-[0.12em] font-semibold transition-colors"
          >
            <span>Reserve a Table</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </TransitionLink>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden w-11 h-11 flex flex-col items-end justify-center gap-2 cursor-pointer"
          >
            <span className="block h-[1.5px] w-7 bg-[#1a1816]" />
            <span className="block h-[1.5px] w-5 bg-[#1a1816]" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-[#0f2118] text-white flex flex-col justify-between p-6 md:p-12 min-h-[100svh]">
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <span className="font-display text-2xl font-semibold">Woking Street</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="w-11 h-11 flex items-center justify-center border border-white/25 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-4 my-auto" aria-label="Mobile">
            {[...NAV_LINKS, { to: "/reserve", code: "05", label: "Reserve a Table" }].map(
              (item) => (
                <TransitionLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-2 border-b border-white/10"
                >
                  <span className="font-mono-spec text-xs text-[#e7b848]">{item.code}</span>
                  <span className="font-display text-4xl font-medium">{item.label}</span>
                </TransitionLink>
              )
            )}
          </nav>

          <div className="pt-6 border-t border-white/15 text-xs text-white/75 space-y-1">
            <p>{wokingStreet.location.address}</p>
            <p className="font-mono-spec text-white">{wokingStreet.location.phone}</p>
          </div>
        </div>
      )}
    </header>
  );
}
