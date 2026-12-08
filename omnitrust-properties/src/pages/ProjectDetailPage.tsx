import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import { projects } from "../data/projects";
import { company } from "../data/company";
import { useLang } from "../i18n/LanguageContext";
import { useMotion } from "../motion/useMotion";
import { scrollToTarget } from "../motion/SmoothScroll";
import SafeImage from "../components/SafeImage";
import ProjectCard from "../components/ProjectCard";
import TransitionLink from "../components/TransitionLink";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const project = projects.find((p) => p.slug === slug) ?? projects[0];
  const similar = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  useMotion(rootRef, [project.slug]);

  useEffect(() => {
    setSubmitted(false);
  }, [project.slug]);

  const specs = [
    { label: t("Status", "অবস্থা"), value: project.handover },
    { label: t("Location", "অবস্থান"), value: project.area },
    { label: t("Land Area", "জমির পরিমাণ"), value: project.landArea },
    { label: t("Floors", "তলা"), value: project.floors },
    { label: t("Unit Sizes", "আয়তন"), value: project.unitSizes },
    { label: t("Developer", "ডেভেলপার"), value: "Omnitrust" },
  ];

  return (
    <main id="main-content" ref={rootRef} className="pt-[76px] pb-20 lg:pb-0">
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 pt-12 lg:pt-16 pb-8">
        <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.14em] text-mute">
          <TransitionLink to="/service" className="hover:text-ink transition-colors">
            {t("Projects", "প্রকল্পসমূহ")}
          </TransitionLink>
          <span aria-hidden="true">/</span>
          <span>{project.area}</span>
          <span aria-hidden="true">/</span>
          <span className="text-accent font-medium">{project.handover}</span>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 data-split className="font-display text-title font-normal tracking-[-0.03em] text-ink">
              {t(project.name, project.nameBn)}
            </h1>
            <p data-reveal className="mt-4 text-lead text-mute max-w-2xl">
              {t(project.location, project.locationBn)}
            </p>
          </div>
          <div data-reveal className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => scrollToTarget("#enquire")}
              className="btn h-12 px-6 bg-ink text-surface text-[14px] font-medium inline-flex items-center gap-2 hover:bg-ink/90"
            >
              <span>{t("Request Prospectus", "প্রস্পেক্টাস অনুরোধ করুন")}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 lg:px-12">
        <div data-img-reveal className="aspect-[16/9] lg:aspect-[21/9] w-full bg-surface border border-[var(--line)]">
          <SafeImage
            src={project.heroImage}
            alt={project.name}
            fallbackLabel={project.name}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Spec Strip */}
      <section className="border-y border-[var(--line)] mt-8 bg-surface">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-[var(--line)]">
          {specs.map((item) => (
            <div key={item.label} className="py-5 px-3 lg:px-5">
              <p className="text-[12px] uppercase tracking-[0.12em] text-mute">{item.label}</p>
              <p className="mt-1.5 text-[15px] lg:text-[16px] font-medium text-ink">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Overview & Key Facts */}
      <section className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section border-b border-[var(--line)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent">
              {t("Project Overview", "প্রকল্পের বিবরণ")}
            </p>
            <h2 className="font-display text-4xl font-normal tracking-[-0.02em]">
              {t(project.type, project.typeBn)}
            </h2>
            <p className="text-[17px] text-mute leading-relaxed">
              {t(project.summary, project.summaryBn)}
            </p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(project.location)}`}
              target="_blank"
              rel="noreferrer"
              className="btn h-11 px-5 border border-[var(--line)] inline-flex items-center gap-2 text-[14px] font-medium hover:border-ink"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>{t("View Area on Map", "ম্যাপে অবস্থান দেখুন")}</span>
            </a>
          </div>

          <div className="lg:col-span-7 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {project.landmarks.map((lm, i) => (
              <div key={lm} className="py-4 flex items-center justify-between text-[16px]">
                <span className="text-ink">{lm}</span>
                <span className="text-[13px] text-mute tabular-nums">0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquire */}
      <section id="enquire" className="mx-auto max-w-[1500px] px-6 lg:px-12 py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[12px] uppercase tracking-[0.14em] text-accent">
              {t("Advisory Desk", "পরামর্শ ডেস্ক")}
            </p>
            <h2 className="font-display text-4xl font-normal tracking-[-0.02em]">
              {t(`Inquire about ${project.name}`, `${project.nameBn} সম্পর্কে জানুন`)}
            </h2>
            <p className="text-[16px] text-mute">{company.contact.corporateOffice}</p>
            <a
              href={company.contact.phoneHref}
              className="btn h-11 px-5 bg-ink text-surface inline-flex items-center gap-2 text-[14px] tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{company.contact.phoneDisplay}</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-ink p-8 bg-surface space-y-3">
                <div className="inline-flex items-center gap-2 text-ink font-medium">
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span>{t("Inquiry received", "আপনার অনুরোধ গৃহীত হয়েছে")}</span>
                </div>
                <p className="text-mute">
                  {t(
                    `Our team will contact you shortly regarding ${project.name}.`,
                    `আমাদের টিম শীঘ্রই ${project.nameBn} সম্পর্কে আপনার সাথে যোগাযোগ করবে।`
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
                  <label htmlFor="p-name" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Full Name", "পূর্ণ নাম")} *
                  </label>
                  <input
                    id="p-name"
                    type="text"
                    required
                    autoComplete="name"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div>
                  <label htmlFor="p-phone" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Phone Number", "ফোন নম্বর")} *
                  </label>
                  <input
                    id="p-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="p-email" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Email Address", "ইমেইল ঠিকানা")} *
                  </label>
                  <input
                    id="p-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="w-full h-12 px-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="p-msg" className="block text-[13px] uppercase tracking-[0.1em] text-mute mb-2">
                    {t("Message", "বার্তা")}
                  </label>
                  <textarea
                    id="p-msg"
                    rows={3}
                    className="w-full p-4 border border-[var(--line)] bg-surface text-[16px]"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="btn h-12 px-8 bg-ink text-surface text-[15px] font-medium inline-flex items-center gap-2 hover:bg-ink/90"
                  >
                    <span>{t("Send Inquiry", "বার্তা পাঠান")}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-surface py-section border-t border-[var(--line)]">
        <div className="mx-auto max-w-[1500px] px-6 lg:px-12">
          <h2 className="font-display text-4xl font-normal tracking-[-0.02em] mb-10">
            {t("More Omnitrust Projects", "অন্যান্য প্রকল্পসমূহ")}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similar.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden h-16 bg-surface border-t border-[var(--line)] px-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => scrollToTarget("#enquire")}
          className="flex-1 h-12 bg-ink text-surface text-[14px] font-medium"
        >
          {t("Inquire Now", "জিজ্ঞাসা করুন")}
        </button>
        <a
          href={company.contact.phoneHref}
          className="h-12 px-4 border border-[var(--line)] inline-flex items-center justify-center gap-2 text-[14px] font-medium"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>{t("Call", "কল")}</span>
        </a>
      </div>
    </main>
  );
}
