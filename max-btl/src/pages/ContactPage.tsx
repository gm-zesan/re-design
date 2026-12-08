import { useRef, useState } from "react";
import { ArrowUpRight, Check, MapPin, MessageCircle, Phone } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";

export default function ContactPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="pt-[72px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-12 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          {t("Advisory & Corporate Office", "পরামর্শ ও কর্পোরেট অফিস")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-light tracking-[-0.03em]">
          {t("Contact Max BTL", "যোগাযোগ করুন")}
        </h1>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2 border-b border-[var(--line)] pb-6">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                {t("Corporate Office", "কর্পোরেট অফিস")}
              </p>
              <p className="text-[17px] text-ink leading-relaxed">
                {t(company.contact.officeAddress, company.contact.officeAddressBn)}
              </p>
              <a
                href={company.contact.mapQueryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[14px] text-ink underline underline-offset-4 pt-1"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{t("Open Directions", "ম্যাপ দেখুন")}</span>
              </a>
            </div>

            <div className="space-y-3 border-b border-[var(--line)] pb-6 tabular-nums">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">
                {t("Direct Lines", "সরাসরি যোগাযোগ")}
              </p>
              <p className="text-[17px]">
                <span className="text-mute mr-2">{t("Mobile:", "মোবাইল:")}</span>
                <a href={company.contact.phoneHref} className="hover:underline">
                  {company.contact.phoneDisplay}
                </a>
              </p>
              <p className="text-[17px]">
                <span className="text-mute mr-2">{t("TNT:", "টিএনটি:")}</span>
                <a href={company.contact.tntHref} className="hover:underline">
                  {company.contact.tntDisplay}
                </a>
              </p>
              <p className="text-[17px]">
                <span className="text-mute mr-2">{t("Email:", "ইমেইল:")}</span>
                <a href={`mailto:${company.contact.email}`} className="hover:underline">
                  {company.contact.email}
                </a>
              </p>
              <p className="text-[15px] text-mute pt-1">
                {t(company.contact.officeHours.en, company.contact.officeHours.bn)}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={company.contact.phoneHref}
                className="btn h-12 px-6 bg-accent text-[#101113] text-[14px] font-semibold inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{t("Call Hotline", "হটলাইনে কল করুন")}</span>
              </a>
              <a
                href={company.contact.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn h-12 px-6 border border-[var(--line)] text-[14px] font-medium inline-flex items-center gap-2 hover:border-ink"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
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
                    "Thank you for contacting Max Building Technologies Limited. Our advisory desk will respond shortly.",
                    "ম্যাক্স বিল্ডিং টেকনোলজিস লিমিটেডে যোগাযোগ করার জন্য ধন্যবাদ। আমাদের উপদেষ্টা ডেস্ক শীঘ্রই যোগাযোগ করবে।"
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
                  <label htmlFor="c-name" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Full Name", "পূর্ণ নাম")} *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="c-phone" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Phone / WhatsApp", "ফোন / হোয়াটসঅ্যাপ")} *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-email" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Email", "ইমেইল")}
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    autoComplete="email"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-ground text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-msg" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Project or Inquiry Details", "প্রকল্প বা জিজ্ঞাসার বিবরণ")} *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    required
                    className="w-full p-4 border border-[var(--line)] bg-ground text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="btn h-12 px-8 bg-accent text-[#101113] text-[15px] font-semibold inline-flex items-center gap-2 hover:bg-accent/90"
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
            title="Max Building Technologies Limited Google Map"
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
