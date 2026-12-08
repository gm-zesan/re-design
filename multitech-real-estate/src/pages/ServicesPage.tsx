import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function ServicesPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-12 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
          {t("Services & Landowner Joint Ventures", "সেবা ও যৌথ উদ্যোগ")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-normal tracking-[-0.03em] max-w-4xl">
          {t("Development, design & joint-venture advisory.", "উন্নয়ন, স্থাপত্য ও যৌথ উদ্যোগ পরামর্শ।")}
        </h1>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div data-stagger className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {company.services.map((srv) => (
            <div key={srv.code} data-stagger-item className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-baseline">
              <span className="md:col-span-2 text-[13px] text-accent font-medium tabular-nums">
                {srv.code}
              </span>
              <h2 className="md:col-span-4 font-display text-3xl font-normal text-ink">
                {t(srv.title, srv.titleBn)}
              </h2>
              <p className="md:col-span-6 text-[17px] text-mute leading-relaxed">
                {t(srv.detail, srv.detailBn)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-[var(--line)] bg-surface p-8">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
              {t("For Landowners", "ভূমি মালিকদের জন্য")}
            </p>
            <p className="mt-2 font-display text-3xl text-ink">
              {t("Discuss a joint-venture residential plot in Dhaka.", "ঢাকায় যৌথ উদ্যোগে আবাসিক প্রকল্পের জন্য আলোচনা করুন।")}
            </p>
          </div>
          <TransitionLink
            to="/contact"
            className="btn h-12 px-7 bg-ink text-surface text-[15px] font-medium inline-flex items-center gap-2 hover:bg-ink/90"
          >
            <span>{t("Submit Land Proposal", "প্রস্তাব পাঠান")}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </TransitionLink>
        </div>
      </section>
    </main>
  );
}
