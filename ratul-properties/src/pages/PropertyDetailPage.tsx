import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useMotion } from "../motion/useMotion";
import { scrollToTarget } from "../motion/SmoothScroll";
import TransitionLink from "../components/TransitionLink";
import PropertyCard from "../components/PropertyCard";
import { PROPERTIES } from "../data/properties";
import { COMPANY } from "../data/company";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const rootRef = useRef<HTMLDivElement>(null);
  const property = useMemo(
    () => PROPERTIES.find((p) => String(p.id) === id),
    [id]
  );

  useMotion(rootRef, [id]);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [contactMode, setContactMode] = useState<"WhatsApp" | "Call">(
    "WhatsApp"
  );
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setImgError(false);
    setSubmitted(false);
    setLightboxOpen(false);
  }, [id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  if (!property) {
    return (
      <main className="mx-auto max-w-[1500px] px-6 md:px-12 pt-32 pb-24">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          Listing Not Found
        </p>
        <h1 className="mt-4 font-display text-title font-light">
          This property is no longer available.
        </h1>
        <p className="mt-4 max-w-xl text-mute">
          Note: Four legacy URLs on the original website (IDs 219, 220, 223,
          226) returned server errors and were inaccessible.
        </p>
        <TransitionLink
          to="/properties"
          className="btn mt-8 inline-flex h-12 items-center gap-2 border border-ink bg-ink px-6 text-[14px] font-medium text-ground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Properties</span>
        </TransitionLink>
      </main>
    );
  }

  const similar = PROPERTIES.filter(
    (p) => p.id !== property.id && p.category === property.category
  ).slice(0, 3);

  const waText = encodeURIComponent(
    `Hello Ratul Properties, I would like to inquire about "${property.title}" (Ref: ${property.ref_no || property.id}).`
  );
  const waHref = `https://wa.me/${COMPANY.whatsapp}?text=${waText}`;

  const keyFacts = [
    { label: "Reference No.", value: property.ref_no || `Rproperty - ID00${property.id}` },
    { label: "Category", value: property.category },
    { label: "Property Type", value: property.type || "-" },
    { label: "Purpose", value: property.purpose || "For Sale" },
    { label: "Completion Status", value: property.completion || "Ready" },
    { label: "Location", value: property.location },
    { label: "Area Size", value: property.sqft && property.sqft !== "0" ? `${property.sqft} sq ft` : "On Request" },
    { label: "Bedrooms", value: property.beds !== null ? String(property.beds) : "-" },
    { label: "Bathrooms", value: property.baths !== null ? String(property.baths) : "-" },
    { label: "Dining", value: property.dining !== null ? String(property.dining) : "-" },
    { label: "Family Living", value: property.living !== null ? String(property.living) : "-" },
    { label: "Balcony", value: property.balcony !== null ? String(property.balcony) : "-" },
    { label: "Parking", value: property.parking !== null ? String(property.parking) : "-" },
    { label: "Added On", value: property.added_on || "-" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <main ref={rootRef} className="pt-20 md:pt-24 pb-24">
      {/* Breadcrumb & Header */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12 pt-8 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
          <TransitionLink
            to="/properties"
            className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.12em] text-mute hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Properties</span>
          </TransitionLink>
          <span className="text-[12px] uppercase tracking-[0.14em] text-mute tabular-nums">
            {property.ref_no || `ID #${property.id}`}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              {property.location} · {property.category} · {property.purpose}
            </p>
            <h1
              data-split
              className="mt-3 font-display text-title font-light text-ink"
            >
              {property.title}
            </h1>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              Asking Price
            </p>
            <p className="mt-1 font-display text-3xl md:text-4xl font-normal tabular-nums">
              {property.price}
            </p>
          </div>
        </div>

        {/* Spec Strip */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 border-y border-ink/15">
          <div className="py-4 pr-4 border-b md:border-b-0 border-r border-ink/15">
            <p className="text-[11px] uppercase tracking-[0.12em] text-mute">
              Size
            </p>
            <p className="mt-1 text-[18px] font-medium tabular-nums">
              {property.sqft && property.sqft !== "0"
                ? `${property.sqft} sq ft`
                : "On Request"}
            </p>
          </div>
          <div className="py-4 px-4 border-b md:border-b-0 md:border-r border-ink/15">
            <p className="text-[11px] uppercase tracking-[0.12em] text-mute">
              Type
            </p>
            <p className="mt-1 text-[18px] font-medium">
              {property.type || property.category}
            </p>
          </div>
          <div className="py-4 pr-4 md:px-4 border-r border-ink/15">
            <p className="text-[11px] uppercase tracking-[0.12em] text-mute">
              Beds / Baths
            </p>
            <p className="mt-1 text-[18px] font-medium tabular-nums">
              {property.beds !== null
                ? `${property.beds} Bed · ${property.baths ?? "-"} Bath`
                : "Commercial / Land"}
            </p>
          </div>
          <div className="py-4 px-4 border-r border-ink/15">
            <p className="text-[11px] uppercase tracking-[0.12em] text-mute">
              Completion
            </p>
            <p className="mt-1 text-[18px] font-medium">
              {property.completion || "Ready"}
            </p>
          </div>
          <div className="col-span-2 md:col-span-1 py-4 md:pl-4 border-t md:border-t-0 border-ink/15">
            <p className="text-[11px] uppercase tracking-[0.12em] text-mute">
              Added On
            </p>
            <p className="mt-1 text-[18px] font-medium tabular-nums">
              {property.added_on || "Verified"}
            </p>
          </div>
        </div>
      </section>

      {/* Hero Photo */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12">
        <div
          data-img-reveal
          className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-surface cursor-pointer"
          onClick={() => property.images[0] && !imgError && setLightboxOpen(true)}
        >
          {property.images[0] && !imgError ? (
            <img
              src={property.images[0]}
              alt={property.title}
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-mute uppercase tracking-[0.12em] text-sm">
              {property.title}
            </div>
          )}
          {property.images[0] && !imgError && (
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 bg-ground/95 px-4 py-2 text-[12px] uppercase tracking-[0.12em] text-ink border border-ink/20"
            >
              View Full Photo
            </button>
          )}
        </div>
      </section>

      {/* Sticky Jump Nav */}
      <nav
        aria-label="Property sections"
        className="sticky top-16 md:top-20 z-30 mt-10 border-y border-ink/15 bg-ground/95 backdrop-blur-sm"
      >
        <div className="mx-auto flex max-w-[1500px] items-center gap-6 overflow-x-auto px-6 md:px-12 py-3.5 text-[13px] uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={() => scrollToTarget("#overview")}
            className="shrink-0 link-underline"
          >
            Overview
          </button>
          <button
            type="button"
            onClick={() => scrollToTarget("#key-facts")}
            className="shrink-0 link-underline"
          >
            Key Facts
          </button>
          {property.amenities.length > 0 && (
            <button
              type="button"
              onClick={() => scrollToTarget("#amenities")}
              className="shrink-0 link-underline"
            >
              Amenities
            </button>
          )}
          <button
            type="button"
            onClick={() => scrollToTarget("#enquire")}
            className="shrink-0 link-underline"
          >
            Enquire
          </button>
        </div>
      </nav>

      {/* Main Decision Sheet */}
      <section className="mx-auto max-w-[1500px] px-6 md:px-12 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-7 space-y-16">
          {/* Overview */}
          <div id="overview" data-reveal>
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute mb-4">
              Property Overview
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light">
              Details &amp; Specifications
            </h2>
            <p className="mt-6 text-[17px] leading-[1.7] text-ink/90 whitespace-pre-line">
              {property.description ||
                `${property.title}. Legally vetted property listing by Ratul Properties Limited. Contact our advisory desk for complete documentation, floor layout, and site visit scheduling.`}
            </p>
          </div>

          {/* Key Facts */}
          <div id="key-facts" data-reveal>
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute mb-4">
              Key Facts
            </p>
            <div className="border-t border-ink/15">
              {keyFacts.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-3.5 border-b border-ink/15 text-[15px]"
                >
                  <span className="text-mute">{row.label}</span>
                  <span className="font-medium tabular-nums text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities Checklist */}
          {property.amenities.length > 0 && (
            <div id="amenities" data-reveal>
              <p className="text-[12px] uppercase tracking-[0.14em] text-mute mb-4">
                Features &amp; Amenities
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-ink/15 pt-6">
                {property.amenities.map((am) => (
                  <li
                    key={am}
                    className="flex items-center gap-3 text-[15px] py-1.5 border-b border-ink/10"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{am}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Location */}
          <div data-reveal>
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute mb-4">
              Location &amp; Neighborhood
            </p>
            <div className="border border-ink/15 p-6 md:p-8 bg-surface">
              <h3 className="font-display text-2xl font-normal">
                {property.location}, Bangladesh
              </h3>
              <p className="mt-2 text-[15px] text-mute">
                Exact plot/road coordinates and site visit escort are arranged
                directly through Ratul Properties Limited (Rupayan Center,
                Mohakhali C/A).
              </p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  property.location + " Dhaka Bangladesh"
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn mt-5 inline-flex h-11 items-center gap-2 border border-ink px-5 text-[14px] font-medium hover:bg-ink hover:text-ground"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Sticky Advisory & Enquiry Sheet */}
        <aside id="enquire" className="lg:col-span-5">
          <div className="lg:sticky lg:top-36 border border-ink/15 bg-surface p-6 md:p-8">
            <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
              Advisory Desk
            </p>
            <h2 className="mt-2 font-display text-3xl font-light">
              Book a Private Viewing
            </h2>
            <p className="mt-2 text-[14px] text-mute">
              Listed by {COMPANY.name}. Quote reference{" "}
              <span className="text-ink font-medium tabular-nums">
                {property.ref_no || `ID00${property.id}`}
              </span>{" "}
              when calling.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href={`tel:${COMPANY.phones[1]}`}
                className="btn flex h-12 items-center justify-center gap-2 border border-ink bg-ink text-ground text-[14px] font-medium hover:bg-transparent hover:text-ink"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Advisor</span>
              </a>
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="btn flex h-12 items-center justify-center gap-2 border border-ink text-ink text-[14px] font-medium hover:bg-ink hover:text-ground"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-8 border-t border-ink/15 pt-6">
              {submitted ? (
                <div className="border border-ink/20 bg-ground p-5">
                  <p className="font-display text-2xl">Enquiry Prepared</p>
                  <p className="mt-2 text-[14px] text-mute">
                    Thank you, {formState.name}. Since this is a frontend
                    redesign without a live backend server, please tap WhatsApp
                    above or call{" "}
                    <a
                      href={`tel:${COMPANY.hotline}`}
                      className="text-ink underline tabular-nums"
                    >
                      {COMPANY.hotline}
                    </a>{" "}
                    to submit directly to our advisors.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      inputMode="tel"
                      autoComplete="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-email"
                      className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      autoComplete="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="h-11 w-full border border-ink/25 bg-ground px-3.5 text-[15px]"
                    />
                  </div>
                  <div>
                    <span className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5">
                      Preferred Contact
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(["WhatsApp", "Call"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setContactMode(mode)}
                          className={`h-10 border text-[13px] font-medium transition-colors ${
                            contactMode === mode
                              ? "border-ink bg-ink text-ground"
                              : "border-ink/25 bg-ground text-ink"
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="enq-msg"
                      className="block text-[12px] uppercase tracking-[0.12em] text-mute mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="enq-msg"
                      rows={3}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      placeholder={`I am interested in ${property.title}...`}
                      className="w-full border border-ink/25 bg-ground p-3.5 text-[15px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn h-12 w-full bg-ink text-ground text-[14px] font-medium hover:bg-ink/90"
                  >
                    Request Viewing via {contactMode}
                  </button>
                </form>
              )}
            </div>
          </div>
        </aside>
      </section>

      {/* Similar Properties */}
      {similar.length > 0 && (
        <section className="mx-auto max-w-[1500px] px-6 md:px-12 pt-24">
          <div className="flex items-end justify-between border-b border-ink/15 pb-6 mb-10">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-display text-statement font-light">
                Similar {property.category} Listings
              </h2>
            </div>
            <TransitionLink
              to={`/properties?category=${property.category}`}
              className="link-underline text-[14px] font-medium"
            >
              View All →
            </TransitionLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similar.map((item) => (
              <PropertyCard key={item.id} property={item} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky CTA Bar <= 64px */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center justify-between gap-3 border-t border-ink/15 bg-ground/95 backdrop-blur-sm px-4 lg:hidden">
        <a
          href={`tel:${COMPANY.phones[1]}`}
          className="btn flex h-11 flex-1 items-center justify-center gap-2 border border-ink bg-ink text-ground text-[14px] font-medium"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="btn flex h-11 flex-1 items-center justify-center gap-2 border border-ink text-ink text-[14px] font-medium"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Lightbox */}
      {lightboxOpen && property.images[0] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Property photo lightbox"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-6"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center border border-ground/30 text-ground"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={property.images[0]}
            alt={property.title}
            className="max-h-[85vh] max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
