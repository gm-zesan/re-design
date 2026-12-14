import { wokingStreet } from "../data/wokingstreet";
import TransitionLink from "./TransitionLink";
import WokingStreetLogo from "./WokingStreetLogo";

export default function Footer() {
  return (
    <footer className="border-t border-[#e2e4e7]">
      <div className="bg-[#f4f5f6] text-[#1a1816]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <WokingStreetLogo className="h-10" />
            <p className="text-sm text-[#5a554f] leading-relaxed max-w-sm">
              {wokingStreet.facebookBio}.
            </p>
            <p className="text-xs font-mono-spec text-[#b8441e]">{wokingStreet.tagline}</p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#b8441e] font-semibold">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#5a554f]">
              <li>
                <TransitionLink to="/" className="hover:text-[#1a1816]">
                  Home
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/menu" className="hover:text-[#1a1816]">
                  Full BDT Menu
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/reserve" className="hover:text-[#1a1816]">
                  Reserve a Table
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/about" className="hover:text-[#1a1816]">
                  Our Story
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/contact" className="hover:text-[#1a1816]">
                  Location &amp; Contact
                </TransitionLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#b8441e] font-semibold">
              Order &amp; Social
            </p>
            <ul className="space-y-2.5 text-sm text-[#5a554f]">
              <li>
                <a
                  href={wokingStreet.links.foodpandaDelivery}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#1a1816]"
                >
                  Foodpanda Delivery
                </a>
              </li>
              <li>
                <a
                  href={wokingStreet.links.foodpandaPickup}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#1a1816]"
                >
                  Foodpanda Pickup
                </a>
              </li>
              <li>
                <a
                  href={wokingStreet.links.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#1a1816]"
                >
                  Instagram (@wokingstreet)
                </a>
              </li>
              <li>
                <a
                  href={wokingStreet.links.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#1a1816]"
                >
                  Facebook (19K Followers)
                </a>
              </li>
              <li>
                <a
                  href={wokingStreet.links.tiktok}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#1a1816]"
                >
                  TikTok (@wokingst.bd)
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.16em] text-[#b8441e] font-semibold">
              Dhanmondi · 8th Floor
            </p>
            <p className="text-sm text-[#5a554f] leading-relaxed">
              {wokingStreet.location.address}
            </p>
            <p className="text-xs font-mono-spec text-[#1a1816]">{wokingStreet.location.phone}</p>
            <p className="text-xs font-mono-spec text-[#5a554f]">{wokingStreet.location.email}</p>
          </div>
        </div>
      </div>

      <div className="bg-[#0f2118] text-white/80">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>
            © 2026 Woking Street ({wokingStreet.banglaName}) · Opened {wokingStreet.opened}
          </span>
          <span className="font-mono-spec text-white/65">{wokingStreet.vatNote}</span>
        </div>
      </div>
    </footer>
  );
}
