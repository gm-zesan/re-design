import { FormEvent, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";

export default function ContactPage() {
  const { t } = useLang();
  const scope = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("residential");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useMotion(scope);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      ref={scope}
      className="pt-[76px] bg-[var(--bg-obsidian)] text-[var(--ink-light)]"
    >
      {/* Header */}
      <section className="pt-16 pb-16 lg:pt-24 lg:pb-20 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <p
            data-hero-reveal
            className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent)] mb-5"
          >
            {t("Private Advisory", "ব্যক্তিগত পরামর্শ")}
          </p>
          <h1
            data-hero-split
            className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] tracking-[-0.02em] max-w-4xl"
          >
            {t(
              <>
                Meet our <span className="italic text-[var(--accent)]">Banani</span> advisory desk or reach us directly.
              </>,
              <>
                আমাদের <span className="italic text-[var(--accent)]">বনানী</span> পরামর্শ ডেস্কে সাক্ষাৎ করুন অথবা সরাসরি যোগাযোগ করুন।
              </>
            )}
          </h1>
        </div>
      </section>

      {/* Main Split: Office Directory + Inquiry Form */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-10">
            <div data-reveal className="pb-8 border-b border-[var(--border-dark)]">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                {t("Primary Office · Banani", "প্রধান কার্যালয় · বনানী")}
              </p>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                <p className="text-base md:text-lg leading-relaxed text-[var(--ink-light)]">
                  {t(company.contact.bananiAddress, company.contact.bananiAddressBn)}
                </p>
              </div>
            </div>

            <div data-reveal className="pb-8 border-b border-[var(--border-dark)]">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                {t("Listed Branch · Mirpur DOHS", "তালিকাভুক্ত শাখা · মিরপুর ডিওএইচএস")}
              </p>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--accent)] shrink-0 mt-1" />
                <p className="text-base md:text-lg leading-relaxed text-[var(--ink-light)]">
                  {t(company.contact.mirpurAddress, company.contact.mirpurAddressBn)}
                </p>
              </div>
            </div>

            <div data-reveal className="pb-8 border-b border-[var(--border-dark)] space-y-4">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                {t("Direct Line & WhatsApp", "সরাসরি ফোন ও হোয়াটসঅ্যাপ")}
              </p>
              <a
                href={company.contact.phoneHref}
                className="flex items-center gap-3 text-2xl font-serif hover:text-[var(--accent)] transition-colors"
              >
                <Phone className="w-5 h-5 text-[var(--accent)]" />
                <span>{company.contact.phoneDisplay}</span>
              </a>
              <p className="text-xs text-[var(--ink-light-muted)]">
                {t(
                  "Official email address pending client confirmation — please use phone or WhatsApp.",
                  "অফিশিয়াল ইমেইল ঠিকানা ক্লায়েন্ট নিশ্চিতকরণের অপেক্ষায় — অনুগ্রহ করে ফোন বা হোয়াটসঅ্যাপ ব্যবহার করুন।"
                )}
              </p>
              <a
                href={company.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[var(--accent)] text-[var(--bg-obsidian)] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[var(--ink-light)] transition-colors"
              >
                <span>{t("Open WhatsApp Advisory", "হোয়াটসঅ্যাপে বার্তা পাঠান")}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Consultation Request Form */}
          <div data-reveal className="lg:col-span-7">
            <div className="p-8 md:p-12 bg-[var(--bg-limestone)] text-[var(--ink-dark)] border border-[var(--border-light)]">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-deep)] mb-3">
                {t("Consultation Request", "পরামর্শ অনুরোধ ফর্ম")}
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl leading-tight mb-8">
                {t(
                  "Arrange a private discussion with EHL.",
                  "ইএইচএল-এর সাথে ব্যক্তিগত আলোচনার সময় নির্ধারণ করুন।"
                )}
              </h2>

              {submitted ? (
                <div className="p-8 bg-white border border-[var(--border-light)] space-y-4">
                  <div className="flex items-center gap-3 text-[var(--accent-deep)]">
                    <CheckCircle2 className="w-6 h-6" />
                    <span className="font-mono-tech text-xs uppercase tracking-[0.2em] font-semibold">
                      {t("Request Prepared", "অনুরোধ প্রস্তুত")}
                    </span>
                  </div>
                  <p className="text-base leading-relaxed text-[var(--ink-dark-muted)]">
                    {t(
                      `Thank you, ${name}. For immediate response from our Banani desk, please tap below to send your inquiry directly via WhatsApp or call ${company.contact.phoneDisplay}.`,
                      `ধন্যবাদ, ${name}। আমাদের বনানী অফিস থেকে দ্রুত সাড়া পেতে নিচের বাটনে ক্লিক করে সরাসরি হোয়াটসঅ্যাপে বার্তা পাঠান অথবা ${company.contact.phoneDisplay} নম্বরে কল করুন।`
                    )}
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4">
                    <a
                      href={company.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--bg-obsidian)] text-[var(--ink-light)] text-xs uppercase tracking-[0.18em]"
                    >
                      <span>{t("Continue on WhatsApp", "হোয়াটসঅ্যাপে পাঠান")}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                        setMessage("");
                      }}
                      className="px-6 py-3.5 border border-[var(--border-light)] text-xs uppercase tracking-[0.18em] hover:border-[var(--ink-dark)] transition-colors"
                    >
                      {t("New Inquiry", "নতুন অনুরোধ")}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="ehl-name"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-dark-muted)] mb-2"
                      >
                        {t("Full Name *", "পূর্ণ নাম *")}
                      </label>
                      <input
                        id="ehl-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t("Your name", "আপনার নাম")}
                        className="w-full px-4 py-3.5 bg-white border border-[var(--border-light)] text-sm text-[var(--ink-dark)] focus:outline-none focus:border-[var(--accent-deep)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ehl-phone"
                        className="block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-dark-muted)] mb-2"
                      >
                        {t("Phone / WhatsApp *", "ফোন / হোয়াটসঅ্যাপ *")}
                      </label>
                      <input
                        id="ehl-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+880 1..."
                        className="w-full px-4 py-3.5 bg-white border border-[var(--border-light)] text-sm text-[var(--ink-dark)] focus:outline-none focus:border-[var(--accent-deep)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ehl-interest"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-dark-muted)] mb-2"
                    >
                      {t("Advisory Topic", "পরামর্শের বিষয়")}
                    </label>
                    <select
                      id="ehl-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-3.5 bg-white border border-[var(--border-light)] text-sm text-[var(--ink-dark)] focus:outline-none focus:border-[var(--accent-deep)]"
                    >
                      <option value="residential">
                        {t("Residential Apartment Inquiry", "আবাসিক অ্যাপার্টমেন্ট সংক্রান্ত")}
                      </option>
                      <option value="land">
                        {t("Shared Land & Plot Ownership", "যৌথ ভূমি ও প্লট মালিকানা")}
                      </option>
                      <option value="advisory">
                        {t("Banani Office Appointment", "বনানী অফিসে সাক্ষাৎকার")}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ehl-message"
                      className="block font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-dark-muted)] mb-2"
                    >
                      {t("Notes", "বার্তা")}
                    </label>
                    <textarea
                      id="ehl-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t(
                        "Preferred location, unit size, or preferred meeting time...",
                        "পছন্দের এলাকা, আয়তন অথবা সাক্ষাতের সময় উল্লেখ করুন..."
                      )}
                      className="w-full px-4 py-3.5 bg-white border border-[var(--border-light)] text-sm text-[var(--ink-dark)] focus:outline-none focus:border-[var(--accent-deep)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--bg-obsidian)] text-[var(--ink-light)] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[var(--accent-deep)] transition-colors"
                  >
                    <span>{t("Submit Request", "অনুরোধ পাঠান")}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="pb-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14">
          <div
            data-reveal
            className="border border-[var(--border-dark)] overflow-hidden bg-[var(--bg-charcoal)]"
          >
            <div className="px-6 py-4 border-b border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-light-muted)]">
                {t(
                  "Location Map · Road-7, Block-G, Banani, Dhaka 1213",
                  "অবস্থান মানচিত্র · রোড-৭, ব্লক-জি, বনানী, ঢাকা ১২১৩"
                )}
              </span>
              <span className="font-mono-tech text-xs text-[var(--accent)]">
                House-35/E (Khaja Mahal)
              </span>
            </div>
            <iframe
              title="EHL Executive Homes Limited Banani Office Map"
              src={company.contact.mapEmbedUrl}
              className="w-full h-[380px] md:h-[440px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
