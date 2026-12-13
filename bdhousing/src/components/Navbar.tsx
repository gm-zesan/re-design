import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import { bdhousing } from "../data/bdhousing";
import TransitionLink from "./TransitionLink";

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
  }, [pathname]);

  const isOverlayHero = pathname === "/" && !scrolled;

  const navItems = [
    { to: "/", code: "01", label: "Home" },
    { to: "/properties?purpose=Sale", code: "02", label: "For Sale" },
    { to: "/properties?purpose=Rent", code: "03", label: "For Rent" },
    { to: "/roommates", code: "04", label: "Roommates" },
    { to: "/developers", code: "05", label: "Developers" },
    { to: "/jobs", code: "06", label: "Jobs" },
    { to: "/blog", code: "07", label: "Blog" },
    { to: "/about", code: "08", label: "About Us" },
    { to: "/contact", code: "09", label: "Contact" },
  ];

  const renderMegaMenu = (purpose: "Sale" | "Rent", groups: Record<string, string[]>) => (
    <div className="absolute left-0 top-full pt-3 w-[560px] z-50">
      <div className="bg-white text-[#111814] border border-[#e2e6e3] rounded-[14px] shadow-[0_24px_64px_rgba(14,22,18,0.18)] p-6">
        <div className="grid grid-cols-3 gap-6">
          {Object.entries(groups).map(([groupTitle, categories]) => (
            <div key={groupTitle} className="space-y-2.5">
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#33a148]">
                {groupTitle}
              </p>
              <ul className="space-y-1.5">
                {categories.map((cat) => (
                  <li key={cat}>
                    <TransitionLink
                      to={`/properties?purpose=${purpose}&category=${encodeURIComponent(cat)}`}
                      onClick={() => setActiveDropdown(null)}
                      className="text-xs text-[#556159] hover:text-[#111814] hover:underline transition-colors block py-0.5"
                    >
                      {cat}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5 pt-4 border-t border-[#e2e6e3] flex items-center justify-between">
          <TransitionLink
            to={`/properties?purpose=${purpose}`}
            onClick={() => setActiveDropdown(null)}
            className="text-xs uppercase tracking-[0.12em] font-semibold text-[#33a148] hover:text-[#257e36]"
          >
            Browse All {purpose === "Sale" ? "For Sale" : "For Rent"}
          </TransitionLink>
          <TransitionLink
            to="/contact"
            onClick={() => setActiveDropdown(null)}
            className="text-xs font-medium text-[#111814] hover:text-[#33a148]"
          >
            Sell Your Property Here →
          </TransitionLink>
        </div>
      </div>
    </div>
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 h-[76px] transition-all duration-500 border-b ${
        isOverlayHero
          ? "bg-transparent border-white/15 text-white"
          : "bg-white/90 backdrop-blur-2xl border-[#e2e6e3] text-[#111814] shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-full flex items-center justify-between gap-4">
        {/* Real bdHousing Brand Logo with transparent background */}
        <TransitionLink to="/" className="flex items-center shrink-0">
          <img
            src={bdhousing.assets.logo}
            alt="bdHousing.com"
            className="h-8 sm:h-9 w-auto object-contain"
          />
        </TransitionLink>

        {/* Desktop Quick Links with Mega-Menus */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          <TransitionLink
            to="/"
            className={`text-xs uppercase tracking-[0.12em] font-medium transition-colors ${
              isOverlayHero ? "text-white/85 hover:text-[#faaa39]" : "text-[#556159] hover:text-[#33a148]"
            }`}
          >
            Home
          </TransitionLink>

          {/* For Sale Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("sale")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <TransitionLink
              to="/properties?purpose=Sale"
              className={`inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] font-medium transition-colors py-2 ${
                isOverlayHero ? "text-white/85 hover:text-[#faaa39]" : "text-[#556159] hover:text-[#33a148]"
              }`}
            >
              <span>For Sale</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </TransitionLink>
            {activeDropdown === "sale" && renderMegaMenu("Sale", bdhousing.navigationCategories.forSale)}
          </div>

          {/* For Rent Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("rent")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <TransitionLink
              to="/properties?purpose=Rent"
              className={`inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] font-medium transition-colors py-2 ${
                isOverlayHero ? "text-white/85 hover:text-[#faaa39]" : "text-[#556159] hover:text-[#33a148]"
              }`}
            >
              <span>For Rent</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </TransitionLink>
            {activeDropdown === "rent" && renderMegaMenu("Rent", bdhousing.navigationCategories.forRent)}
          </div>

          <TransitionLink
            to="/roommates"
            className={`text-xs uppercase tracking-[0.12em] font-medium transition-colors ${
              isOverlayHero ? "text-white/85 hover:text-[#faaa39]" : "text-[#556159] hover:text-[#33a148]"
            }`}
          >
            Roommates
          </TransitionLink>

          <TransitionLink
            to="/developers"
            className={`text-xs uppercase tracking-[0.12em] font-medium transition-colors ${
              isOverlayHero ? "text-white/85 hover:text-[#faaa39]" : "text-[#556159] hover:text-[#33a148]"
            }`}
          >
            Developers
          </TransitionLink>

          <TransitionLink
            to="/jobs"
            className={`text-xs uppercase tracking-[0.12em] font-medium transition-colors ${
              isOverlayHero ? "text-white/85 hover:text-[#faaa39]" : "text-[#556159] hover:text-[#33a148]"
            }`}
          >
            Jobs
          </TransitionLink>

          {/* Blog Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("blog")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <TransitionLink
              to="/blog"
              className={`inline-flex items-center gap-1 text-xs uppercase tracking-[0.12em] font-medium transition-colors py-2 ${
                isOverlayHero ? "text-white/85 hover:text-[#faaa39]" : "text-[#556159] hover:text-[#33a148]"
              }`}
            >
              <span>Blog</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            </TransitionLink>
            {activeDropdown === "blog" && (
              <div className="absolute right-0 top-full pt-3 w-[190px] z-50">
                <div className="bg-white text-[#111814] border border-[#e2e6e3] rounded-[12px] shadow-[0_20px_48px_rgba(14,22,18,0.16)] p-2">
                  <TransitionLink
                    to="/blog?lang=en"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-[8px] text-xs font-medium text-[#556159] hover:bg-[#f4f6f4] hover:text-[#111814]"
                  >
                    English News
                  </TransitionLink>
                  <TransitionLink
                    to="/blog?lang=bn"
                    onClick={() => setActiveDropdown(null)}
                    className="block px-3.5 py-2.5 rounded-[8px] text-xs font-medium text-[#556159] hover:bg-[#f4f6f4] hover:text-[#111814]"
                  >
                    Bangla News (বাংলা)
                  </TransitionLink>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions: POST AD FREE + Contact Pill + 2-Line Drawer Trigger */}
        <div className="flex items-center gap-3">
          <TransitionLink
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 h-[40px] px-5 rounded-[99px] bg-[#faaa39] hover:bg-[#e59829] text-white text-xs uppercase tracking-[0.12em] font-semibold transition-colors"
          >
            <span>Post Ad Free</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </TransitionLink>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="w-10 h-10 flex flex-col items-end justify-center gap-2 group cursor-pointer"
          >
            <span
              className={`block h-[1.5px] w-7 transition-all group-hover:w-5 ${
                isOverlayHero ? "bg-white" : "bg-[#111814]"
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 transition-all group-hover:w-7 ${
                isOverlayHero ? "bg-white" : "bg-[#111814]"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Full-Screen Architectural Drawer */}
      {open && (
        <div className="fixed inset-0 z-50 bg-[#0e1612] text-white flex flex-col justify-between p-6 md:p-12 min-h-[100svh]">
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <img
              src={bdhousing.assets.logo}
              alt="bdHousing.com"
              className="h-8 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 text-white hover:text-[#33a148] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 py-8 max-w-3xl" aria-label="Mobile">
            {navItems.map((item) => (
              <TransitionLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between pb-4 border-b border-white/15 group"
              >
                <span className="text-3xl md:text-5xl tracking-[-0.03em] group-hover:text-[#33a148] transition-colors">
                  {item.label}
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-[#faaa39] tabular-nums">
                  {item.code}
                </span>
              </TransitionLink>
            ))}
          </nav>

          <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#b6c2ba]">
              {bdhousing.contact.address} · {bdhousing.contact.phoneDisplay}
            </p>
            <TransitionLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[99px] bg-[#33a148] text-white text-xs uppercase tracking-[0.14em] font-semibold"
            >
              <span>Post Your Requirement</span>
              <ArrowUpRight className="w-4 h-4" />
            </TransitionLink>
          </div>
        </div>
      )}
    </header>
  );
}
