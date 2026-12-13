import { type FormEvent, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { bdhousing } from "../data/bdhousing";
import { useMotion } from "../motion/useMotion";

export default function ContactPage() {
  const scope = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("requirement");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useMotion(scope);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div ref={scope} className="pt-[76px] bg-[#f4f6f5] text-[#111814]">
      <section className="bg-[#0e1612] text-white pt-16 pb-16 border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#faaa39] font-semibold mb-3">
            Customer Service &amp; Requirements
          </p>
          <h1 className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.04] tracking-[-0.03em] font-medium max-w-4xl">
            Contact bdHousing.com
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="pb-8 border-b border-[#e2e6e3] space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                Banani C/A Office
              </p>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#33a148] shrink-0 mt-1" />
                <p className="text-lg leading-relaxed">{bdhousing.contact.address}</p>
              </div>
            </div>

            <div className="pb-8 border-b border-[#e2e6e3] space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#33a148] font-semibold">
                Hotline &amp; Emails
              </p>
              <a
                href={bdhousing.contact.phoneHref}
                className="flex items-center gap-3 text-2xl font-medium hover:text-[#33a148]"
              >
                <Phone className="w-5 h-5 text-[#33a148]" />
                <span>{bdhousing.contact.phoneDisplay}</span>
              </a>
              <div className="space-y-1 text-sm text-[#556159]">
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#33a148]" />
                  <span>{bdhousing.contact.emails.info}</span>
                </p>
                <p className="pl-6">{bdhousing.contact.emails.sales}</p>
                <p className="pl-6">{bdhousing.contact.emails.questions}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 md:p-12 bg-white border border-[#e2e6e3]">
              <h2 className="text-3xl font-medium tracking-[-0.03em] mb-6">
                Post Your Requirement or Inquiry
              </h2>

              {submitted ? (
                <div className="p-8 bg-[#f4f6f5] border border-[#e2e6e3] space-y-4">
                  <div className="flex items-center gap-2 text-[#33a148] text-xs uppercase tracking-[0.16em] font-semibold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Request Recorded</span>
                  </div>
                  <p className="text-base text-[#556159]">
                    Thank you, {name}. Our Banani C/A team can also be reached at{" "}
                    {bdhousing.contact.phoneDisplay} or {bdhousing.contact.emails.info}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="px-6 py-2.5 border border-[#e2e6e3] text-xs uppercase tracking-[0.14em]"
                  >
                    New Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full px-4 py-3.5 border border-[#e2e6e3] text-sm"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full px-4 py-3.5 border border-[#e2e6e3] text-sm"
                    />
                  </div>
                  <select
                    aria-label="Topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3.5 border border-[#e2e6e3] text-sm bg-white"
                  >
                    <option value="requirement">Post Property Requirement (Buy / Rent)</option>
                    <option value="post-ad">Advertise / Post Ad Free</option>
                    <option value="developer">Developer Partnership</option>
                  </select>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Preferred city/area, budget range, property type..."
                    className="w-full px-4 py-3.5 border border-[#e2e6e3] text-sm"
                  />
                  <div className="flex items-center gap-1">
                    <button
                      type="submit"
                      className="h-[46px] px-7 rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white text-xs uppercase tracking-[0.14em] font-semibold inline-flex items-center transition-colors cursor-pointer"
                    >
                      Submit Request
                    </button>
                    <button
                      type="submit"
                      aria-label="Submit"
                      className="w-[46px] h-[46px] rounded-[99px] bg-[#33a148] hover:bg-[#257e36] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="border border-[#e2e6e3] bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-[#e2e6e3] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.16em] text-[#556159]">
                Unit 10A, House 21, Road 17, Block C, Banani C/A
              </span>
              <span className="text-xs text-[#33a148] font-semibold">Dhaka 1213</span>
            </div>
            <iframe
              title="bdHousing Banani C/A Office Map"
              src={bdhousing.contact.mapEmbedUrl}
              className="w-full h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
