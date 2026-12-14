import { type FormEvent, useRef, useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { amana } from "../data/amana";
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
    <main id="main-content" ref={rootRef} className="bg-white text-[#132538] pt-[76px]">
      <section className="py-16 lg:py-20 bg-[#132538] text-white border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-4 max-w-4xl">
          <p className="font-mono-spec text-xs uppercase tracking-[0.18em] text-[#46739c]">
            {amana.workingHours} · {amana.hotline}
          </p>
          <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-semibold">
            Contact Details &amp; Offices
          </h1>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#f5f7f9] border-b border-[#dde3ea]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {amana.offices.map((office) => (
            <div
              key={office.label}
              data-reveal
              className={`p-7 border space-y-4 ${
                office.featured
                  ? "bg-[#132538] text-white border-[#132538]"
                  : "bg-white text-[#132538] border-[#dde3ea]"
              }`}
            >
              <p className="font-mono-spec text-xs uppercase tracking-[0.16em] text-[#dd1818]">
                {office.label}
              </p>
              <p
                className={`text-sm leading-relaxed flex items-start gap-2 ${
                  office.featured ? "text-white/85" : "text-[#4a5a6a]"
                }`}
              >
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#dd1818]" />
                <span>{office.address}</span>
              </p>
              <p className="text-xs font-mono-spec flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#46739c]" />
                <span>{office.phone}</span>
              </p>
              <p className="text-xs font-mono-spec flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#46739c]" />
                <span>{office.email}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 bg-[#f5f7f9] border border-[#dde3ea] p-8 md:p-10 space-y-6">
            <h2 className="text-2xl lg:text-3xl font-semibold tracking-tight">
              Send an Inquiry to Mohakhali DOHS
            </h2>
            {submitted ? (
              <div className="p-6 bg-white border border-[#132538] text-sm space-y-2">
                <p className="font-semibold text-[#132538]">Inquiry Received</p>
                <p className="text-[#4a5a6a]">
                  Thank you for contacting Amana Consortium Ltd. Our corporate desk will respond
                  during office hours ({amana.workingHours}).
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Full Name"
                  className="w-full h-[46px] px-4 bg-white border border-[#dde3ea] text-sm focus:outline-none focus:border-[#132538]"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="Phone Number"
                    className="w-full h-[46px] px-4 bg-white border border-[#dde3ea] text-sm focus:outline-none focus:border-[#132538]"
                  />
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full h-[46px] px-4 bg-white border border-[#dde3ea] text-sm focus:outline-none focus:border-[#132538]"
                  />
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Project interest (e.g., Amana Anubhab, Prottoy Condominium, EPC, Stone Supply)..."
                  className="w-full p-4 bg-white border border-[#dde3ea] text-sm focus:outline-none focus:border-[#132538]"
                />
                <button
                  type="submit"
                  className="h-[46px] px-8 rounded-[99px] bg-[#dd1818] hover:bg-[#b81212] text-white text-xs uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-6 aspect-[16/11] border border-[#dde3ea] bg-[#f5f7f9] overflow-hidden">
            <iframe
              title="Amana Consortium Corporate Office Map"
              src={amana.mapEmbedUrl}
              loading="lazy"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
