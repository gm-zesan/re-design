import { type FormEvent, useRef, useState } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { primerose } from "../data/primerose";
import { useMotion } from "../motion/useMotion";

export default function ContactPage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useMotion(rootRef);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main id="main-content" ref={rootRef} className="bg-white text-[#142a4f] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#142a4f] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#9e1b32]">
            Dhaka Cantonment · 1206
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.025em] font-semibold">
            Contact Prime Rose Real Estate Ltd.
          </h1>
          <p className="text-base text-white/80">
            Contact Person: {primerose.contactPerson} · {primerose.contact.hours}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 bg-[#f6f7f9] border border-[#dde2ea] space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#9e1b32] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#9e1b32]">
                    Office Address
                  </p>
                  <p className="text-sm text-[#142a4f] leading-relaxed mt-1">
                    {primerose.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#9e1b32] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#9e1b32]">
                    Phone &amp; WhatsApp
                  </p>
                  <p className="text-sm font-mono-spec mt-1">
                    {primerose.contact.phones.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#9e1b32] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#9e1b32]">
                    Email
                  </p>
                  <p className="text-sm font-mono-spec mt-1">
                    {primerose.contact.emails.join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#9e1b32] shrink-0 mt-0.5" />
                <div>
                  <p className="font-mono-spec text-xs uppercase tracking-[0.14em] text-[#9e1b32]">
                    Business Hours
                  </p>
                  <p className="text-sm text-[#4e5d73] mt-1">{primerose.contact.hours}</p>
                </div>
              </div>
            </div>

            <div className="aspect-[16/10] border border-[#dde2ea] bg-[#f6f7f9] overflow-hidden">
              <iframe
                title="Rajanigandha Tower Dhaka Cantonment Map"
                src={primerose.contact.mapEmbedUrl}
                loading="lazy"
                className="w-full h-full border-0"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#f6f7f9] border border-[#dde2ea] p-8 md:p-10 space-y-6">
            <h2 className="text-3xl font-semibold">Send an Inquiry</h2>
            {submitted ? (
              <div className="p-6 bg-white border border-[#142a4f] text-sm space-y-2">
                <p className="font-semibold">Inquiry Received</p>
                <p className="text-[#4e5d73]">
                  Thank you for contacting Prime Rose Real Estate Ltd. Our Rajanigandha Tower desk
                  will respond during office hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  id="pr-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your Full Name"
                  className="w-full h-[46px] px-4 bg-white border border-[#dde2ea] text-sm focus:outline-none focus:border-[#142a4f]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    id="pr-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp Number"
                    className="w-full h-[46px] px-4 bg-white border border-[#dde2ea] text-sm focus:outline-none focus:border-[#142a4f]"
                  />
                  <input
                    id="pr-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full h-[46px] px-4 bg-white border border-[#dde2ea] text-sm focus:outline-none focus:border-[#142a4f]"
                  />
                </div>
                <textarea
                  id="pr-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell us about your apartment, combined land & construction, or interior design requirement..."
                  className="w-full p-4 bg-white border border-[#dde2ea] text-sm focus:outline-none focus:border-[#142a4f]"
                />
                <button
                  type="submit"
                  className="h-[46px] px-8 rounded-[99px] bg-[#9e1b32] hover:bg-[#7d1427] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
