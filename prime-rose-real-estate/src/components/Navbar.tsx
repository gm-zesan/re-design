import { useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Phone, X } from "lucide-react";
import { primerose } from "../data/primerose";
import TransitionLink from "./TransitionLink";
import PrimeRoseLogo from "./PrimeRoseLogo";

const NAV_LINKS = [
  { to: "/", code: "01", label: "Home" },
  { to: "/services", code: "02", label: "Services" },
  { to: "/developments", code: "03", label: "Developments" },
  { to: "/about", code: "04", label: "About" },
  { to: "/contact", code: "05", label: "Contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-[76px] bg-white/95 backdrop-blur-xl border-b border-[#dde2ea] text-[#142a4f]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-full flex items-center justify-between gap-4">
        <TransitionLink to="/" className="flex items-center shrink-0">
          <PrimeRoseLogo className="h-9 sm:h-10" />
        </TransitionLink>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.to;
            return (
              <TransitionLink
                key={item.to}
                to={item.to}
                className={`text-xs uppercase tracking-[0.14em] font-semibold transition-colors ${
                  active ? "text-[#9e1b32]" : "text-[#4e5d73] hover:text-[#142a4f]"
                }`}
              >
                {item.label}
              </TransitionLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={primerose.contact.primaryPhoneHref}
            className="hidden xl:inline-flex items-center gap-2 text-xs font-mono-spec text-[#4e5d73] hover:text-[#142a4f]"
          >
            <Phone className="w-3.5 h-3.5 text-[#9e1b32]" />
            <span>{primerose.contact.phones[0]}</span>
          </a>

          <a
            href={primerose.contact.whatsappPrimary}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 h-[40px] px-5 rounded-[99px] bg-[#9e1b32] hover:bg-[#7d1427] text-white text-xs uppercase tracking-[0.12em] font-semibold transition-colors"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden w-10 h-10 flex flex-col items-end justify-center gap-2 cursor-pointer"
          >
            <span className="block h-[1.5px] w-7 bg-[#142a4f]" />
            <span className="block h-[1.5px] w-5 bg-[#142a4f]" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-[#142a4f] text-white flex flex-col justify-between p-6 md:p-12 min-h-[100svh]">
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <span className="font-display text-2xl font-semibold">Prime Rose Real Estate Ltd.</span>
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
            {NAV_LINKS.map((item) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-2 border-b border-white/10"
              >
                <span className="font-mono-spec text-xs text-[#9e1b32]">{item.code}</span>
                <span className="font-display text-4xl font-medium">{item.label}</span>
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/15 text-xs text-white/75 space-y-1">
            <p>{primerose.contact.shortAddress}</p>
            <p className="font-mono-spec text-white">
              {primerose.contact.phones.join(" · ")}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
