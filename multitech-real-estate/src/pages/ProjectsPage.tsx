import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import TransitionLink from "../components/TransitionLink";

export default function ProjectsPage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-12 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
          {t("Portfolio · Khilgaon & Aftabnagar", "প্রকল্পসমূহ · খিলগাঁও ও আফতাবনগর")}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-normal tracking-[-0.03em] max-w-4xl">
          {t("Ongoing & Handover Projects", "চলমান ও হস্তান্তরিত প্রকল্পসমূহ")}
        </h1>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div data-stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((p) => (
            <article key={p.slug} data-stagger-item className="group border-b border-[var(--line)] pb-7">
              <TransitionLink to={`/projects/${p.slug}`} className="block">
                <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                  <img
                    src={p.heroImage}
                    alt={p.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium">
                      {p.area} · {p.status === "ongoing" ? t("Ongoing", "চলমান") : t("Handed Over", "হস্তান্তরিত")}
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-normal text-ink">
                      {t(p.name, p.nameBn)}
                    </h2>
                    <p className="mt-1 text-[14px] text-mute tabular-nums">
                      {p.unitSizes} · {p.floors}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-ink shrink-0 mt-1" aria-hidden="true" />
                </div>
              </TransitionLink>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
