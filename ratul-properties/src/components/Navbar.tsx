import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import { COMPANY } from "../data/company";

const NAV_LINKS = [
  { label: "Properties", to: "/properties" },
  { label: "New Projects", to: "/new-projects" },
  { label: "Areas", to: "/areas" },
  { label: "About", to: "/about" },
  { label: "Home Loan", to: "/home-loan" },
  { label: "Blog", to: "/blog" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-50 bg-ground/95 backdrop-blur-sm text-ink border-b border-ink/15 transition-colors duration-300">
      <div className="mx-auto flex h-16 md:h-20 max-w-[1500px] items-center justify-between px-6 md:px-12">
        <TransitionLink
          to="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="Ratul Properties Limited Home"
        >
          <img
            src="/images/brand/logo.png"
            alt="Ratul Properties Limited"
            className="h-9 md:h-11 w-auto object-contain"
          />
        </TransitionLink>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-8 text-[14px] font-medium"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.to ||
              (item.to !== "/" && pathname.startsWith(item.to));
            return (
              <TransitionLink
                key={item.to}
                to={item.to}
                className={`link-underline py-1 transition-opacity ${
                  active
                    ? "opacity-100 border-b-2 border-accent"
                    : "opacity-75 hover:opacity-100"
                }`}
              >
                {item.label}
              </TransitionLink>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a
            href={`tel:${COMPANY.phones[1]}`}
            className="flex items-center gap-2 text-[13px] tabular-nums opacity-80 hover:opacity-100"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>01322 840012</span>
          </a>
          <TransitionLink
            to="/contact"
            className="btn inline-flex h-11 items-center gap-2 px-5 text-[14px] font-medium border border-ink bg-ink text-ground hover:bg-transparent hover:text-ink"
          >
            <span>Book Viewing</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex h-11 w-11 items-center justify-center"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </header>

    {/* Mobile Menu */}
    {open && (
      <div className="lg:hidden fixed inset-0 top-16 z-50 overflow-y-auto border-t border-ink/15 bg-ground text-ink px-6 py-8">
        <nav aria-label="Mobile" className="flex flex-col gap-4 pb-12">
          {NAV_LINKS.map((item) => (
            <TransitionLink
              key={item.to}
              to={item.to}
              className="font-display text-3xl font-light py-1 border-b border-ink/10"
            >
              {item.label}
            </TransitionLink>
          ))}
          <TransitionLink
            to="/list-property"
            className="font-display text-3xl font-light py-1 border-b border-ink/10"
          >
            List Your Property
          </TransitionLink>
          <div className="pt-4 flex flex-col gap-3">
            <TransitionLink
              to="/contact"
              className="btn flex h-12 items-center justify-center gap-2 bg-ink text-ground text-[15px] font-medium"
            >
              <span>Book a Viewing</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
            <a
              href={`tel:${COMPANY.phones[1]}`}
              className="flex h-12 items-center justify-center gap-2 border border-ink/25 text-[15px] tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{COMPANY.phones[1]}</span>
            </a>
          </div>
        </nav>
      </div>
    )}
    </>
  );
}
