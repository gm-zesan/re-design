import { type FormEvent, useState } from "react";
import { company } from "../data/company";
import TransitionLink from "./TransitionLink";
import BrandMark from "./BrandMark";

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
    <footer className="bg-black text-[#fbfbfb] border-t border-white/12">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-white/12">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-[clamp(2.25rem,4vw,4rem)] leading-[1.05] tracking-[-0.04em] font-normal max-w-lg">
              Own the Structure, Build With Certainty.
            </h2>
            <p className="text-sm text-[#8a8a8a] max-w-md">
              Receive project briefings and Banani Block-F updates directly.
            </p>

            {subscribed ? (
              <p className="text-sm text-[#dcb060]">
                Thank you — your briefing request is noted.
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
                  placeholder="Enter your email"
                  className="flex-1 min-w-[200px] h-[44px] px-5 rounded-[99px] bg-white/15 border border-white/15 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#c83e07]"
                />
                <button
                  type="submit"
                  className="h-[44px] px-7 rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white text-xs uppercase tracking-[0.12em] font-medium transition-colors shrink-0 cursor-pointer"
                >
                  Submit
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-10">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#686868]">Company</p>
              <ul className="space-y-2.5 text-base">
                <li>
                  <TransitionLink to="/" className="hover:text-[#c83e07] transition-colors">
                    Home
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/studies" className="hover:text-[#c83e07] transition-colors">
                    Studies
                  </TransitionLink>
                </li>
                <li>
                  <TransitionLink to="/contact" className="hover:text-[#c83e07] transition-colors">
                    Contact Us
                  </TransitionLink>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[#686868]">Banani Office</p>
              <p className="text-sm text-[#c2beb4] leading-relaxed">{company.contact.address}</p>
              <p className="text-xs text-[#686868] pt-2">
                Phone / Email: {company.contact.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex items-center gap-4">
            <BrandMark tone="light" />
            <p className="text-2xl md:text-4xl tracking-[-0.03em] font-medium">
              Smart Structure &amp; Development Ltd
            </p>
          </div>
          <p className="text-xs text-[#686868]">
            © {new Date().getFullYear()} {company.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
