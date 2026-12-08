import { useRef } from "react";
import { company } from "../data/company";
import { projects } from "../data/projects";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import ProjectCard from "../components/ProjectCard";

export default function ServicePage() {
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  useMotion(rootRef);

  const ongoing = projects.filter((p) => p.status === "ongoing");
  const handover = projects.filter((p) => p.status === "handover");

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px]">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-14 lg:pt-20 pb-12 border-b border-[var(--line)]">
        <p className="text-[12px] uppercase tracking-[0.14em] text-accent font-medium">
          {t(
            "Professional Real Estate & Property Development Services",
            "পেশাদার রিয়েল এস্টেট ও প্রপার্টি ডেভেলপমেন্ট সেবা"
          )}
        </p>
        <h1 data-split className="mt-4 font-display text-title font-normal tracking-[-0.03em] max-w-4xl">
          {t(
            "Turning your vision into reality with our expertise.",
            "আমাদের দক্ষতায় আপনার স্বপ্নকে বাস্তবে রূপান্তর।"
          )}
        </h1>
      </section>

      <section className="bg-surface py-section border-b border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <div data-flip-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {company.services.map((srv) => (
              <div key={srv.index} data-flip-item className="bg-ground border border-[var(--line)] p-7 space-y-3">
                <span className="text-[12px] uppercase tracking-[0.12em] text-accent font-medium tabular-nums">
                  {srv.index}
                </span>
                <h2 className="font-display text-2xl font-normal text-ink">
                  {t(srv.title, srv.titleBn)}
                </h2>
                <p className="text-[15px] text-mute leading-relaxed">
                  {t(srv.detail, srv.detailBn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <h2 data-split className="font-display text-4xl font-normal tracking-[-0.02em] mb-10">
          {t("Ongoing Projects (2)", "চলমান প্রকল্পসমূহ (২)")}
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {ongoing.map((p) => (
            <ProjectCard key={p.slug} project={p} aspect="landscape" />
          ))}
        </div>
      </section>

      <section className="bg-surface py-section">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <h2 data-split className="font-display text-4xl font-normal tracking-[-0.02em] mb-10">
            {t("Handover Projects (5)", "হস্তান্তরিত প্রকল্পসমূহ (৫)")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {handover.map((p) => (
              <ProjectCard key={p.slug} project={p} aspect="prospectus" />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
