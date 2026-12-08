import { useRef, useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { tourgullBrand } from "../data/tourgull";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import PackageCard from "../components/PackageCard";

export default function TripPlansPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useMotion(rootRef);

  const readyPlans = tourgullBrand.packages.filter((p) => p.category === "Trip Plans");

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-12 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
          {t("Trip Planner", "ট্রিপ প্ল্যানার")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-light tracking-[-0.03em]">
          {t("Customize Your Perfect Trip Plan", "আপনার নিজের ট্রিপ প্ল্যান সাজান")}
        </h1>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-3xl font-normal">
              {t("Build a Custom Itinerary", "কাস্টম ভ্রমণ পরিকল্পনা তৈরি করুন")}
            </h2>
            <p className="text-[16px] text-mute leading-relaxed">
              {t(
                "Tell us your destination, travel window, and preferences—flights, hotels, cars, or guided tours—and our travel desk will prepare a tailored plan.",
                "আপনার গন্তব্য, তারিখ এবং পছন্দের সেবাগুলো জানান; আমাদের টিম আপনার জন্য উপযোগী পরিকল্পনা তৈরি করে দেবে।"
              )}
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-ink p-8 bg-surface space-y-3">
                <div className="inline-flex items-center gap-2 font-medium text-ink">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>{t("Trip plan request received", "ট্রিপ প্ল্যান অনুরোধ গৃহীত হয়েছে")}</span>
                </div>
                <p className="text-mute">
                  {t(
                    "Our trip specialists will send your tailored itinerary shortly.",
                    "আমাদের বিশেষজ্ঞ দল শীঘ্রই আপনার ভ্রমণ পরিকল্পনা পাঠিয়ে দেবে।"
                  )}
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                <div>
                  <label htmlFor="tp-dest" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Destination", "গন্তব্য")} *
                  </label>
                  <input
                    id="tp-dest"
                    type="text"
                    required
                    placeholder="Thailand, Nepal, Europe..."
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="tp-email" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Email", "ইমেইল")} *
                  </label>
                  <input
                    id="tp-email"
                    type="email"
                    required
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="tp-notes" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Trip Preferences", "ভ্রমণের চাহিদা")}
                  </label>
                  <textarea
                    id="tp-notes"
                    rows={3}
                    placeholder={t("Hotels, flights, airport pickup, visa assistance...", "হোটেল, ফ্লাইট, ভিসা সহায়তা...")}
                    className="w-full p-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="btn h-12 px-8 bg-ink text-surface text-[15px] font-medium inline-flex items-center gap-2 hover:bg-ink/90"
                  >
                    <span>{t("Start Planning", "পরিকল্পনা শুরু করুন")}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-surface py-section">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <h2 className="font-display text-3xl font-normal mb-8">
            {t("Ready Trip Plans", "রেডি ট্রিপ প্ল্যান")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {readyPlans.map((p) => (
              <PackageCard key={p.slug} item={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
