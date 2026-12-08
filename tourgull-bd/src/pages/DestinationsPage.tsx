import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { tourgullBrand } from "../data/tourgull";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import SafeImage from "../components/SafeImage";
import TransitionLink from "../components/TransitionLink";

export default function DestinationsPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-12 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
          {t("World Wide Hot Destinations", "বিশ্বজুড়ে জনপ্রিয় গন্তব্য")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-light tracking-[-0.03em]">
          {t("Regional & Global Hubs", "আঞ্চলিক ও বৈশ্বিক গন্তব্যসমূহ")}
        </h1>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div data-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tourgullBrand.hotDestinations.map((dest) => (
            <TransitionLink
              key={dest.name}
              to="/explore"
              data-stagger-item
              className="group border border-[var(--line)] bg-surface block"
            >
              <div className="aspect-[4/3] overflow-hidden bg-ground">
                <SafeImage
                  src={dest.image}
                  alt={dest.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-accent font-medium">
                    {dest.meta}
                  </span>
                  <h2 className="mt-1 font-display text-3xl font-normal text-ink">{dest.name}</h2>
                  <p className="mt-1 text-[14px] text-mute">{dest.count}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-ink shrink-0" aria-hidden="true" />
              </div>
            </TransitionLink>
          ))}
        </div>
      </section>
    </main>
  );
}
