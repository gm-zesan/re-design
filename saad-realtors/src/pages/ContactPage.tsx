import { type FormEvent, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";

export default function ContactPage() {
  const { t } = useLang();
  const scope = useRef<HTMLDivElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useMotion(scope);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div ref={scope} className="pt-[78px] bg-[var(--bg-paper)] text-[var(--ink-navy)]">
      <section className="bg-[var(--bg-navy)] text-[var(--ink-light)] pt-14 pb-16 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <p
            data-hero-reveal
            className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4"
          >
            {t("Get in Touch", "যোগাযোগ করুন")}
          </p>
          <h1
            data-hero-split
            className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02] max-w-4xl"
          >
            {t(
              <>
                Connect with <span className="italic text-[var(--accent-gold)]">Saad Realtors</span> in Banani.
              </>,
              <>
                বনানীতে <span className="italic text-[var(--accent-gold)]">সাদ রিয়েল্টরস</span>-এর সাথে যোগাযোগ করুন।
              </>
            )}
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="pb-8 border-b border-[var(--border-light)] space-y-3">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
                {t("Office Address", "কার্যালয়ের ঠিকানা")}
              </p>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[var(--accent-gold-deep)] shrink-0 mt-1" />
                <p className="text-lg leading-relaxed">
                  {t(company.contact.address, company.contact.addressBn)}
                </p>
              </div>
            </div>

            <div className="pb-8 border-b border-[var(--border-light)] space-y-3">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
                {t("Phone & Property Desk", "ফোন ও অনুসন্ধান")}
              </p>
              <a
                href={company.contact.phoneHref}
                className="flex items-center gap-3 font-serif text-2xl hover:text-[var(--accent-gold-deep)]"
              >
                <Phone className="w-5 h-5 text-[var(--accent-gold-deep)]" />
                <span>{company.contact.phoneDisplay}</span>
              </a>
              <a
                href={company.contact.inquiryPhoneHref}
                className="flex items-center gap-3 font-mono-tech text-sm text-[var(--ink-muted)] hover:text-[var(--ink-navy)]"
              >
                <span>Property Reference Desk: {company.contact.inquiryPhoneDisplay}</span>
              </a>
            </div>

            <div className="space-y-4">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent-gold-deep)]">
                {t("Email & WhatsApp", "ইমেইল ও হোয়াটসঅ্যাপ")}
              </p>
              <a
                href={company.contact.emailHref}
                className="flex items-center gap-3 text-base hover:text-[var(--accent-gold-deep)]"
              >
                <Mail className="w-4 h-4 text-[var(--accent-gold-deep)]" />
                <span>{company.contact.email}</span>
              </a>
              <a
                href={company.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--bg-navy)] text-[var(--ink-light)] text-xs uppercase tracking-[0.18em] hover:bg-[var(--accent-gold)] hover:text-[var(--bg-navy)] transition-colors"
              >
                <span>{t("Chat on WhatsApp", "হোয়াটসঅ্যাপে বার্তা পাঠান")}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <div className="p-8 md:p-12 bg-white border border-[var(--border-light)]">
              <h2 className="font-serif text-3xl mb-6">
                {t("Send a Message", "বার্তা পাঠান")}
              </h2>

              {submitted ? (
                <div className="p-8 bg-[var(--bg-paper)] border border-[var(--border-light)] space-y-4">
                  <div className="flex items-center gap-2 text-[var(--accent-gold-deep)] font-mono-tech text-xs uppercase tracking-[0.18em]">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>{t("Message Prepared", "বার্তা প্রস্তুত")}</span>
                  </div>
                  <p className="text-base text-[var(--ink-muted)]">
                    {t(
                      `Thank you, ${name}. Our Banani desk will assist you at ${company.contact.phoneDisplay} or ${company.contact.email}.`,
                      `ধন্যবাদ, ${name}। আমাদের বনানী অফিস থেকে ${company.contact.phoneDisplay} নম্বরে যোগাযোগ করা হবে।`
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setPhone("");
                      setSubject("");
                      setMessage("");
                    }}
                    className="px-5 py-3 border border-[var(--border-light)] font-mono-tech text-xs uppercase tracking-[0.16em]"
                  >
                    {t("Send Another", "নতুন বার্তা")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("Name *", "নাম *")}
                      className="w-full px-4 py-3.5 border border-[var(--border-light)] text-sm"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t("Email", "ইমেইল")}
                      className="w-full px-4 py-3.5 border border-[var(--border-light)] text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t("Phone *", "ফোন *")}
                      className="w-full px-4 py-3.5 border border-[var(--border-light)] text-sm"
                    />
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={t("Subject / Property ID", "বিষয় / প্রপার্টি আইডি")}
                      className="w-full px-4 py-3.5 border border-[var(--border-light)] text-sm"
                    />
                  </div>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t("Create a message here...", "আপনার বার্তা লিখুন...")}
                    className="w-full px-4 py-3.5 border border-[var(--border-light)] text-sm"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-8 py-4 bg-[var(--bg-navy)] text-[var(--ink-light)] text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[var(--accent-gold)] hover:text-[var(--bg-navy)] transition-colors"
                  >
                    <span>{t("Send Message", "বার্তা পাঠান")}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Banani Map */}
      <section className="pb-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <div className="border border-[var(--border-light)] bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-[var(--border-light)] flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                Praasad Trade Centre · 6 Kemal Ataturk Avenue, Banani
              </span>
              <span className="font-mono-tech text-xs text-[var(--accent-gold-deep)]">
                Dhaka 1213
              </span>
            </div>
            <iframe
              title="Saad Realtors Banani Office Map"
              src={company.contact.mapEmbedUrl}
              className="w-full h-[380px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
