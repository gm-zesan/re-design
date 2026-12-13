import { type FormEvent, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { bdhousing } from "../data/bdhousing";
import { properties } from "../data/properties";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const scope = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);

  const property = properties.find((p) => p.id === id) || properties[0];

  useMotion(scope, [property.id]);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div ref={scope} className="pt-[76px] bg-[#f4f6f5] text-[#111814]">
      <section className="bg-[#0e1612] text-white pt-12 pb-14 border-b border-white/12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <TransitionLink
            to="/properties"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#33a148] mb-6 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Properties</span>
          </TransitionLink>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#faaa39] mb-2">
                Listing ID {property.id} · {property.purpose} · {property.category}
              </p>
              <h1 className="text-[clamp(2rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.03em] font-medium">
                {property.title}
              </h1>
              <p className="mt-2 text-[#b6c2ba]">
                {property.location} · Listed by {property.developer}
              </p>
            </div>

            <div className="lg:text-right">
              <p className="text-3xl lg:text-4xl font-semibold text-[#33a148]">
                {property.priceLabel}
              </p>
              {property.rateLabel && (
                <p className="text-xs text-[#b6c2ba] mt-1">{property.rateLabel}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="aspect-[16/10] bg-[#0e1612] border border-[#e2e6e3] overflow-hidden">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white border border-[#e2e6e3]">
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#556159]">Size</p>
                <p className="text-xl font-medium mt-1">{property.sizeLabel}</p>
              </div>
              {property.bedrooms !== undefined && (
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#556159]">Bedrooms</p>
                  <p className="text-xl font-medium mt-1">{property.bedrooms}</p>
                </div>
              )}
              {property.baths !== undefined && (
                <div>
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#556159]">Bathrooms</p>
                  <p className="text-xl font-medium mt-1">{property.baths}</p>
                </div>
              )}
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#556159]">Status</p>
                <p className="text-xl font-medium mt-1">{property.status || "Available"}</p>
              </div>
            </div>

            <div className="p-6 bg-white border border-[#e2e6e3] flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#556159]">
                  Verified bdHousing Listing
                </p>
                <p className="text-base font-medium mt-0.5">{property.developer}</p>
              </div>
              <a
                href={property.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#33a148] hover:underline"
              >
                <span>View Original Listing</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="p-7 bg-[#0e1612] text-white space-y-5">
              <p className="text-xs uppercase tracking-[0.16em] text-[#faaa39]">
                Direct bdHousing Support
              </p>
              <a
                href={bdhousing.contact.phoneHref}
                className="w-full py-3.5 px-5 bg-[#33a148] hover:bg-[#257e36] text-white text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {bdhousing.contact.phoneDisplay}</span>
              </a>
            </div>

            <div className="p-7 bg-white border border-[#e2e6e3] space-y-5">
              <h2 className="text-2xl font-medium">Send Property Inquiry</h2>
              {sent ? (
                <div className="p-5 bg-[#f4f6f5] border border-[#e2e6e3] space-y-2">
                  <div className="flex items-center gap-2 text-[#33a148] text-xs uppercase tracking-[0.14em] font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Inquiry Prepared</span>
                  </div>
                  <p className="text-sm text-[#556159]">
                    Reference ID {property.id} noted. Reach us at {bdhousing.contact.emails.sales}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    className="w-full px-4 py-3 border border-[#e2e6e3] text-sm"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    className="w-full px-4 py-3 border border-[#e2e6e3] text-sm"
                  />
                  <textarea
                    rows={3}
                    defaultValue={`I am interested in ${property.title} (ID ${property.id}).`}
                    className="w-full px-4 py-3 border border-[#e2e6e3] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#0e1612] hover:bg-[#33a148] text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
