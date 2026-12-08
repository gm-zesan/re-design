import { ArrowUpRight } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import TransitionLink from "./TransitionLink";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="bg-[var(--bg-obsidian)] text-[var(--ink-light)] border-t border-[var(--border-dark)]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-14 pt-20 pb-12">
        {/* Top Row: Editorial Statement & Coordinates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[var(--border-dark)]">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[var(--accent)]">
              {t("EHL — Executive Homes Limited", "ইএইচএল — এক্সিকিউটিভ হোমস লিমিটেড")}
            </p>
            <p className="font-serif text-3xl lg:text-4xl leading-[1.15] max-w-md">
              {t(
                "Measured residential development & shared land equity in Dhaka.",
                "ঢাকায় পরিকল্পিত আবাসিক উন্নয়ন এবং স্বচ্ছ যৌথ ভূমি মালিকানা।"
              )}
            </p>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
                {t("Banani Office", "বনানী কার্যালয়")}
              </p>
              <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed">
                {t(company.contact.bananiAddress, company.contact.bananiAddressBn)}
              </p>
            </div>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)] mb-2">
                {t("Mirpur DOHS Branch", "মিরপুর ডিওএইচএস শাখা")}
              </p>
              <p className="text-sm text-[var(--ink-light-muted)] leading-relaxed">
                {t(company.contact.mirpurAddress, company.contact.mirpurAddressBn)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]">
                {t("Direct Advisory", "সরাসরি পরামর্শ")}
              </p>
              <a
                href={company.contact.phoneHref}
                className="block font-serif text-2xl hover:text-[var(--accent)] transition-colors"
              >
                {company.contact.phoneDisplay}
              </a>
              <a
                href={company.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-light-muted)] hover:text-[var(--accent)] transition-colors"
              >
                <span>WhatsApp Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex flex-wrap gap-5 pt-2">
              <TransitionLink
                to="/"
                className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
              >
                {t("Overview", "পরিচিতি")}
              </TransitionLink>
              <TransitionLink
                to="/portfolio"
                className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
              >
                {t("Dossier", "ডসিয়ার")}
              </TransitionLink>
              <TransitionLink
                to="/contact"
                className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink-light-muted)] hover:text-[var(--ink-light)]"
              >
                {t("Advisory", "পরামর্শ")}
              </TransitionLink>
            </div>
          </div>
        </div>

        {/* Monumental Architectural Wordmark */}
        <div className="pt-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <p className="font-serif text-[clamp(2.5rem,7vw,6.25rem)] leading-[0.88] tracking-[-0.03em] text-[var(--ink-light)]/90 select-none">
            Executive <span className="italic text-[var(--accent)]">Homes</span>
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-light-muted)]">
            © {new Date().getFullYear()} {company.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
