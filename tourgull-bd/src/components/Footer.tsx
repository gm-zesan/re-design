import TransitionLink from "./TransitionLink";
import { tourgullBrand } from "../data/tourgull";
import { useLang } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-ink text-surface border-t border-white/15">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-block bg-surface px-4 py-2">
              <img
                src="/images/tourgull-logo.png"
                alt="Tourgull"
                width={139}
                height={40}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-white/80 text-[15px] max-w-sm leading-relaxed">
              {t(tourgullBrand.footerTagline.en, tourgullBrand.footerTagline.bn)}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <img
                src={tourgullBrand.ratingBadge}
                alt="Tourgull Ratings"
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
              <img
                src={tourgullBrand.paymentBadge}
                alt="Accepted Payment Methods"
                loading="lazy"
                className="h-8 w-auto object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("Explore", "এক্সপ্লোর")}
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <TransitionLink to="/explore?category=Tours" className="link-underline text-white/90 hover:text-white">
                  {t("Tours", "ট্যুর")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/destinations" className="link-underline text-white/90 hover:text-white">
                  {t("Destinations", "গন্তব্যসমূহ")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/explore?category=Activities" className="link-underline text-white/90 hover:text-white">
                  {t("Activities", "অ্যাক্টিভিটি")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/trip-plans" className="link-underline text-white/90 hover:text-white">
                  {t("Trip Planner", "ট্রিপ প্ল্যানার")}
                </TransitionLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("Company", "কোম্পানি")}
            </h2>
            <ul className="space-y-2.5 text-[15px] text-white/80">
              <li><TransitionLink to="/explore" className="hover:text-white">About Us</TransitionLink></li>
              <li><TransitionLink to="/explore" className="hover:text-white">Blogs</TransitionLink></li>
              <li><TransitionLink to="/trip-plans" className="hover:text-white">Careers</TransitionLink></li>
              <li><TransitionLink to="/trip-plans" className="hover:text-white">Contact</TransitionLink></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("Support", "সহায়তা")}
            </h2>
            <ul className="space-y-2.5 text-[15px] text-white/80">
              <li><TransitionLink to="/trip-plans" className="hover:text-white">Help Center</TransitionLink></li>
              <li><TransitionLink to="/trip-plans" className="hover:text-white">FAQs</TransitionLink></li>
              <li><TransitionLink to="/trip-plans" className="hover:text-white">Payment</TransitionLink></li>
              <li><TransitionLink to="/trip-plans" className="hover:text-white">Customer Support</TransitionLink></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("Partnership", "অংশীদারিত্ব")}
            </h2>
            <ul className="space-y-2.5 text-[15px] text-white/80">
              <li><TransitionLink to="/trip-plans" className="hover:text-white">List Your Property</TransitionLink></li>
              <li><TransitionLink to="/trip-plans" className="hover:text-white">Become an Affiliate</TransitionLink></li>
              <li><TransitionLink to="/trip-plans" className="hover:text-white">For Travel Agent</TransitionLink></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/65">
          <p>© {new Date().getFullYear()} Tourgull. {t("All rights reserved.", "সর্বস্বত্ব সংরক্ষিত।")}</p>
          <p>{t("Designed for Travelers Worldwide", "বিশ্বব্যাপী ভ্রমণকারীদের জন্য নির্মিত")}</p>
        </div>
      </div>
    </footer>
  );
}
