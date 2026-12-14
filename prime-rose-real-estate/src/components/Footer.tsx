import { primerose } from "../data/primerose";
import TransitionLink from "./TransitionLink";
import PrimeRoseLogo from "./PrimeRoseLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#dde2ea]">
      <div className="bg-[#f6f7f9] text-[#142a4f]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <PrimeRoseLogo className="h-10" />
            <p className="text-sm text-[#4e5d73] leading-relaxed max-w-sm">
              {primerose.tagline}. {primerose.pillarsTag}.
            </p>
            <p className="text-xs font-mono-spec text-[#142a4f]">
              {primerose.contact.hours}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#9e1b32] font-semibold">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#4e5d73]">
              <li>
                <TransitionLink to="/" className="hover:text-[#142a4f]">
                  Home
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/services" className="hover:text-[#142a4f]">
                  Services
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/developments" className="hover:text-[#142a4f]">
                  Developments
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/about" className="hover:text-[#142a4f]">
                  About Us
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/contact" className="hover:text-[#142a4f]">
                  Contact
                </TransitionLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#9e1b32] font-semibold">
              Capabilities
            </p>
            <ul className="space-y-2.5 text-sm text-[#4e5d73]">
              {primerose.services.map((s) => (
                <li key={s.code}>
                  <TransitionLink to="/services" className="hover:text-[#142a4f]">
                    {s.title}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#9e1b32] font-semibold">
              Dhaka Cantonment Office
            </p>
            <p className="text-sm text-[#4e5d73] leading-relaxed">{primerose.contact.address}</p>
            <p className="text-xs font-mono-spec text-[#142a4f]">
              {primerose.contact.phones.join(" · ")}
            </p>
            <p className="text-xs font-mono-spec text-[#4e5d73]">
              {primerose.contact.emails.join(" · ")}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#142a4f] text-white/80">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>© 2026 Prime Rose Real Estate Ltd. All Rights Reserved.</span>
          <span className="font-mono-spec text-white/65">
            Contact Person: {primerose.contactPerson} · Google Rating {primerose.rating.score}
          </span>
        </div>
      </div>
    </footer>
  );
}
