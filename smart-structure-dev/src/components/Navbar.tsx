import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import TransitionLink from "./TransitionLink";
import BrandMark from "./BrandMark";

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isOverlayHero = pathname === "/" && !scrolled;

  const navItems = [
    { to: "/", code: "01", label: "Home" },
    { to: "/studies", code: "02", label: "Studies" },
    { to: "/contact", code: "03", label: "Contact Us" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-[78px] transition-all duration-500 border-b ${
        isOverlayHero
          ? "bg-transparent border-white/15 text-white"
          : "bg-white/85 backdrop-blur-2xl border-[#e2e2e2] text-black shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-full flex items-center justify-between gap-4">
        {/* Left: Bespoke Architectural Mark + Wordmark */}
        <TransitionLink to="/" className="flex items-center gap-3.5 shrink-0 group">
          <BrandMark tone={isOverlayHero ? "light" : "dark"} />
          <div className="flex flex-col leading-none">
            <span className="text-[13px] sm:text-[14px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap">
              Smart Structure
            </span>
            <span
              className={`text-[9px] uppercase tracking-[0.2em] whitespace-nowrap mt-1 ${
                isOverlayHero ? "text-white/75" : "text-[#534f4d]"
              }`}
            >
              &amp; Development Ltd
            </span>
          </div>
        </TransitionLink>

        {/* Right: Outlined Pill Button + 2-Line Hamburger Drawer Trigger (PL Group style) */}
        <div className="flex items-center gap-4">
          <TransitionLink
            to="/contact"
            className={`hidden sm:inline-flex items-center gap-2 h-[44px] px-6 rounded-[99px] border text-sm tracking-[-0.01em] transition-colors ${
              isOverlayHero
                ? "border-white/40 text-white hover:bg-white hover:text-black"
                : "border-black/25 text-black hover:bg-black hover:text-white"
            }`}
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>

          {/* 2-Line Minimalist Hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="w-11 h-11 flex flex-col items-end justify-center gap-2 group cursor-pointer"
          >
            <span
              className={`block h-[1.5px] w-8 transition-all group-hover:w-6 ${
                isOverlayHero ? "bg-white" : "bg-black"
              }`}
            />
            <span
              className={`block h-[1.5px] w-6 transition-all group-hover:w-8 ${
                isOverlayHero ? "bg-white" : "bg-black"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Full-Screen Architectural Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between p-6 md:p-12 min-h-[100svh]">
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <span className="text-xs uppercase tracking-[0.2em] text-[#dcb060]">
              Smart Structure &amp; Development Ltd
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 text-white hover:text-[#c83e07] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 py-10 max-w-3xl" aria-label="Primary">
            {navItems.map((item) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between pb-5 border-b border-white/15 group"
              >
                <span className="text-4xl md:text-6xl tracking-[-0.03em] group-hover:text-[#c83e07] transition-colors">
                  {item.label}
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-[#dcb060] tabular-nums">
                  {item.code}
                </span>
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#8a8a8a]">
              House No - 12 (Ground floor), Road No - 01, Block - F, Banani, Dhaka-1213
            </p>
            <TransitionLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[99px] bg-[#c83e07] text-white text-xs uppercase tracking-[0.14em]"
            >
              <span>Banani Desk</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </div>
      )}
    </header>
  );
}
