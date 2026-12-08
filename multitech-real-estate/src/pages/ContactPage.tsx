import { useRef, useState } from "react";
import { ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";

export default function ContactPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-12 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
          {t("DOHS Mohakhali Advisory Desk", "মহাখালী ডিওএইচএস অফিস")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-normal tracking-[-0.03em]">
          {t("Contact Multi-Tech", "যোগাযোগ করুন")}
        </h1>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="border-b border-[var(--line)] pb-6 space-y-2">
              <p className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium">
                {t("Corporate Office", "কর্পোরেট অফিস")}
              </p>
              <p className="text-[17px] text-ink leading-relaxed">
                {t(company.contact.primaryAddress, company.contact.primaryAddressBn)}
              </p>
              <p className="text-[14px] text-mute">
                REHAB Registry Listing: {company.contact.rehabRegistryAddress}
              </p>
            </div>

            <div className="border-b border-[var(--line)] pb-6 space-y-2 tabular-nums">
              <p className="text-[17px]">
                <span className="text-mute mr-2">{t("Mobile:", "মোবাইল:")}</span>
                <a href={company.contact.mobileHref} className="hover:underline">
                  {company.contact.mobileDisplay}
                </a>
              </p>
              <p className="text-[17px]">
                <span className="text-mute mr-2">{t("Landline:", "টেলিফোন:")}</span>
                <a href={company.contact.landlineHref} className="hover:underline">
                  {company.contact.landlineDisplay}
                </a>
              </p>
              <p className="text-[17px]">
                <span className="text-mute mr-2">{t("Email:", "ইমেইল:")}</span>
                <a href={`mailto:${company.contact.email}`} className="hover:underline">
                  {company.contact.email}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={company.contact.mobileHref}
                className="btn h-12 px-6 bg-ink text-surface text-[14px] font-medium inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{t("Call Office", "কল করুন")}</span>
              </a>
              <a
                href={company.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn h-12 px-6 border border-[var(--line)] text-[14px] font-medium inline-flex items-center gap-2 hover:border-ink"
              >
                <MessageCircle className="w-4 h-4 text-accent" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-ink p-8 bg-surface space-y-3">
                <div className="inline-flex items-center gap-2 font-medium text-ink">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>{t("Inquiry received", "আপনার বার্তা গৃহীত হয়েছে")}</span>
                </div>
                <p className="text-[16px] text-mute">
                  {t(
                    "Thank you for contacting Multi-Tech Real Estate Limited. Our office will respond shortly.",
                    "মাল্টি-টেক রিয়েল এস্টেট লিমিটেডে যোগাযোগ করার জন্য ধন্যবাদ।"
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
                  <label htmlFor="m-name" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Full Name", "পূর্ণ নাম")} *
                  </label>
                  <input
                    id="m-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="m-phone" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Phone / WhatsApp", "ফোন / হোয়াটসঅ্যাপ")} *
                  </label>
                  <input
                    id="m-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="m-email" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Email", "ইমেইল")}
                  </label>
                  <input
                    id="m-email"
                    type="email"
                    autoComplete="email"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="m-msg" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Inquiry Details (Apartment / Landowner JV)", "জিজ্ঞাসার বিবরণ")} *
                  </label>
                  <textarea
                    id="m-msg"
                    rows={4}
                    required
                    className="w-full p-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="btn h-12 px-8 bg-ink text-surface text-[15px] font-medium inline-flex items-center gap-2 hover:bg-ink/90"
                  >
                    <span>{t("Send Inquiry", "বার্তা পাঠান")}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 w-full h-[400px] border border-[var(--line)] bg-surface overflow-hidden">
          <iframe
            src={company.contact.mapEmbedUrl}
            title="Multi-Tech Real Estate Limited DOHS Mohakhali Map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </main>
  );
}
