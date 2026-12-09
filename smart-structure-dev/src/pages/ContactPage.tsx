import { type FormEvent, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { company } from "../data/company";
import { useMotion } from "../motion/useMotion";

export default function ContactPage() {
  const scope = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("residential");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useMotion(scope);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div ref={scope} className="pt-[78px] bg-[#fbfbfb] text-black">
      <section className="bg-black text-white pt-16 pb-16 border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <p
            data-hero-reveal
            className="text-xs uppercase tracking-[0.18em] text-[#c83e07] mb-4"
          >
            Banani Studio
          </p>
          <h1
            data-hero-split
            className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.04em] font-normal max-w-4xl"
          >
            Connect With Our Banani Office
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-8">
            <div className="pb-8 border-b border-[#e2e2e2] space-y-3">
              <p className="text-xs uppercase tracking-[0.16em] text-[#c83e07]">Studio Address</p>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#c83e07] shrink-0 mt-1" />
                <p className="text-lg leading-relaxed">{company.contact.address}</p>
              </div>
            </div>

            <div className="pb-8 border-b border-[#e2e2e2] space-y-2">
              <p className="text-xs uppercase tracking-[0.16em] text-[#c83e07]">Direct Advisory</p>
              <p className="text-base text-[#534f4d] leading-relaxed">
                Official hotline and email are pending client confirmation. Visit our ground-floor
                office at House No - 12, Road No - 01, Block - F, Banani or submit a brief.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="p-8 md:p-12 bg-white border border-[#e2e2e2]">
              <h2 className="text-3xl tracking-[-0.03em] font-normal mb-6">
                Project Briefing Request
              </h2>

              {submitted ? (
                <div className="p-8 bg-[#fbfbfb] border border-[#e2e2e2] space-y-4">
                  <div className="flex items-center gap-2 text-[#c83e07] text-xs uppercase tracking-[0.16em]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Brief Prepared</span>
                  </div>
                  <p className="text-base text-[#534f4d]">
                    Thank you, {name}. Your inquiry for Smart Structure &amp; Development Ltd has
                    been recorded for our Banani Block-F desk.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="px-6 py-2.5 rounded-[99px] border border-[#e2e2e2] text-xs uppercase tracking-[0.14em]"
                  >
                    New Inquiry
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
                      className="w-full px-4 py-3.5 border border-[#e2e2e2] text-sm"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full px-4 py-3.5 border border-[#e2e2e2] text-sm"
                    />
                  </div>
                  <select
                    aria-label="Topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-3.5 border border-[#e2e2e2] text-sm bg-white"
                  >
                    <option value="residential">Residential Development</option>
                    <option value="commercial">Commercial Space</option>
                    <option value="joint-venture">Landowner Joint Venture</option>
                  </select>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Project location, plot size, or preferred meeting time..."
                    className="w-full px-4 py-3.5 border border-[#e2e2e2] text-sm"
                  />
                  <div className="flex items-center gap-1">
                    <button
                      type="submit"
                      className="h-[44px] px-7 rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white text-xs uppercase tracking-[0.14em] font-medium inline-flex items-center transition-colors cursor-pointer"
                    >
                      Submit Briefing
                    </button>
                    <button
                      type="submit"
                      aria-label="Submit"
                      className="w-[44px] h-[44px] rounded-[99px] bg-[#c83e07] hover:bg-[#d14217] text-white inline-flex items-center justify-center transition-colors cursor-pointer"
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
        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <div className="border border-[#e2e2e2] bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-[#e2e2e2] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.16em] text-[#534f4d]">
                House No - 12, Road No - 01, Block - F, Banani
              </span>
              <span className="text-xs text-[#c83e07] font-medium">Dhaka-1213</span>
            </div>
            <iframe
              title="Smart Structure & Development Ltd Banani Office Map"
              src={company.contact.mapEmbedUrl}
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
