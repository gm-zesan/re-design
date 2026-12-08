import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { tourgullBrand } from "../data/tourgull";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import { scrollToTarget } from "../motion/SmoothScroll";
import SafeImage from "../components/SafeImage";
import PackageCard from "../components/PackageCard";
import TransitionLink from "../components/TransitionLink";

export default function PackageDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [booked, setBooked] = useState(false);

  const item =
    tourgullBrand.packages.find((p) => p.slug === slug) ?? tourgullBrand.packages[0];
  const similar = tourgullBrand.packages
    .filter((p) => p.slug !== item.slug)
    .slice(0, 3);

  useMotion(rootRef, [item.slug]);

  useEffect(() => {
    setBooked(false);
  }, [item.slug]);

  const specs = [
    { label: t("Price", "মূল্য"), value: item.price },
    { label: t("Duration", "সময়কাল"), value: item.duration },
    { label: t("Rating", "রেটিং"), value: `★ ${item.rating}` },
    { label: t("Booked", "বুকিং"), value: item.booked },
    { label: t("Category", "ধরন"), value: item.category },
    { label: t("Availability", "প্রাপ্যতা"), value: item.seats ?? t("Open", "উপলব্ধ") },
  ];

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px] pb-20 lg:pb-0">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-12 lg:pt-16 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-mute">
          <TransitionLink to="/explore" className="hover:text-ink transition-colors">
            {t("Explore", "এক্সপ্লোর")}
          </TransitionLink>
          <span aria-hidden="true">/</span>
          <span>{item.category}</span>
          <span aria-hidden="true">/</span>
          <span className="text-accent font-medium">{item.badge ?? item.location}</span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 data-split className="font-display text-title font-normal tracking-[-0.03em] text-ink">
              {t(item.title, item.titleBn)}
            </h1>
            <p data-reveal className="mt-4 text-lead text-mute max-w-2xl">
              {t(item.location, item.locationBn)}
            </p>
          </div>
          <div data-reveal className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => scrollToTarget("#book-now")}
              className="btn h-12 px-7 bg-ink text-surface text-[14px] font-medium inline-flex items-center gap-2 hover:bg-ink/90"
            >
              <span>{t("Reserve This Experience", "বুকিং অনুরোধ করুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div data-img-reveal className="aspect-[16/9] lg:aspect-[21/9] w-full bg-surface border border-[var(--line)]">
          <SafeImage
            src={item.image}
            alt={item.title}
            fallbackLabel={item.title}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Spec Strip */}
      <section className="border-y border-[var(--line)] mt-8 bg-surface">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          {specs.map((s) => (
            <div key={s.label} className="py-5 px-3 lg:px-5">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">{s.label}</p>
              <p className="mt-1.5 text-[16px] font-medium text-ink tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Overview & Gallery */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Itinerary Overview", "ভ্রমণ বিবরণ")}
            </p>
            <h2 className="font-display text-4xl font-normal tracking-[-0.02em]">
              {item.duration}
            </h2>
            <p className="text-[17px] text-mute leading-relaxed">
              {t(item.summary, item.summaryBn)}
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 border border-[var(--line)] text-[12px] uppercase tracking-[0.1em] text-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            {item.gallery.map((img, i) => (
              <div
                key={`${img}-${i}`}
                data-img-reveal
                className={`border border-[var(--line)] bg-surface ${
                  i === 0 && item.gallery.length % 2 === 1 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <SafeImage
                  src={img}
                  alt={`${item.title} ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Request Form */}
      <section id="book-now" className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("Travel Concierge", "ভ্রমণ কনসিয়ার্জ")}
            </p>
            <h2 className="font-display text-4xl font-normal tracking-[-0.02em]">
              {t("Request Booking", "বুকিং অনুরোধ")}
            </h2>
            <p className="text-[16px] text-mute">
              {t(
                "Submit your preferred travel dates and guest count to receive instant confirmation details.",
                "আপনার পছন্দের তারিখ ও যাত্রীর সংখ্যা জমা দিন।"
              )}
            </p>
          </div>

          <div className="lg:col-span-7">
            {booked ? (
              <div className="border border-ink p-8 bg-surface space-y-3">
                <div className="inline-flex items-center gap-2 font-medium text-ink">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>{t("Reservation request received", "বুকিং অনুরোধ গৃহীত হয়েছে")}</span>
                </div>
                <p className="text-mute">
                  {t(
                    `Our travel desk will follow up with you regarding ${item.title}.`,
                    `আমাদের ট্রাভেল ডেস্ক শীঘ্রই ${item.titleBn} সম্পর্কে যোগাযোগ করবে।`
                  )}
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBooked(true);
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                <div>
                  <label htmlFor="b-name" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Full Name", "পূর্ণ নাম")} *
                  </label>
                  <input
                    id="b-name"
                    type="text"
                    required
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="b-email" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Email", "ইমেইল")} *
                  </label>
                  <input
                    id="b-email"
                    type="email"
                    required
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="b-date" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Preferred Date", "পছন্দের তারিখ")}
                  </label>
                  <input
                    id="b-date"
                    type="date"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="b-guests" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Travelers", "যাত্রীর সংখ্যা")}
                  </label>
                  <input
                    id="b-guests"
                    type="number"
                    min={1}
                    defaultValue={2}
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="btn h-12 px-8 bg-ink text-surface text-[15px] font-medium inline-flex items-center gap-2 hover:bg-ink/90"
                  >
                    <span>{t("Request Booking", "অনুরোধ পাঠান")}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-surface py-section border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <h2 className="font-display text-4xl font-normal tracking-[-0.02em] mb-10">
            {t("More Travel Experiences", "আরও ভ্রমণ অভিজ্ঞতা")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similar.map((s) => (
              <PackageCard key={s.slug} item={s} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden h-16 bg-surface border-t border-[var(--line)] px-4 flex items-center justify-between gap-3">
        <div>
          <span className="block text-[11px] uppercase tracking-[0.1em] text-mute">From</span>
          <span className="font-display text-xl text-ink tabular-nums">{item.price}</span>
        </div>
        <button
          type="button"
          onClick={() => scrollToTarget("#book-now")}
          className="h-12 px-6 bg-ink text-surface text-[14px] font-medium"
        >
          {t("Reserve Now", "বুকিং করুন")}
        </button>
      </div>
    </main>
  );
}
