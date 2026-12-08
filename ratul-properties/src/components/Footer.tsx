import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import TransitionLink from "./TransitionLink";
import { COMPANY } from "../data/company";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-ink/15 bg-ink text-ground">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-ground/15">
          <div className="md:col-span-5">
            <img
              src="/images/brand/logo-white.png"
              alt="Ratul Properties Limited"
              className="mb-5 h-10 w-auto object-contain"
            />
            <p className="text-[12px] uppercase tracking-[0.14em] text-ground/65 mb-2">
              A Sister Concern of {COMPANY.parentGroup} · Since {COMPANY.founded}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light tracking-[-0.02em] leading-[1.08]">
              {COMPANY.name}
            </h2>
            <p className="mt-4 max-w-md text-[15px] text-ground/75 leading-relaxed">
              {COMPANY.address}
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] tabular-nums">
              <a
                href={`tel:${COMPANY.phones[0]}`}
                className="link-underline text-ground/90"
              >
                {COMPANY.phones[0]}
              </a>
              <a
                href={`tel:${COMPANY.phones[1]}`}
                className="link-underline text-ground/90"
              >
                {COMPANY.phones[1]}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="link-underline text-ground/90"
              >
                {COMPANY.email}
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-[12px] uppercase tracking-[0.14em] text-ground/60 mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <TransitionLink to="/about" className="link-underline text-ground/85">
                  About Us
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/properties" className="link-underline text-ground/85">
                  All Properties
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/new-projects" className="link-underline text-ground/85">
                  New Projects
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/fair" className="link-underline text-ground/85">
                  Property Fair
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/career" className="link-underline text-ground/85">
                  Career
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/contact" className="link-underline text-ground/85">
                  Contact Us
                </TransitionLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-[12px] uppercase tracking-[0.14em] text-ground/60 mb-4">
              Solutions
            </p>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <TransitionLink to="/list-property" className="link-underline text-ground/85">
                  List Your Property
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/home-loan" className="link-underline text-ground/85">
                  Home Loan &amp; Banks
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/areas" className="link-underline text-ground/85">
                  Area Guides
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/blog" className="link-underline text-ground/85">
                  Blog
                </TransitionLink>
              </li>
              <li>
                <a
                  href="https://rupayancity.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 link-underline text-ground/85"
                >
                  <span>Rupayan City</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[12px] uppercase tracking-[0.14em] text-ground/60 mb-4">
              Newsletter
            </p>
            <p className="text-[14px] text-ground/75 mb-4">
              Subscribe here to get our latest updates through your email.
            </p>
            {subscribed ? (
              <p className="border border-ground/25 px-4 py-3 text-[14px] text-ground/90">
                Thank you. Newsletter preview recorded - for direct updates, email{" "}
                <a href={`mailto:${COMPANY.email}`} className="underline">
                  {COMPANY.email}
                </a>
                .
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="h-12 w-full border border-ground/30 bg-transparent px-4 text-[14px] text-ground placeholder:text-ground/50"
                />
                <button
                  type="submit"
                  className="btn h-12 shrink-0 border border-l-0 border-ground/30 bg-ground px-5 text-[14px] font-medium text-ink hover:bg-surface"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-ground/65">
          <p>Copyright © 2026 {COMPANY.name}.</p>
          <div className="flex flex-wrap gap-6">
            <TransitionLink to="/terms" className="link-underline">
              Terms &amp; Conditions
            </TransitionLink>
            <TransitionLink to="/privacy-policy" className="link-underline">
              Privacy Policy
            </TransitionLink>
            <TransitionLink to="/cookie-policy" className="link-underline">
              Cookie Policy
            </TransitionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
