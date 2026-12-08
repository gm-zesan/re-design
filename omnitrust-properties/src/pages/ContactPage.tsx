import { useRef, useState } from "react";
import { ArrowUpRight, Check, Phone } from "lucide-react";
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
          {t("Contact Omnitrust Properties Ltd.", "অমনিট্রাস্ট প্রপার্টিজ লিমিটেড")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-normal tracking-[-0.03em] max-w-4xl">
          {t("Let’s Find Your Dream Property", "আপনার স্বপ্নের প্রপার্টি খুঁজে নিন")}
        </h1>
        <p data-reveal className="mt-4 text-lead text-mute max-w-2xl">
          {t(
            "Reach out to our expert team and get guidance for your next investment. Whether you are buying, selling, or renting, we make the process simple and transparent.",
            "আপনার পরবর্তী বিনিয়োগের জন্য আমাদের বিশেষজ্ঞ দলের সাথে যোগাযোগ করুন। ক্রয়, বিক্রয় বা ভাড়ার প্রতিটি ধাপে আমরা স্বচ্ছ ও সহজ সেবা নিশ্চিত করি।"
          )}
        </p>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2 border-b border-[var(--line)] pb-6">
              <p className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium">
                {t("Corporate Office", "কর্পোরেট অফিস")}
              </p>
              <p className="text-[17px] text-ink leading-relaxed">
                {t(company.contact.corporateOffice, company.contact.corporateOfficeBn)}
              </p>
            </div>

            <div className="space-y-2 border-b border-[var(--line)] pb-6">
              <p className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium">
                {t("Bashundhara Office", "বসুন্ধরা অফিস")}
              </p>
              <p className="text-[17px] text-ink leading-relaxed">
                {t(company.contact.bashundharaOffice, company.contact.bashundharaOfficeBn)}
              </p>
            </div>

            <div className="space-y-2 tabular-nums">
              <p className="text-[17px]">
                <span className="text-mute mr-2">{t("Call Us:", "ফোন:")}</span>
                <a href={company.contact.phoneHref} className="hover:underline">
                  {company.contact.phoneDisplay}
                </a>
              </p>
              <p className="text-[17px]">
                <span className="text-mute mr-2">{t("Email:", "ইমেইল:")}</span>
                <a href={`mailto:${company.contact.email}`} className="hover:underline">
                  {company.contact.email}
                </a>
              </p>
            </div>

            <a
              href={company.contact.phoneHref}
              className="btn h-12 px-6 bg-ink text-surface text-[14px] font-medium inline-flex items-center gap-2"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{t("Call Advisory Desk", "সরাসরি কল করুন")}</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-normal mb-6">
              {t("Drop Us A Message For Any Query", "যেকোনো জিজ্ঞাসার জন্য বার্তা পাঠান")}
            </h2>
            {submitted ? (
              <div className="border border-ink p-8 bg-surface space-y-3">
                <div className="inline-flex items-center gap-2 font-medium text-ink">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>{t("Message sent", "বার্তা পাঠানো হয়েছে")}</span>
                </div>
                <p className="text-[16px] text-mute">
                  {t(
                    "Thank you for reaching out to Omnitrust Properties Ltd. Our team will respond shortly.",
                    "অমনিট্রাস্ট প্রপার্টিজ লিমিটেডে যোগাযোগ করার জন্য ধন্যবাদ। আমাদের টিম শীঘ্রই যোগাযোগ করবে।"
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
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="c-email" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Email Address", "ইমেইল ঠিকানা")} *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-phone" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Phone Number", "ফোন নম্বর")}
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="c-msg" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Message", "বার্তা")} *
                  </label>
                  <textarea
                    id="c-msg"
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
                    <span>{t("Send Message", "বার্তা পাঠান")}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="mt-16 w-full h-[420px] border border-[var(--line)] bg-surface overflow-hidden">
          <iframe
            src={company.contact.mapEmbedUrl}
            title="Omnitrust Properties Ltd. Google Map"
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
