import { useRef, useState } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useMotion } from "../motion/useMotion";
import { COMPANY } from "../data/company";

export default function ContactPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requirement, setRequirement] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <main ref={rootRef} className="pt-28 md:pt-36 pb-24">
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Rupayan Center · Dhaka
        </p>
        <h1 data-split className="mt-3 font-display text-title font-light">
          Contact Us
        </h1>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 border-t border-ink/15 pt-12">
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
                Corporate Office
              </p>
              <p className="mt-2 flex items-start gap-3 text-[17px]">
                <MapPin className="h-5 w-5 shrink-0 mt-1 text-accent" aria-hidden="true" />
                <span>{COMPANY.address}</span>
              </p>
            </div>

            <div className="border-t border-ink/15 pt-6">
              <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
                Direct Lines
              </p>
              <div className="mt-3 space-y-2.5 text-[17px] tabular-nums">
                {COMPANY.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph}`}
                    className="flex items-center gap-3 link-underline w-fit"
                  >
                    <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>{ph}</span>
                  </a>
                ))}
                <a
                  href={`tel:${COMPANY.hotline}`}
                  className="flex items-center gap-3 link-underline w-fit"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{COMPANY.hotline} (Property &amp; Loan Hotline)</span>
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 link-underline w-fit pt-2"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>
              <p className="mt-4 text-[14px] text-mute">
                Please quote property reference{" "}
                <strong className="text-ink">{COMPANY.contactRef}</strong> when
                calling us.
              </p>
            </div>

            <div className="border-t border-ink/15 pt-6">
              <a
                href={`https://wa.me/${COMPANY.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="btn inline-flex h-12 items-center gap-2 border border-ink px-6 text-[14px] font-medium hover:bg-ink hover:text-ground"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 border border-ink/15 bg-surface p-6 md:p-10">
            <h2 className="font-display text-3xl font-light">
              Submit Your Requirement
            </h2>
            {submitted ? (
              <div className="mt-6 border border-ink/20 bg-ground p-6">
                <p className="font-display text-2xl">Requirement Prepared</p>
                <p className="mt-2 text-[15px] text-mute">
                  Thank you, {name}. Because this static frontend has no live
                  mail server, please reach us directly at{" "}
                  <a href={`mailto:${COMPANY.email}`} className="text-ink underline">
                    {COMPANY.email}
                  </a>{" "}
                  or call{" "}
                  <a
                    href={`tel:${COMPANY.hotline}`}
                    className="text-ink underline tabular-nums"
                  >
                    {COMPANY.hotline}
                  </a>
                  .
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-phone"
                      className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="c-email"
                    className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-req"
                    className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                  >
                    Requirement Details
                  </label>
                  <textarea
                    id="c-req"
                    rows={4}
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    placeholder="Preferred location, property type, size, or budget..."
                    className="w-full border border-ink/25 bg-ground p-3.5 text-[15px]"
                  />
                </div>
                <button
                  type="submit"
                  className="btn h-12 px-8 bg-ink text-ground text-[14px] font-medium hover:bg-ink/90"
                >
                  Send Mail
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
