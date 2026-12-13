import { type FormEvent, useState } from "react";
import { bdhousing } from "../data/bdhousing";
import TransitionLink from "./TransitionLink";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0e1612] text-white border-t border-white/12">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-16 border-b border-white/12">
          <div className="lg:col-span-5 space-y-6">
            <img
              src={bdhousing.assets.logo}
              alt="bdHousing.com"
              className="h-9 w-auto object-contain"
            />
            <p className="text-sm text-[#b6c2ba] leading-relaxed max-w-md">
              {bdhousing.footerBio}
            </p>

            {subscribed ? (
              <p className="text-sm text-[#33a148]">
                Thank you — subscribed to bdHousing newsletter updates.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-wrap sm:flex-nowrap items-center gap-2 max-w-md"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your E-mail Address"
                  className="flex-1 min-w-[200px] h-[44px] px-5 rounded-[99px] bg-white/10 border border-white/15 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#33a148]"
                />
                <button
                  type="submit"
                  className="h-[44px] px-7 rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white text-xs uppercase tracking-[0.12em] font-semibold transition-colors shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                Quick Links
              </p>
              <ul className="space-y-2.5 text-sm text-[#b6c2ba]">
                <li>
                  <TransitionLink to="/properties" className="hover:text-white">
                    Search Properties
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/properties?purpose=Sale" className="hover:text-white">
                    Properties for Sale
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/properties?purpose=Rent" className="hover:text-white">
                    Properties for Rent
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/roommates" className="hover:text-white">
                    Roommates &amp; Paying Guest
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/developers" className="hover:text-white">
                    Premium Developers
                  </TransitionLink>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                About bdHousing
              </p>
              <ul className="space-y-2.5 text-sm text-[#b6c2ba]">
                <li>
                  <TransitionLink to="/about" className="hover:text-white">
                    About Us
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/jobs" className="hover:text-white">
                    Real Estate Jobs
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/blog" className="hover:text-white">
                    Real Estate News &amp; Blog
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/contact" className="hover:text-white">
                    Post Your Requirement
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/contact" className="hover:text-white">
                    Contact Us
                  </TransitionLink>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                Dhaka Office
              </p>
              <p className="text-sm text-[#b6c2ba] leading-relaxed">
                {bdhousing.contact.address}
              </p>
              <a
                href={bdhousing.contact.phoneHref}
                className="block text-base font-semibold text-white hover:text-[#faaa39]"
              >
                {bdhousing.contact.phoneDisplay}
              </a>
              <p className="text-xs text-[#b6c2ba]">{bdhousing.contact.emails.info}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#b6c2ba]">
          <p>© 2001–{new Date().getFullYear()} bdhousing.com All rights reserved. {bdhousing.parent}</p>
          <div className="flex flex-wrap gap-5">
            {bdhousing.contact.socials.map((s) => (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#33a148] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
