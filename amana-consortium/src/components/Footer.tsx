import { amana } from "../data/amana";
import TransitionLink from "./TransitionLink";
import AmanaLogo from "./AmanaLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#dde3ea]">
      {/* Light Stone Upper Footer so original transparent black-wordmark logo reads cleanly */}
      <div className="bg-[#f5f7f9] text-[#132538]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <AmanaLogo className="h-10" />
            <p className="text-sm text-[#4a5a6a] leading-relaxed max-w-sm">
              {amana.whoWeAre.lead}
            </p>
            <p className="text-xs font-mono-spec text-[#132538]">
              {amana.workingHours} · {amana.hotline}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#dd1818] font-semibold">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#4a5a6a]">
              <li>
                <TransitionLink to="/" className="hover:text-[#132538]">
                  Home
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/projects" className="hover:text-[#132538]">
                  Projects &amp; EPC
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/about" className="hover:text-[#132538]">
                  About &amp; Concerns
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/management" className="hover:text-[#132538]">
                  Management Team
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/media" className="hover:text-[#132538]">
                  Media Corner
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/contact" className="hover:text-[#132538]">
                  Contact Us
                </TransitionLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#dd1818] font-semibold">
              Sister Concerns
            </p>
            <ul className="space-y-2.5 text-sm text-[#4a5a6a]">
              {amana.sisterConcerns.map((sc) => (
                <li key={sc.name}>
                  <TransitionLink to="/about" className="hover:text-[#132538]">
                    {sc.name}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#dd1818] font-semibold">
              Corporate Office
            </p>
            <p className="text-sm text-[#4a5a6a] leading-relaxed">{amana.offices[0].address}</p>
            <p className="text-xs font-mono-spec text-[#132538]">{amana.offices[0].phone}</p>
            <p className="text-xs font-mono-spec text-[#46739c]">{amana.offices[0].email}</p>
          </div>
        </div>
      </div>

      {/* Deep Logo-Navy Bottom Legal Bar */}
      <div className="bg-[#132538] text-white/80">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>{amana.copyright} All Rights Reserved.</span>
          <span className="font-mono-spec text-white/65">{amana.parentGroup}</span>
        </div>
      </div>
    </footer>
  );
}
