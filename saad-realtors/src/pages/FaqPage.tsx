import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";

const FAQS = [
  {
    qEn: "Which areas in Dhaka does Saad Realtors cover?",
    qBn: "সাদ রিয়েল্টরস ঢাকার কোন কোন এলাকায় সেবা প্রদান করে?",
    aEn: "We specialize in residential apartments, independent buildings, commercial office floors, and street-front retail spaces across Banani, Gulshan 1 & 2, Baridhara, Baridhara DOHS, and Tejgaon.",
    aBn: "আমরা বনানী, গুলশান ১ ও ২, বারিধারা, বারিধারা ডিওএইচএস এবং তেজগাঁও এলাকায় আবাসিক ফ্ল্যাট, বাণিজ্যিক অফিস ও রিটেইল স্পেস নিয়ে কাজ করি।",
  },
  {
    qEn: "How do I schedule a viewing for a listed property?",
    qBn: "তালিকাভুক্ত কোনো প্রপার্টি পরিদর্শনের সময় কীভাবে নির্ধারণ করবো?",
    aEn: "Call our property inquiry desk at +880 1755-513131 or +880 1799-993322 and quote the 4-digit Property Reference ID (e.g., ID 0038) to arrange an accompanied site visit.",
    aBn: "সরাসরি +880 1755-513131 বা +880 1799-993322 নম্বরে কল করে ৪-অঙ্কের প্রপার্টি রেফারেন্স আইডি (যেমন ID 0038) উল্লেখ করুন।",
  },
  {
    qEn: "Does Saad Realtors handle both commercial leasing and residential sales?",
    qBn: "সাদ রিয়েল্টরস কি বাণিজ্যিক ভাড়া এবং আবাসিক বিক্রয় উভয়ই পরিচালনা করে?",
    aEn: "Yes. Our active portfolio includes corporate office floors, retail outlets, restaurants, and residential apartments for both rent and purchase.",
    aBn: "হ্যাঁ, আমাদের তালিকায় বাণিজ্যিক অফিস ফ্লোর, শোরুম, রেস্টুরেন্ট স্পেস এবং আবাসিক ফ্ল্যাট ক্রয় ও ভাড়া উভয় সুযোগই রয়েছে।",
  },
  {
    qEn: "Where is the Saad Realtors office located?",
    qBn: "সাদ রিয়েল্টরস-এর অফিস কোথায় অবস্থিত?",
    aEn: "Our advisory office is located at Praasad Trade Centre, 6 Kemal Ataturk Avenue, Banani, Dhaka 1213.",
    aBn: "আমাদের প্রধান কার্যালয় প্রাসাদ ট্রেড সেন্টার, ৬ কামাল আতাতুর্ক এভিনিউ, বনানী, ঢাকা ১২১৩-তে অবস্থিত।",
  },
];

export default function FaqPage() {
  const { t } = useLang();
  const scope = useRef<HTMLDivElement>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  useMotion(scope);

  return (
    <div ref={scope} className="pt-[78px] bg-[var(--bg-paper)] text-[var(--ink-navy)]">
      <section className="bg-[var(--bg-navy)] text-[var(--ink-light)] pt-14 pb-16 border-b border-[var(--border-dark)]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-14">
          <p
            data-hero-reveal
            className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)] mb-4"
          >
            {t("Client Advisory Guide", "ক্লায়েন্ট সহায়তা নির্দেশিকা")}
          </p>
          <h1
            data-hero-split
            className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.02]"
          >
            {t("Frequently Asked Questions", "সাধারণ জিজ্ঞাসা")}
          </h1>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-4xl mx-auto px-5 md:px-10 divide-y divide-[var(--border-light)] border-t border-b border-[var(--border-light)]">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.qEn} className="py-6">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left flex items-center justify-between gap-4"
                >
                  <span className="font-serif text-2xl">{t(item.qEn, item.qBn)}</span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-[var(--accent-gold-deep)]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-4 text-base text-[var(--ink-muted)] leading-relaxed">
                    {t(item.aEn, item.aBn)}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
