import { useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { jolshiriPortfolio } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function JolshiriPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [sector, setSector] = useState<"all" | "11" | "16" | "17">("all");

  useMotion(rootRef, [sector]);

  const rows = useMemo(() => {
    if (sector === "all") return jolshiriPortfolio;
    return jolshiriPortfolio.filter((r) => r.sector === sector);
  }, [sector]);

  return (
    <main id="main-content" ref={rootRef} className="pt-[72px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-10 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-mute">
          {t("Master-Planned Community · 16 Ongoing Plots", "মাস্টারপ্ল্যান কমিউনিটি · ১৬টি চলমান প্লট")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-light tracking-[-0.03em]">
          {t("Jolshiri Abashon Portfolio", "জলসিঁড়ি আবাসন পোর্টফোলিও")}
        </h1>
        <p data-reveal className="mt-4 text-lead text-mute max-w-2xl">
          {t(
            "Verified plot, road, and sector index for Max BTL's 16 ongoing residential developments across Sectors 11, 16, and 17.",
            "সেক্টর ১১, ১৬ এবং ১৭ জুড়ে ম্যাক্স বিটিএল-এর ১৬টি চলমান আবাসিক প্রকল্পের প্লট, রোড এবং সেক্টর তালিকা।"
          )}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {(["all", "11", "16", "17"] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => setSector(sec)}
              className={`h-10 px-4 border text-[13px] uppercase tracking-[0.1em] transition-colors ${
                sector === sec
                  ? "bg-ink text-ground border-ink"
                  : "border-[var(--line)] text-ink hover:border-ink"
              }`}
            >
              {sec === "all" ? t("All Sectors (16)", "সকল সেক্টর (১৬)") : `${t("Sector", "সেক্টর")} ${sec}`}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--line)] text-[12px] uppercase tracking-[0.12em] text-mute">
                <th className="py-4 pr-4 font-medium">{t("Project Name", "প্রকল্পের নাম")}</th>
                <th className="py-4 px-4 font-medium">{t("Plot", "প্লট")}</th>
                <th className="py-4 px-4 font-medium">{t("Road", "রোড")}</th>
                <th className="py-4 px-4 font-medium">{t("Sector", "সেক্টর")}</th>
                <th className="py-4 px-4 font-medium">{t("Status", "অবস্থা")}</th>
                <th className="py-4 pl-4 text-right font-medium">{t("Enquiry", "জিজ্ঞাসা")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] text-[16px]">
              {rows.map((item) => (
                <tr key={item.slug} className="hover:bg-surface/60 transition-colors">
                  <td className="py-5 pr-4 font-display text-2xl font-light text-ink">
                    {item.name}
                  </td>
                  <td className="py-5 px-4 tabular-nums text-mute">{item.plot}</td>
                  <td className="py-5 px-4 tabular-nums text-mute">{item.road}</td>
                  <td className="py-5 px-4 tabular-nums text-mute">{item.sector}</td>
                  <td className="py-5 px-4">
                    <span
                      className={`text-[12px] uppercase tracking-[0.1em] ${
                        item.soldOut ? "text-mute" : "text-accent-ink font-medium"
                      }`}
                    >
                      {item.soldOut ? t("Sold Out", "বিক্রিত") : t("Ongoing", "চলমান")}
                    </span>
                  </td>
                  <td className="py-5 pl-4 text-right">
                    <TransitionLink
                      to={`/projects/${item.slug}`}
                      className="btn h-10 px-4 border border-[var(--line)] inline-flex items-center gap-1.5 text-[13px] font-medium hover:border-accent hover:text-accent-ink"
                    >
                      <span>{t("Details", "বিস্তারিত")}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </TransitionLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
