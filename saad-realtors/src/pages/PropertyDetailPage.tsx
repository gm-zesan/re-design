import { type FormEvent, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { company } from "../data/company";
import { properties } from "../data/properties";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const { t } = useLang();
  const scope = useRef<HTMLDivElement>(null);

  const property =
    properties.find((p) => p.slug === slug) ||
    properties.find((p) => p.id === slug) ||
    properties[0];

  const allPhotos = [property.thumb, ...property.slides];
  const [activePhoto, setActivePhoto] = useState(0);
  const [sent, setSent] = useState(false);

  useMotion(scope, [property.id]);

  const related = properties
    .filter((p) => p.id !== property.id && p.district === property.district)
    .slice(0, 3);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div ref={scope} className="pt-[78px] bg-[var(--bg-paper)] text-[var(--ink-navy)]">
      {/* Header */}
      <section className="bg-[var(--bg-navy)] text-[var(--ink-light)] pt-12 pb-14 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <TransitionLink
            to="/properties"
            className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent-gold)] mb-6 hover:text-[var(--ink-light)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t("Back to All Properties", "সকল প্রপার্টিতে ফিরুন")}</span>
          </TransitionLink>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-gold)] mb-2">
                ID {property.id} · {property.category} · {property.status}
              </p>
              <h1 className="font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.06]">
                {property.title}
              </h1>
              <p className="mt-2 text-[var(--ink-light-muted)]">{property.location}</p>
            </div>

            <div className="lg:text-right">
              <p className="font-serif text-3xl lg:text-4xl text-[var(--accent-gold)]">
                {property.priceLabel}
              </p>
              {property.ratePerSqft && (
                <p className="font-mono-tech text-xs text-[var(--ink-light-muted)] mt-1">
                  {property.ratePerSqft} · {property.areaSqft.toLocaleString()} Sqft
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left 8 Cols: Gallery + Specs + Description */}
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-4">
              <div className="aspect-[16/10] bg-[var(--bg-navy)] border border-[var(--border-light)] overflow-hidden">
                <img
                  src={allPhotos[activePhoto] || property.thumb}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {allPhotos.length > 1 && (
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                  {allPhotos.map((src, idx) => (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => setActivePhoto(idx)}
                      className={`aspect-[4/3] overflow-hidden border transition-opacity ${
                        activePhoto === idx
                          ? "border-[var(--accent-gold)] opacity-100"
                          : "border-[var(--border-light)] opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Key Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white border border-[var(--border-light)]">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Area
                </p>
                <p className="font-serif text-2xl mt-1">
                  {property.areaSqft.toLocaleString()} Sqft
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  Floor
                </p>
                <p className="font-serif text-2xl mt-1">{property.floor}</p>
              </div>
              {property.bedrooms !== undefined && (
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                    Bedrooms
                  </p>
                  <p className="font-serif text-2xl mt-1">{property.bedrooms}</p>
                </div>
              )}
              {property.parking !== undefined && (
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                    Parking
                  </p>
                  <p className="font-serif text-2xl mt-1">{property.parking}</p>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="space-y-4">
              <h2 className="font-serif text-3xl">
                {t("Property Overview", "প্রপার্টির বিবরণ")}
              </h2>
              <p className="text-base text-[var(--ink-muted)] leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="space-y-4">
              <h2 className="font-serif text-3xl">{t("Amenities", "সুবিধাসমূহ")}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.amenities.map((a) => (
                  <div
                    key={a}
                    className="px-4 py-3 bg-white border border-[var(--border-light)] text-sm"
                  >
                    {a}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Managed By + Direct Call / Inquiry */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-7 bg-[var(--bg-navy)] text-[var(--ink-light)] border border-[var(--border-dark)] space-y-5">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border-dark)]">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                    Managed By
                  </p>
                  <p className="font-serif text-xl mt-0.5">Saad Realtors</p>
                </div>
                <img
                  src={company.assets.managedByLogo}
                  alt="Saad Realtors"
                  className="h-9 w-auto object-contain bg-white/95 px-2 py-1"
                />
              </div>

              <p className="text-sm text-[var(--ink-light-muted)]">
                Please quote property reference{" "}
                <strong className="text-[var(--accent-gold)]">ID {property.id}</strong>{" "}
                when calling us.
              </p>

              <a
                href={company.contact.inquiryPhoneHref}
                className="w-full py-3.5 px-5 bg-[var(--accent-gold)] text-[var(--bg-navy)] font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 hover:bg-[var(--ink-light)] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {company.contact.inquiryPhoneDisplay}</span>
              </a>
            </div>

            <div className="p-7 bg-white border border-[var(--border-light)] space-y-5">
              <h3 className="font-serif text-2xl">{t("Email Inquiry", "ইমেইল অনুসন্ধান")}</h3>
              {sent ? (
                <div className="p-5 bg-[var(--bg-paper)] border border-[var(--border-light)] space-y-3">
                  <div className="flex items-center gap-2 text-[var(--accent-gold-deep)] font-mono-tech text-xs uppercase tracking-[0.16em]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Inquiry Prepared</span>
                  </div>
                  <p className="text-sm text-[var(--ink-muted)]">
                    Reference <strong>ID {property.id}</strong> noted. Reach us directly at{" "}
                    {company.contact.email} or {company.contact.phoneDisplay}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    className="w-full px-4 py-3 border border-[var(--border-light)] text-sm"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Mobile Number *"
                    className="w-full px-4 py-3 border border-[var(--border-light)] text-sm"
                  />
                  <textarea
                    rows={3}
                    defaultValue={`I am interested in ${property.title} (ID ${property.id}).`}
                    className="w-full px-4 py-3 border border-[var(--border-light)] text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[var(--bg-navy)] text-[var(--ink-light)] font-mono-tech text-xs uppercase tracking-[0.18em] hover:bg-[var(--accent-gold)] hover:text-[var(--bg-navy)] transition-colors"
                  >
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Related Properties */}
        {related.length > 0 && (
          <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 mt-20 pt-14 border-t border-[var(--border-light)]">
            <h2 className="font-serif text-3xl mb-8">
              {t(`More in ${property.district}`, `${property.district}-এ আরও প্রপার্টি`)}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((item) => (
                <TransitionLink
                  key={item.id}
                  to={`/properties/${item.slug}`}
                  className="group bg-white border border-[var(--border-light)] overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-navy)]">
                    <img
                      src={item.thumb}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase text-[var(--accent-gold-deep)]">
                        ID {item.id} · {item.areaSqft.toLocaleString()} Sqft
                      </p>
                      <h3 className="font-serif text-xl">{item.title}</h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </div>
                </TransitionLink>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
