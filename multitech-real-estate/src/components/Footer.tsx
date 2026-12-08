import TransitionLink from "./TransitionLink";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-ink text-surface border-t border-white/15">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          <div className="lg:col-span-5 space-y-4">
            <img
              src="/images/multitech-logo-light.png"
              alt="Multi-Tech Real Estate Limited"
              width={185}
              height={50}
              className="h-11 w-auto object-contain"
            />
            <p className="text-white/75 text-[15px] max-w-md leading-relaxed">
              {t(company.tagline.en, company.tagline.bn)}
            </p>
            <p className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              REHAB Membership No. {company.rehabMembership} · Est. {company.established}
            </p>
            <a
              href={company.contact.facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-[13px] uppercase tracking-[0.12em] text-white/80 hover:text-white underline underline-offset-4"
            >
              Facebook
            </a>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("Navigation", "নেভিগেশন")}
            </h2>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <TransitionLink to="/" className="link-underline text-white/90 hover:text-white">
                  {t("Corporate Overview", "পরিচিতি")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/services" className="link-underline text-white/90 hover:text-white">
                  {t("Services & Landowner JV", "সেবা ও যৌথ উদ্যোগ")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/projects" className="link-underline text-white/90 hover:text-white">
                  {t("Projects Dossier", "প্রকল্প তালিকা")}
                </TransitionLink>
              </li>
              <li>
                <TransitionLink to="/contact" className="link-underline text-white/90 hover:text-white">
                  {t("DOHS Mohakhali Office", "মহাখালী ডিওএইচএস অফিস")}
                </TransitionLink>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-2.5">
            <h2 className="text-[12px] uppercase tracking-[0.14em] text-white/60">
              {t("DOHS Mohakhali Office", "মহাখালী ডিওএইচএস অফিস")}
            </h2>
            <p className="text-[15px] text-white/85 leading-relaxed">
              {t(company.contact.primaryAddress, company.contact.primaryAddressBn)}
            </p>
            <div className="pt-2 space-y-1 text-[14px] tabular-nums text-white/85">
              <p>
                <span className="text-white/55 mr-2">{t("Mobile:", "মোবাইল:")}</span>
                <a href={company.contact.mobileHref} className="hover:underline">
                  {company.contact.mobileDisplay}
                </a>
              </p>
              <p>
                <span className="text-white/55 mr-2">{t("Landline:", "টেলিফোন:")}</span>
                <a href={company.contact.landlineHref} className="hover:underline">
                  {company.contact.landlineDisplay}
                </a>
              </p>
              <p>
                <span className="text-white/55 mr-2">{t("Email:", "ইমেইল:")}</span>
                <a href={`mailto:${company.contact.email}`} className="hover:underline">
                  {company.contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-white/60">
          <p>© {new Date().getFullYear()} {company.name}.</p>
          <p>DOHS, Mohakhali, Dhaka 1212</p>
        </div>
      </div>
    </footer>
  );
}
